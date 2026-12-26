import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  Award,
  Check,
  Delete,
  Flame,
  Gamepad2,
  Link2,
  Loader2,
  Lock,
  Play,
  RotateCcw,
  Share2,
  ShieldAlert,
  Sparkles,
  Star,
  Swords,
  Timer,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS } from '../data';
import { useApp } from '../context/AppContext';
import { EffortJarItem, OptionKey, SubjectId } from '../types/knowledge';
import { KnowledgeTree } from '../components/KnowledgeTree';
import {
  MathMarkdown,
  safeTruncateMathMarkdown,
  stripMathToPlainText,
} from '../components/MathMarkdown';
import {
  AIGameMatchPair,
  AIGameSpeedQuestion,
  AIGameTrapCard,
  AIGameWordleEntry,
  GeminiClientError,
  generateMatchPairs,
  generateSpeedGameQuestions,
  generateTrapGameCards,
  generateWordleGameWords,
} from '../utils/gemini';
import { loadAIGameCache, saveAIGameCache } from '../utils/storage';
import { playSfx } from '../utils/sfx';

type GameTab = 'speed' | 'trap' | 'wordle' | 'match' | 'jar' | 'boss';

const FUNNY_TRAP_COMMENTS = [
  'Bẫy nhẹ thôi, vào phòng thi đừng sập lần hai nhé!',
  'Ơ kìa, suýt nữa bị đề bài lừa một vố đau!',
  'Ghi sổ ngay — câu này rất hay xuất hiện trong đề thi.',
  'Không sao, sai lúc luyện còn hơn sai lúc thi!',
];

function getCardThemeClass(themeKey: string): string {
  if (themeKey === 'slate') {
    return 'bg-slate-50 dark:bg-[#0F172A] border-slate-300/70 dark:border-slate-700/70';
  }
  if (themeKey === 'aurora') {
    return 'bg-gradient-to-br from-[#EEF2FF]/70 via-white to-[#ECFEFF]/70 dark:from-[#1E1B4B]/55 dark:via-[#131A2A] dark:to-[#083344]/45 border-cyan-300/60 dark:border-cyan-500/30';
  }
  return 'bg-white dark:bg-[#131A2A] border-[#E5E7EB] dark:border-white/10';
}

const LEGACY_AI_GAME_BANK_KEY = 'onthi10_ai_game_bank_v1';

interface AIGameBank {
  speed: AIGameSpeedQuestion[];
  trap: AIGameTrapCard[];
  wordle: AIGameWordleEntry[];
  match: AIGameMatchPair[];
}

const EMPTY_AI_BANK: AIGameBank = {
  speed: [],
  trap: [],
  wordle: [],
  match: [],
};

function loadAIGameBank(): AIGameBank {
  const cached = loadAIGameCache<Partial<AIGameBank> | null>(null);
  if (cached && typeof cached === 'object') {
    return {
      speed: Array.isArray(cached.speed) ? cached.speed : [],
      trap: Array.isArray(cached.trap) ? cached.trap : [],
      wordle: Array.isArray(cached.wordle) ? cached.wordle : [],
      match: Array.isArray(cached.match) ? cached.match : [],
    };
  }
  try {
    const raw = localStorage.getItem(LEGACY_AI_GAME_BANK_KEY);
    if (!raw) return EMPTY_AI_BANK;
    const parsed = JSON.parse(raw) as Partial<AIGameBank>;
    return {
      speed: Array.isArray(parsed.speed) ? parsed.speed : [],
      trap: Array.isArray(parsed.trap) ? parsed.trap : [],
      wordle: Array.isArray(parsed.wordle) ? parsed.wordle : [],
      match: Array.isArray(parsed.match) ? parsed.match : [],
    };
  } catch {
    return EMPTY_AI_BANK;
  }
}

function saveAIGameBank(bank: AIGameBank): void {
  saveAIGameCache({
    speed: bank.speed.slice(0, 60),
    trap: bank.trap.slice(0, 60),
    wordle: bank.wordle.slice(0, 50),
    match: bank.match.slice(0, 60),
  });
}

interface SpeedQuestion {
  topicId: string;
  topicName?: string;
  subject: SubjectId;
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
  isAI?: boolean;
}

interface TrapCard {
  id: string;
  subject: SubjectId;
  topicName: string;
  statement: string;
  isTrap: boolean;
  explanation: string;
  isAI?: boolean;
}

interface WordleEntry {
  word: string;
  subject: SubjectId;
  hint: string;
  summary: string;
  isAI?: boolean;
}

interface MatchPair {
  id: string;
  subject: SubjectId;
  left: string;
  right: string;
  isAI?: boolean;
}

// 36 từ khóa chọn lọc bám sát GDPT 2018 (9 từ mỗi môn) để trò chơi luôn phong phú
const BUILTIN_WORDLE_WORDS: WordleEntry[] = [
  // Toán
  {
    word: 'VIET',
    subject: 'toan',
    hint: 'Hệ thức liên hệ tổng và tích hai nghiệm của phương trình bậc hai.',
    summary: 'Với $ax^2 + bx + c = 0$ có $\\Delta \\ge 0$: $x_1 + x_2 = -b/a$, $x_1x_2 = c/a$.',
  },
  {
    word: 'CANH',
    subject: 'toan',
    hint: 'Đoạn thẳng nối hai đỉnh liên tiếp của một đa giác.',
    summary: 'Trong tam giác, tổng độ dài hai cạnh luôn lớn hơn cạnh còn lại.',
  },
  {
    word: 'GOC',
    subject: 'toan',
    hint: 'Hình gồm hai tia chung gốc; chia thành nhọn, vuông, tù, bẹt.',
    summary: 'Tổng ba góc trong mọi tam giác phẳng luôn bằng $180^\\circ$.',
  },
  {
    word: 'DELTA',
    subject: 'toan',
    hint: 'Biệt thức quyết định số nghiệm của phương trình bậc hai.',
    summary: '$\\Delta = b^2 - 4ac$: dương có 2 nghiệm, bằng 0 có nghiệm kép, âm vô nghiệm.',
  },
  {
    word: 'SIN',
    subject: 'toan',
    hint: 'Tỉ số lượng giác bằng cạnh đối chia cho cạnh huyền.',
    summary: 'Trong tam giác vuông: $\\sin \\alpha = \\frac{\\text{đối}}{\\text{huyền}}$.',
  },
  {
    word: 'COS',
    subject: 'toan',
    hint: 'Tỉ số lượng giác bằng cạnh kề chia cho cạnh huyền.',
    summary: 'Với mọi góc nhọn $\\alpha$: $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$.',
  },
  {
    word: 'TRON',
    subject: 'toan',
    hint: 'Đường cong gồm mọi điểm cách đều một tâm $O$ cho trước.',
    summary: 'Chu vi $C = 2\\pi R$, diện tích $S = \\pi R^2$.',
  },
  {
    word: 'NGHIEM',
    subject: 'toan',
    hint: 'Giá trị của ẩn số làm cho phương trình trở thành đẳng thức đúng.',
    summary: 'Luôn kiểm tra điều kiện xác định trước khi kết luận tập nghiệm.',
  },
  {
    word: 'CUNG',
    subject: 'toan',
    hint: 'Phần đường tròn bị giới hạn bởi hai điểm nằm trên nó.',
    summary: 'Số đo góc ở tâm bằng số đo của cung bị chắn.',
  },

  // Ngữ văn
  {
    word: 'THO',
    subject: 'van',
    hint: 'Thể loại văn học dùng vần điệu, nhịp nhàng để bộc lộ cảm xúc.',
    summary: 'Gồm lục bát, bốn chữ, năm chữ, Đường luật, tám chữ và thơ tự do.',
  },
  {
    word: 'KIEU',
    subject: 'van',
    hint: 'Tên nhân vật chính trong kiệt tác truyện thơ Nôm của Nguyễn Du.',
    summary: 'Truyện Kiều được viết bằng chữ Nôm, thể thơ lục bát gồm 3254 câu.',
  },
  {
    word: 'ANDU',
    subject: 'van',
    hint: 'Biện pháp tu từ gọi tên sự vật này bằng sự vật khác có nét tương đồng.',
    summary: 'Ví dụ: "Thuyền về có nhớ bến chăng" ẩn dụ người đi xa và người chờ đợi.',
  },
  {
    word: 'HOANDU',
    subject: 'van',
    hint: 'Biện pháp tu từ gọi tên sự vật dựa trên quan hệ gần gũi.',
    summary: 'Ví dụ: "Áo chàm đưa buổi phân li" lấy trang phục chỉ người dân Việt Bắc.',
  },
  {
    word: 'VAN',
    subject: 'van',
    hint: 'Yếu tố tạo nên sự liên kết âm thanh giữa các dòng thơ.',
    summary: 'Gồm vần chân, vần lưng, vần liền và vần cách.',
  },
  {
    word: 'NHIP',
    subject: 'van',
    hint: 'Cách ngắt câu thơ tạo nhạc điệu và nhấn mạnh cảm xúc.',
    summary: 'Thơ lục bát thường ngắt nhịp chẵn $2/2/2$ hoặc $4/4$.',
  },
  {
    word: 'TUCU',
    subject: 'van',
    hint: 'Câu nói dân gian ngắn gọn đúc kết kinh nghiệm sống và sản xuất.',
    summary: 'Ví dụ: "Đi một ngày đàng, học một sàng khôn".',
  },
  {
    word: 'KIEN',
    subject: 'van',
    hint: 'Trong nghị luận xã hội, ý ___ là điều cốt lõi người viết bảo vệ.',
    summary: 'Đoạn văn nghị luận cần có ý kiến rõ ràng, lí lẽ chặt chẽ và dẫn chứng cụ thể.',
  },
  {
    word: 'TRUYEN',
    subject: 'van',
    hint: 'Thể loại tự sự có cốt truyện, nhân vật và người kể chuyện.',
    summary: 'Khi đọc hiểu truyện ngắn cần chú ý ngôi kể, tình huống và chi tiết đắt giá.',
  },

  // Tiếng Anh
  {
    word: 'VERB',
    subject: 'english',
    hint: 'Từ loại chỉ hành động hoặc trạng thái trong câu tiếng Anh.',
    summary: 'Động từ chia theo thì, chủ ngữ và thể chủ động / bị động.',
  },
  {
    word: 'NOUN',
    subject: 'english',
    hint: 'Từ loại chỉ người, vật, địa điểm hoặc sự việc trong tiếng Anh.',
    summary: 'Thường đứng sau mạo từ `a/an/the`, tính từ sở hữu hoặc tính từ.',
  },
  {
    word: 'TENSE',
    subject: 'english',
    hint: 'Dạng của động từ cho biết thời gian xảy ra hành động (thì).',
    summary: 'Nắm chắc Hiện tại đơn, Tiếp diễn, Hoàn thành và Quá khứ đơn khi thi vào 10.',
  },
  {
    word: 'WISH',
    subject: 'english',
    hint: 'Cấu trúc câu ước điều không có thật ở hiện tại hoặc quá khứ.',
    summary: 'Ước hiện tại: `S + wish + S + V2/ed` (với be luôn dùng `were`).',
  },
  {
    word: 'VOICE',
    subject: 'english',
    hint: 'Thể chủ động (active) hay bị động (passive) trong ngữ pháp Anh.',
    summary: 'Cấu trúc bị động chuẩn: `S + be + V3/ed (+ by O)`.',
  },
  {
    word: 'CLAUSE',
    subject: 'english',
    hint: 'Mệnh đề gồm có chủ ngữ và động từ (ví dụ: Relative ___).',
    summary: 'Dùng `who` chỉ người, `which` chỉ vật, `where` chỉ nơi chốn.',
  },
  {
    word: 'MODAL',
    subject: 'english',
    hint: 'Nhóm động từ khuyết thiếu như `can, must, should, might`.',
    summary: 'Sau động từ khuyết thiếu luôn là động từ nguyên mẫu không `to`.',
  },
  {
    word: 'PREFIX',
    subject: 'english',
    hint: 'Tiền tố gắn trước gốc từ để tạo nghĩa mới (như `un-`, `dis-`).',
    summary: 'Nhận biết tiền tố giúp làm nhanh bài từ loại và đọc hiểu.',
  },
  {
    word: 'STRESS',
    subject: 'english',
    hint: 'Trọng âm rơi mạnh hơn vào một âm tiết trong từ tiếng Anh.',
    summary: 'Đuôi `-tion/-ic/-ity` thường nhấn ngay âm tiết đứng trước nó.',
  },

  // KHTN
  {
    word: 'OXIT',
    subject: 'khtn',
    hint: 'Hợp chất gồm hai nguyên tố, trong đó có một nguyên tố là oxygen.',
    summary: 'Gồm oxide acid ($CO_2, SO_2$), oxide base ($CaO, MgO$), lưỡng tính và trung tính.',
  },
  {
    word: 'ACID',
    subject: 'khtn',
    hint: 'Hợp chất làm quỳ tím hóa đỏ, trong dung dịch tạo ion $H^+$.',
    summary: 'Ví dụ: $HCl, H_2SO_4, CH_3COOH$; có độ pH nhỏ hơn 7.',
  },
  {
    word: 'BASE',
    subject: 'khtn',
    hint: 'Chất tan trong nước tạo dung dịch kiềm làm quỳ tím hóa xanh.',
    summary: 'Ví dụ: $NaOH, KOH, Ca(OH)_2$; có độ pH lớn hơn 7.',
  },
  {
    word: 'ATOM',
    subject: 'khtn',
    hint: 'Thuật ngữ quốc tế chỉ hạt vô cùng nhỏ cấu tạo nên mọi chất.',
    summary: 'Nguyên tử gồm hạt nhân (proton, neutron) và lớp vỏ electron.',
  },
  {
    word: 'OHM',
    subject: 'khtn',
    hint: 'Định luật nổi tiếng liên hệ $I$, $U$ và điện trở $R$ trong mạch.',
    summary: 'Công thức định luật Ohm: $I = \\frac{U}{R}$ (đơn vị điện trở là $\\Omega$).',
  },
  {
    word: 'VOLT',
    subject: 'khtn',
    hint: 'Đơn vị đo hiệu điện thế giữa hai đầu đoạn mạch.',
    summary: 'Kí hiệu hiệu điện thế là $U$, đơn vị đo là Vôn ($V$).',
  },
  {
    word: 'DNA',
    subject: 'khtn',
    hint: 'Phân tử xoắn kép lưu giữ thông tin di truyền trong tế bào.',
    summary: 'Gồm 4 loại nucleotide $A, T, G, C$ liên kết theo nguyên tắc bổ sung $A-T, G-C$.',
  },
  {
    word: 'GEN',
    subject: 'khtn',
    hint: 'Một đoạn của phân tử DNA mang thông tin quy định một tính trạng.',
    summary: 'Các gen nằm trên nhiễm sắc thể trong nhân tế bào.',
  },
  {
    word: 'ESTER',
    subject: 'khtn',
    hint: 'Hợp chất hữu cơ tạo mùi thơm hoa quả khi acid phản ứng với rượu.',
    summary: 'Phản ứng este hóa giữa $CH_3COOH$ và $C_2H_5OH$ cần xúc tác $H_2SO_4$ đặc.',
  },
];

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
];

function NumberTicker({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    prevRef.current = value;
    const diff = value - start;
    if (diff === 0) return;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const duration = 280;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + diff * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [value]);

  return <span className="font-mono tabular-nums">{display}</span>;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shortenText(text: string, maxLen: number): string {
  return safeTruncateMathMarkdown(text, maxLen);
}

export function GameCenterPage() {
  const {
    topics,
    effortJar,
    addEffortJarItem,
    convertJarItemToStar,
    treePoints,
    treeLevel,
    streak,
    addTreePoints,
    gameHighScores,
    updateGameHighScore,
    recordSpeedRunOutcome,
    recordWordleWin,
    recordMatchWin,
    completeDailyMission,
    recordBossResult,
    addTrapLog,
    extras,
    derived,
    openShareCard,
    recordStudyActivity,
    openAISidebar,
    hasApiKey,
    settings,
    showToast,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>(() => {
    const p = searchParams.get('subject');
    return p && SUBJECT_LIST.includes(p as SubjectId) ? (p as SubjectId) : 'all';
  });
  const [activeTab, setActiveTab] = useState<GameTab>(() => {
    const t = searchParams.get('tab');
    const valid: GameTab[] = ['speed', 'trap', 'wordle', 'match', 'jar', 'boss'];
    return t && valid.includes(t as GameTab) ? (t as GameTab) : 'speed';
  });

  useEffect(() => {
    const t = searchParams.get('tab');
    const valid: GameTab[] = ['speed', 'trap', 'wordle', 'match', 'jar', 'boss'];
    if (t && valid.includes(t as GameTab)) {
      setActiveTab(t as GameTab);
    }
    const s = searchParams.get('subject');
    if (s === 'all' || (s && SUBJECT_LIST.includes(s as SubjectId))) {
      setSubjectFilter(s as SubjectId | 'all');
    }
  }, [searchParams]);

  const cardThemeClass = getCardThemeClass(derived.equippedCardThemeMeta.previewValue);

  const [aiBank, setAiBank] = useState<AIGameBank>(() => loadAIGameBank());
  const [aiGenerating, setAiGenerating] = useState<GameTab | null>(null);
  const [aiError, setAiError] = useState<string>('');
  const aiAbortRef = useRef<AbortController | null>(null);
  const prefetchAbortRef = useRef<AbortController | null>(null);
  const prefetchedKeysRef = useRef<Set<string>>(new Set());

  const [jarListRef] = useAutoAnimate<HTMLDivElement>();

  useEffect(() => {
    saveAIGameBank(aiBank);
  }, [aiBank]);

  useEffect(() => {
    return () => {
      aiAbortRef.current?.abort();
      prefetchAbortRef.current?.abort();
    };
  }, []);

  const clearAIBankSection = (section: keyof AIGameBank) => {
    setAiBank((prev) => ({ ...prev, [section]: [] }));
    showToast('Đã xóa bộ câu hỏi AI tự tạo của trò này.', 'info');
  };

  /* ===== TRÒ 1: THỬ THÁCH 60 GIÂY ===== */
  const speedPool = useMemo<SpeedQuestion[]>(() => {
    const aiItems: SpeedQuestion[] = aiBank.speed
      .filter((q) => subjectFilter === 'all' || q.subject === subjectFilter)
      .map((q) => ({
        topicId: q.id,
        subject: q.subject,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        isAI: true,
      }));

    const builtin: SpeedQuestion[] = [];
    for (const t of topics) {
      if (subjectFilter !== 'all' && t.subject !== subjectFilter) continue;
      if (t.selfCheck?.question && t.selfCheck.options && t.selfCheck.answer) {
        builtin.push({
          topicId: t.id,
          topicName: t.name,
          subject: t.subject,
          question: t.selfCheck.question,
          options: t.selfCheck.options,
          answer: t.selfCheck.answer,
          explanation: t.selfCheck.explanation || t.memoryTip || '',
        });
      }
    }
    return [...aiItems, ...builtin];
  }, [topics, subjectFilter, aiBank.speed]);

  const allSubjectSpeedPool = useMemo<SpeedQuestion[]>(() => {
    const builtin: SpeedQuestion[] = [];
    for (const t of topics) {
      if (t.selfCheck?.question && t.selfCheck.options && t.selfCheck.answer) {
        builtin.push({
          topicId: t.id,
          topicName: t.name,
          subject: t.subject,
          question: t.selfCheck.question,
          options: t.selfCheck.options,
          answer: t.selfCheck.answer,
          explanation: t.selfCheck.explanation || t.memoryTip || '',
        });
      }
    }
    const aiAll: SpeedQuestion[] = aiBank.speed.map((q) => ({
      topicId: q.id,
      subject: q.subject,
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
      isAI: true,
    }));
    return [...aiAll, ...builtin];
  }, [topics, aiBank.speed]);

  const [speedMode, setSpeedMode] = useState<'60s' | '45s'>('60s');
  const [speedRunning, setSpeedRunning] = useState(false);
  const [speedFinished, setSpeedFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [speedQueue, setSpeedQueue] = useState<SpeedQuestion[]>([]);
  const [speedIndex, setSpeedIndex] = useState(0);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedCombo, setSpeedCombo] = useState(0);
  const [speedMaxCombo, setSpeedMaxCombo] = useState(0);
  const [speedWrong, setSpeedWrong] = useState<SpeedQuestion[]>([]);
  const [speedFeedback, setSpeedFeedback] = useState<{
    chosen: OptionKey;
    correct: OptionKey;
  } | null>(null);
  const [speedIsRecord, setSpeedIsRecord] = useState(false);
  const feedbackTimerRef = useRef<number | null>(null);
  const speedRunDuration = speedMode === '45s' ? 45 : 60;

  const finishSpeedGame = useCallback(() => {
    setSpeedRunning(false);
    setSpeedFinished(true);
    const is45 = speedMode === '45s';
    const { isRecord } = recordSpeedRunOutcome({
      score: speedScore,
      maxCombo: speedMaxCombo,
      isBreakthrough45: is45,
      hadWrong: speedWrong.length > 0,
    });
    setSpeedIsRecord(isRecord);
    if (isRecord && speedScore > 0) {
      playSfx('record');
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    } else if (speedScore > 0) {
      playSfx('ding');
    }
    if (speedScore > 0) {
      const basePts = Math.min(30, Math.floor(speedScore / 15) + 5);
      addTreePoints(is45 ? Math.round(basePts * 1.5) : basePts);
      recordStudyActivity();
    }
  }, [
    speedMode,
    speedScore,
    speedMaxCombo,
    speedWrong.length,
    recordSpeedRunOutcome,
    addTreePoints,
    recordStudyActivity,
  ]);

  useEffect(() => {
    if (!speedRunning) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [speedRunning]);

  useEffect(() => {
    if (speedRunning && timeLeft === 0) {
      finishSpeedGame();
    }
  }, [speedRunning, timeLeft, finishSpeedGame]);

  const startSpeedGame = (customQueue?: SpeedQuestion[], overrideMode?: '60s' | '45s') => {
    const modeToUse = overrideMode ?? speedMode;
    const source = customQueue ?? speedPool;
    if (source.length === 0) {
      showToast('Chưa có câu hỏi cho môn này.', 'error');
      return;
    }
    playSfx('click');
    setSpeedMode(modeToUse);
    setSpeedQueue(customQueue ? customQueue : shuffle(source));
    setSpeedIndex(0);
    setSpeedScore(0);
    setSpeedCombo(0);
    setSpeedMaxCombo(0);
    setSpeedWrong([]);
    setSpeedFeedback(null);
    setSpeedIsRecord(false);
    setTimeLeft(modeToUse === '45s' ? 45 : 60);
    setSpeedFinished(false);
    setSpeedRunning(true);
  };

  const handleSpeedAnswer = (choice: OptionKey) => {
    if (!speedRunning || speedFeedback) return;
    const currentQ = speedQueue[speedIndex % speedQueue.length];
    if (!currentQ) return;
    const isCorrect = choice === currentQ.answer;
    if (isCorrect) {
      const nextCombo = speedCombo + 1;
      const mult = nextCombo >= 6 ? 4 : nextCombo >= 4 ? 3 : nextCombo >= 2 ? 2 : 1;
      const modeBonus = speedMode === '45s' ? 1.5 : 1;
      setSpeedCombo(nextCombo);
      setSpeedMaxCombo((m) => Math.max(m, nextCombo));
      setSpeedScore((s) => s + Math.round(10 * mult * modeBonus));
      playSfx('correct');
      setSpeedFeedback({ chosen: choice, correct: currentQ.answer });
      feedbackTimerRef.current = window.setTimeout(() => {
        setSpeedFeedback(null);
        setSpeedIndex((i) => i + 1);
      }, 320);
    } else {
      playSfx('wrong');
      setSpeedCombo(0);
      setSpeedWrong((prev) => [...prev, currentQ]);
      addEffortJarItem({
        subject: currentQ.subject,
        topicId: currentQ.topicId,
        topicName: currentQ.topicName,
        reason: speedMode === '45s' ? 'Đột phá 45s' : 'Thử thách 60s',
        question: currentQ.question,
        options: currentQ.options,
        correctAnswer: currentQ.answer,
        explanation: currentQ.explanation,
      });
      addTrapLog({
        subject: currentQ.subject,
        topicName: currentQ.topicName || SUBJECTS[currentQ.subject].shortName,
        quote: FUNNY_TRAP_COMMENTS[Math.floor(Math.random() * FUNNY_TRAP_COMMENTS.length)],
        source: 'speed',
      });
      setSpeedFeedback({ chosen: choice, correct: currentQ.answer });
      feedbackTimerRef.current = window.setTimeout(() => {
        setSpeedFeedback(null);
        setSpeedIndex((i) => i + 1);
      }, 820);
    }
  };

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const weakTopicsSummary = useMemo(() => {
    const counts = new Map<string, { subject: SubjectId; name: string; count: number }>();
    for (const q of speedWrong) {
      const label = q.topicName || SUBJECTS[q.subject].shortName;
      const key = `${q.subject}:${label}`;
      const existing = counts.get(key);
      if (existing) existing.count += 1;
      else counts.set(key, { subject: q.subject, name: label, count: 1 });
    }
    return Array.from(counts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
  }, [speedWrong]);

  const pushMissedToJar = () => {
    showToast(`Đã lưu ${speedWrong.length} câu sai vào Hũ nỗ lực.`, 'success');
    setActiveTab('jar');
  };

  /* ===== TRÒ 2: ĐÚNG HAY BẪY? ===== */
  const trapCards = useMemo<TrapCard[]>(() => {
    const aiItems: TrapCard[] = aiBank.trap
      .filter((c) => subjectFilter === 'all' || c.subject === subjectFilter)
      .map((c) => ({ ...c, isAI: true }));

    const builtin: TrapCard[] = [];
    for (const t of topics) {
      if (subjectFilter !== 'all' && t.subject !== subjectFilter) continue;
      if (t.examTraps?.[0] && t.examTraps[0].length > 12) {
        builtin.push({
          id: `trap_${t.id}`,
          subject: t.subject,
          topicName: t.name,
          statement: t.examTraps[0],
          isTrap: true,
          explanation: `Đây là bẫy thường gặp trong bài ${t.name}. ${t.memoryTip || ''}`.trim(),
        });
      }
      if (t.memoryTip && t.memoryTip.length > 10) {
        builtin.push({
          id: `ok_${t.id}`,
          subject: t.subject,
          topicName: t.name,
          statement: t.memoryTip,
          isTrap: false,
          explanation: `Chuẩn! Đây là mẹo ghi nhớ đúng của bài ${t.name}.`,
        });
      }
    }
    return [...shuffle(aiItems), ...shuffle(builtin)];
  }, [topics, subjectFilter, aiBank.trap]);

  const [trapIdx, setTrapIdx] = useState(0);
  const [trapStreak, setTrapStreak] = useState(0);
  const [trapResult, setTrapResult] = useState<{
    isCorrect: boolean;
    explanation: string;
  } | null>(null);

  const activeTrapCard = trapCards[trapIdx % Math.max(1, trapCards.length)] ?? null;

  const answerTrap = useCallback(
    (userSaysTrap: boolean) => {
      if (!activeTrapCard || trapResult) return;
      const isCorrect = userSaysTrap === activeTrapCard.isTrap;
      completeDailyMission('trap');
      if (isCorrect) {
        playSfx('correct');
        const nextStreak = trapStreak + 1;
        setTrapStreak(nextStreak);
        const isRecord = updateGameHighScore('trapHunterBest', nextStreak);
        if (isRecord && nextStreak >= 5) {
          confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
        }
        addTreePoints(5);
        recordStudyActivity();
      } else {
        playSfx('wrong');
        setTrapStreak(0);
        addEffortJarItem({
          subject: activeTrapCard.subject,
          topicName: activeTrapCard.topicName,
          reason: 'Đúng hay Bẫy?',
          question: activeTrapCard.statement,
          explanation: activeTrapCard.explanation,
        });
        addTrapLog({
          subject: activeTrapCard.subject,
          topicName: activeTrapCard.topicName,
          quote: activeTrapCard.statement.slice(0, 140),
          source: 'trap',
        });
      }
      setTrapResult({
        isCorrect,
        explanation: activeTrapCard.explanation,
      });
    },
    [
      activeTrapCard,
      trapResult,
      trapStreak,
      completeDailyMission,
      updateGameHighScore,
      addTreePoints,
      recordStudyActivity,
      addEffortJarItem,
      addTrapLog,
    ]
  );

  const nextTrapCard = useCallback(() => {
    setTrapResult(null);
    setTrapIdx((i) => i + 1);
  }, []);

  useEffect(() => {
    if (activeTab !== 'trap') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (trapResult) nextTrapCard();
        else answerTrap(false);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (trapResult) nextTrapCard();
        else answerTrap(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab, trapResult, answerTrap, nextTrapCard]);

  /* ===== TRÒ 3: GIẢI MÃ TỪ KHÓA (WORDLE) ===== */
  const wordlePool = useMemo<WordleEntry[]>(() => {
    const aiWords: WordleEntry[] = aiBank.wordle
      .filter((w) => subjectFilter === 'all' || w.subject === subjectFilter)
      .map((w) => ({ ...w, isAI: true }));
    const builtin = BUILTIN_WORDLE_WORDS.filter(
      (w) => subjectFilter === 'all' || w.subject === subjectFilter
    );
    const merged = [...aiWords, ...builtin];
    return merged.length > 0 ? merged : BUILTIN_WORDLE_WORDS;
  }, [subjectFilter, aiBank.wordle]);

  const [wordleIdx, setWordleIdx] = useState(0);
  const currentWordle = wordlePool[wordleIdx % wordlePool.length];
  const targetWord = currentWordle.word;
  const maxAttempts = 5;

  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [wordleWon, setWordleWon] = useState(false);
  const [wordleLost, setWordleLost] = useState(false);

  const resetWordle = (next = false) => {
    setGuesses([]);
    setCurrentGuess('');
    setWordleWon(false);
    setWordleLost(false);
    if (next) setWordleIdx((i) => i + 1);
  };

  useEffect(() => {
    resetWordle(false);
  }, [subjectFilter]);

  const handleVirtualKey = (key: string) => {
    if (wordleWon || wordleLost) return;
    if (key === 'BACK') {
      setCurrentGuess((g) => g.slice(0, -1));
      return;
    }
    if (key === 'ENTER') {
      if (currentGuess.length !== targetWord.length) {
        showToast(`Hãy nhập đủ ${targetWord.length} chữ cái.`, 'info');
        return;
      }
      const nextGuesses = [...guesses, currentGuess];
      setGuesses(nextGuesses);
      setCurrentGuess('');
      if (currentGuess === targetWord) {
        setWordleWon(true);
        recordWordleWin(currentWordle.subject);
        addTreePoints(20);
        recordStudyActivity();
        confetti({ particleCount: 75, spread: 75, origin: { y: 0.65 } });
      } else if (nextGuesses.length >= maxAttempts) {
        playSfx('wrong');
        setWordleLost(true);
      }
      return;
    }
    if (/^[A-Z]$/.test(key) && currentGuess.length < targetWord.length) {
      setCurrentGuess((g) => g + key);
    }
  };

  const getTileColor = (guess: string, idx: number): string => {
    const ch = guess[idx];
    if (targetWord[idx] === ch) return 'bg-emerald-500 text-white border-emerald-500';
    if (targetWord.includes(ch)) return 'bg-amber-400 text-[#111827] border-amber-400';
    return 'bg-[#E5E7EB] dark:bg-white/15 text-[#374151] dark:text-[#CBD5E1] border-transparent';
  };

  /* ===== TRÒ 4 (MỚI): GHÉP CẶP NHANH ===== */
  const matchPool = useMemo<MatchPair[]>(() => {
    const aiPairs: MatchPair[] = aiBank.match
      .filter((p) => subjectFilter === 'all' || p.subject === subjectFilter)
      .map((p) => ({ ...p, isAI: true }));

    const builtin: MatchPair[] = [];
    for (const t of topics) {
      if (subjectFilter !== 'all' && t.subject !== subjectFilter) continue;
      const rightRaw =
        (t.formulas?.[0] && t.formulas[0].trim().length > 2 ? t.formulas[0] : '') ||
        (t.memoryTip && t.memoryTip.trim().length > 6 ? t.memoryTip : '') ||
        (t.definition && t.definition.trim().length > 6 ? t.definition : '');
      if (!rightRaw || !t.name.trim()) continue;
      builtin.push({
        id: `mp_${t.id}`,
        subject: t.subject,
        left: shortenText(t.name, 54),
        right: shortenText(rightRaw, 120),
      });
    }
    return [...aiPairs, ...builtin];
  }, [topics, subjectFilter, aiBank.match]);

  const [matchRoundPairs, setMatchRoundPairs] = useState<MatchPair[]>([]);
  const [matchRightOrder, setMatchRightOrder] = useState<MatchPair[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchMistake, setMatchMistake] = useState<{ leftId: string; rightId: string } | null>(
    null
  );
  const [matchMoves, setMatchMoves] = useState(0);
  const [matchSeconds, setMatchSeconds] = useState(0);
  const [matchDone, setMatchDone] = useState(false);

  const matchPoolRef = useRef(matchPool);
  matchPoolRef.current = matchPool;
  const matchMistakeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (matchMistakeTimerRef.current) window.clearTimeout(matchMistakeTimerRef.current);
    };
  }, []);

  const startMatchRound = useCallback((preferPairs?: MatchPair[]) => {
    if (matchMistakeTimerRef.current) {
      window.clearTimeout(matchMistakeTimerRef.current);
      matchMistakeTimerRef.current = null;
    }
    const source = preferPairs && preferPairs.length >= 4 ? preferPairs : matchPoolRef.current;
    if (source.length < 4) {
      setMatchRoundPairs([]);
      setMatchRightOrder([]);
      return;
    }
    const chosen = preferPairs ? preferPairs.slice(0, 4) : shuffle(source).slice(0, 4);
    setMatchRoundPairs(chosen);
    setMatchRightOrder(shuffle(chosen));
    setSelectedLeftId(null);
    setSelectedRightId(null);
    setMatchedIds([]);
    setMatchMistake(null);
    setMatchMoves(0);
    setMatchSeconds(0);
    setMatchDone(false);
  }, []);

  useEffect(() => {
    startMatchRound();
  }, [subjectFilter, startMatchRound]);

  useEffect(() => {
    if (activeTab !== 'match' || matchDone || matchRoundPairs.length === 0) return;
    const id = window.setInterval(() => {
      setMatchSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeTab, matchDone, matchRoundPairs.length]);

  const checkMatchAttempt = (leftId: string, rightId: string) => {
    setMatchMoves((m) => m + 1);
    if (leftId === rightId) {
      const nextMatched = [...matchedIds, leftId];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setSelectedRightId(null);
      if (nextMatched.length === matchRoundPairs.length && matchRoundPairs.length > 0) {
        setMatchDone(true);
        recordMatchWin(matchSeconds);
        addTreePoints(15);
        recordStudyActivity();
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.62 } });
        showToast('Ghép đúng toàn bộ! (+15 điểm Cây tri thức)', 'success');
      } else {
        playSfx('click');
      }
    } else {
      playSfx('wrong');
      setMatchMistake({ leftId, rightId });
      matchMistakeTimerRef.current = window.setTimeout(() => {
        setMatchMistake(null);
        setSelectedLeftId(null);
        setSelectedRightId(null);
      }, 420);
    }
  };

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id) || matchMistake) return;
    setSelectedLeftId(id);
    if (selectedRightId) {
      checkMatchAttempt(id, selectedRightId);
    }
  };

  const handleSelectRight = (id: string) => {
    if (matchedIds.includes(id) || matchMistake) return;
    setSelectedRightId(id);
    if (selectedLeftId) {
      checkMatchAttempt(selectedLeftId, id);
    }
  };

  // Tải ngầm (prefetch) thêm 5 câu mới khi người dùng chơi gần hết lượt AI trong Thử thách 60s
  useEffect(() => {
    if (!speedRunning || !hasApiKey || aiGenerating !== null) return;
    if (speedQueue.length === 0 || speedQueue.length - speedIndex > 3) return;
    const key = `speed_${subjectFilter}_${speedQueue.length}`;
    if (prefetchedKeysRef.current.has(key)) return;
    prefetchedKeysRef.current.add(key);

    prefetchAbortRef.current?.abort();
    const controller = new AbortController();
    prefetchAbortRef.current = controller;

    void generateSpeedGameQuestions({
      apiKey: settings.geminiApiKey,
      subject: subjectFilter,
      count: 5,
      avoidQuestions: speedQueue.slice(0, 6).map((q) => q.question),
      signal: controller.signal,
    })
      .then((items) => {
        if (controller.signal.aborted || items.length === 0) return;
        setAiBank((prev) => ({ ...prev, speed: [...items, ...prev.speed].slice(0, 60) }));
        setSpeedQueue((prev) => [
          ...prev,
          ...items.map((q) => ({
            topicId: q.id,
            subject: q.subject,
            question: q.question,
            options: q.options,
            answer: q.answer,
            explanation: q.explanation,
            isAI: true,
          })),
        ]);
      })
      .catch(() => {
        // Bỏ qua lặng lẽ nếu API bận — kho câu hỏi có sẵn luôn đảm bảo không bao giờ hết câu
      });
  }, [speedRunning, speedIndex, speedQueue, hasApiKey, aiGenerating, subjectFilter, settings.geminiApiKey]);

  /* ===== GỌI AI TẠO CÂU HỎI / THẺ MỚI CHO TỪNG TRÒ CHƠI (BATCH GỌN 5–6 MỤC, FALLBACK KHO CÓ SẴN) ===== */
  const handleGenerateGameContent = async (target: GameTab) => {
    if (target === 'jar' || target === 'boss' || aiGenerating !== null) return;
    setAiError('');
    if (!hasApiKey) {
      setAiError('Bạn chưa thêm Gemini API Key. Vào mục Cài đặt để bật AI soạn câu hỏi mới nhé.');
      return;
    }

    aiAbortRef.current?.abort();
    prefetchAbortRef.current?.abort();
    const controller = new AbortController();
    aiAbortRef.current = controller;
    setAiGenerating(target);

    try {
      if (target === 'speed') {
        const items = await generateSpeedGameQuestions({
          apiKey: settings.geminiApiKey,
          subject: subjectFilter,
          count: 5,
          avoidQuestions: aiBank.speed.slice(0, 6).map((q) => q.question),
          signal: controller.signal,
        });
        setAiBank((prev) => ({ ...prev, speed: [...items, ...prev.speed].slice(0, 60) }));
        const queue: SpeedQuestion[] = items.map((q) => ({
          topicId: q.id,
          subject: q.subject,
          question: q.question,
          options: q.options,
          answer: q.answer,
          explanation: q.explanation,
          isAI: true,
        }));
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
        showToast(`AI đã soạn ${items.length} câu hỏi mới cho Thử thách 60s!`, 'success');
        startSpeedGame([...queue, ...shuffle(speedPool)]);
      } else if (target === 'trap') {
        const items = await generateTrapGameCards({
          apiKey: settings.geminiApiKey,
          subject: subjectFilter,
          count: 6,
          signal: controller.signal,
        });
        setAiBank((prev) => ({ ...prev, trap: [...items, ...prev.trap].slice(0, 60) }));
        setTrapIdx(0);
        setTrapResult(null);
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
        showToast(`AI đã soạn ${items.length} thẻ Đúng hay Bẫy mới!`, 'success');
      } else if (target === 'wordle') {
        const existingWords = wordlePool.map((w) => w.word);
        const items = await generateWordleGameWords({
          apiKey: settings.geminiApiKey,
          subject: subjectFilter,
          existingWords,
          count: 5,
          signal: controller.signal,
        });
        setAiBank((prev) => ({ ...prev, wordle: [...items, ...prev.wordle].slice(0, 50) }));
        setWordleIdx(0);
        resetWordle(false);
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
        showToast(`AI đã thêm ${items.length} từ khóa bí mật mới!`, 'success');
      } else if (target === 'match') {
        const items = await generateMatchPairs({
          apiKey: settings.geminiApiKey,
          subject: subjectFilter,
          count: 6,
          signal: controller.signal,
        });
        setAiBank((prev) => ({ ...prev, match: [...items, ...prev.match].slice(0, 60) }));
        confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } });
        showToast(`AI đã soạn ${items.length} cặp thẻ kiến thức mới!`, 'success');
        startMatchRound(items.map((p) => ({ ...p, isAI: true })));
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      const isKeyErr =
        err instanceof GeminiClientError &&
        (err.status === 401 || err.status === 403 || /API Key/i.test(err.message));

      if (isKeyErr) {
        setAiError(err.message);
        return;
      }

      // Auto fallback về kho câu hỏi có sẵn thay vì treo màn hình loading
      if (target === 'speed' && speedPool.length > 0) {
        startSpeedGame();
        showToast('AI đang quá tải, đã mở ngay bộ câu hỏi có sẵn!', 'info');
      } else if (target === 'trap' && trapCards.length > 0) {
        setTrapIdx((i) => i + 1);
        setTrapResult(null);
        showToast('AI đang quá tải, đã trộn ngay bộ thẻ Bẫy có sẵn!', 'info');
      } else if (target === 'wordle' && wordlePool.length > 0) {
        resetWordle(true);
        showToast('AI đang quá tải, đã đổi sang từ khóa có sẵn!', 'info');
      } else if (target === 'match' && matchPool.length >= 4) {
        startMatchRound();
        showToast('AI đang quá tải, đã tạo ván mới từ kho có sẵn!', 'info');
      } else {
        setAiError(
          err instanceof GeminiClientError
            ? err.message
            : 'Không thể tạo nội dung mới lúc này. Bạn thử lại sau nhé.'
        );
      }
    } finally {
      if (aiAbortRef.current === controller) {
        setAiGenerating(null);
        aiAbortRef.current = null;
      }
    }
  };

  /* ===== TRÒ 5: HŨ THỦY TINH NỖ LỰC ===== */
  const [selectedStone, setSelectedStone] = useState<EffortJarItem | null>(null);
  const [stoneChoice, setStoneChoice] = useState<OptionKey | null>(null);
  const [stoneStatus, setStoneStatus] = useState<'idle' | 'right' | 'wrong'>('idle');

  const stoneItems = effortJar.filter((item) => item.status === 'stone');
  const starItems = effortJar.filter((item) => item.status === 'star');

  const openStoneRetry = (item: EffortJarItem) => {
    setSelectedStone(item);
    setStoneChoice(null);
    setStoneStatus('idle');
  };

  const submitStoneRetry = (choice: OptionKey) => {
    if (!selectedStone || stoneStatus === 'right') return;
    setStoneChoice(choice);
    if (selectedStone.correctAnswer && choice === selectedStone.correctAnswer) {
      setStoneStatus('right');
      convertJarItemToStar(selectedStone.id);
      confetti({ particleCount: 65, spread: 65, origin: { y: 0.6 } });
      showToast('Chính xác! Viên đá đã hóa thành Ngôi sao vàng (+15 điểm).', 'success');
    } else {
      setStoneStatus('wrong');
      showToast('Chưa đúng rồi, xem gợi ý bên dưới và thử lại nhé!', 'info');
    }
  };

  const markManualStoneSolved = () => {
    if (!selectedStone) return;
    convertJarItemToStar(selectedStone.id);
    confetti({ particleCount: 55, spread: 60, origin: { y: 0.6 } });
    showToast('Đã biến viên đá thành Ngôi sao vàng (+15 điểm).', 'success');
    setSelectedStone(null);
  };

  /* ===== BOSS CUỐI TUẦN (10 CÂU TỔNG HỢP 4 MÔN, SAI ≤ 2 LÀ VƯỢT) ===== */
  const [bossRunning, setBossRunning] = useState(false);
  const [bossFinished, setBossFinished] = useState(false);
  const [bossQueue, setBossQueue] = useState<SpeedQuestion[]>([]);
  const [bossIdx, setBossIdx] = useState(0);
  const [bossCorrectCount, setBossCorrectCount] = useState(0);
  const [bossFeedback, setBossFeedback] = useState<{
    chosen: OptionKey;
    correct: OptionKey;
  } | null>(null);
  const [bossResultInfo, setBossResultInfo] = useState<{
    cleared: boolean;
    firstClear: boolean;
  } | null>(null);
  const bossTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (bossTimerRef.current) window.clearTimeout(bossTimerRef.current);
    };
  }, []);

  const startBossFight = () => {
    const picked: SpeedQuestion[] = [];
    for (const sid of SUBJECT_LIST) {
      const subPool = shuffle(allSubjectSpeedPool.filter((q) => q.subject === sid));
      picked.push(...subPool.slice(0, 2));
    }
    const usedIds = new Set(picked.map((q) => `${q.topicId}:${q.question}`));
    const remainder = shuffle(
      allSubjectSpeedPool.filter((q) => !usedIds.has(`${q.topicId}:${q.question}`))
    );
    const full = shuffle([...picked, ...remainder].slice(0, 10));
    if (full.length < 5) {
      showToast('Chưa đủ câu hỏi tổng hợp cho Boss cuối tuần.', 'error');
      return;
    }
    playSfx('click');
    setBossQueue(full);
    setBossIdx(0);
    setBossCorrectCount(0);
    setBossFeedback(null);
    setBossResultInfo(null);
    setBossFinished(false);
    setBossRunning(true);
  };

  const handleBossAnswer = (choice: OptionKey) => {
    if (!bossRunning || bossFeedback) return;
    const q = bossQueue[bossIdx];
    if (!q) return;
    const isCorrect = choice === q.answer;
    const nextCorrect = isCorrect ? bossCorrectCount + 1 : bossCorrectCount;
    if (isCorrect) {
      playSfx('correct');
      setBossCorrectCount(nextCorrect);
    } else {
      playSfx('wrong');
      addEffortJarItem({
        subject: q.subject,
        topicId: q.topicId,
        topicName: q.topicName,
        reason: 'Boss cuối tuần',
        question: q.question,
        options: q.options,
        correctAnswer: q.answer,
        explanation: q.explanation,
      });
      addTrapLog({
        subject: q.subject,
        topicName: q.topicName || SUBJECTS[q.subject].shortName,
        quote: FUNNY_TRAP_COMMENTS[Math.floor(Math.random() * FUNNY_TRAP_COMMENTS.length)],
        source: 'boss',
      });
    }
    setBossFeedback({ chosen: choice, correct: q.answer });
    bossTimerRef.current = window.setTimeout(() => {
      setBossFeedback(null);
      if (bossIdx + 1 >= bossQueue.length) {
        setBossRunning(false);
        setBossFinished(true);
        const res = recordBossResult(nextCorrect);
        setBossResultInfo(res);
        if (res.cleared) {
          confetti({ particleCount: 110, spread: 85, origin: { y: 0.58 } });
        }
      } else {
        setBossIdx((i) => i + 1);
      }
    }, 650);
  };

  const currentSpeedQ = speedQueue[speedIndex % Math.max(1, speedQueue.length)];
  const currentBossQ = bossQueue[bossIdx];
  const currentMult =
    speedCombo >= 6 ? 4 : speedCombo >= 4 ? 3 : speedCombo >= 2 ? 2 : 1;

  const activeAIGenLabel: Record<Exclude<GameTab, 'jar' | 'boss'>, string> = {
    speed: 'AI soạn câu hỏi mới',
    trap: 'AI soạn thẻ Bẫy mới',
    wordle: 'AI tạo từ khóa mới',
    match: 'AI tạo cặp thẻ mới',
  };

  const activeAICount: Record<Exclude<GameTab, 'jar' | 'boss'>, number> = {
    speed: aiBank.speed.length,
    trap: aiBank.trap.length,
    wordle: aiBank.wordle.length,
    match: aiBank.match.length,
  };

  return (
    <div className="space-y-5">
      {/* Tiêu đề & chọn môn chung */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white flex items-center gap-2.5">
            <Gamepad2 className="w-7 h-7 text-[#D97706]" />
            <span>Vừa học vừa chơi</span>
          </h1>
          <p className="mt-1 text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Ôn phản xạ nhanh, ghép cặp kiến thức, giải mã từ khóa và nuôi lớn Cây tri thức.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubjectFilter('all')}
            className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              subjectFilter === 'all'
                ? 'bg-[#111827] text-white dark:bg-white dark:text-[#0B0F19]'
                : 'bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
            }`}
          >
            Tất cả
          </button>
          {SUBJECT_LIST.map((sid) => {
            const active = subjectFilter === sid;
            return (
              <button
                key={sid}
                type="button"
                onClick={() => setSubjectFilter(sid)}
                style={active ? { backgroundColor: SUBJECTS[sid].color } : undefined}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  active
                    ? 'text-white'
                    : 'bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
                }`}
              >
                {SUBJECTS[sid].shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Thanh chọn 6 trò chơi (gồm Boss cuối tuần) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {(
          [
            {
              id: 'speed',
              label: 'Thử thách 60s',
              icon: Timer,
              stat: `Kỷ lục: ${gameHighScores.speed60s}`,
            },
            {
              id: 'trap',
              label: 'Đúng hay Bẫy?',
              icon: ShieldAlert,
              stat: `Tốt nhất: ${gameHighScores.trapHunterBest}`,
            },
            {
              id: 'wordle',
              label: 'Từ khóa bí mật',
              icon: Sparkles,
              stat: `${wordlePool.length} từ · Thắng ${gameHighScores.wordleWins}`,
            },
            {
              id: 'match',
              label: 'Ghép cặp nhanh',
              icon: Link2,
              stat: gameHighScores.matchBestSec
                ? `Tốt nhất: ${gameHighScores.matchBestSec}s`
                : `${matchPool.length} cặp sẵn có`,
            },
            {
              id: 'jar',
              label: 'Hũ nỗ lực',
              icon: Star,
              stat: `${stoneItems.length} đá · ${starItems.length} sao`,
            },
            {
              id: 'boss',
              label: 'Boss cuối tuần',
              icon: Swords,
              stat: derived.bossClearedThisWeek
                ? `Đã vượt (${extras.boss.bestScore}/10)`
                : derived.bossOpenNow
                ? 'Đang mở · 10 câu'
                : 'Mở Thứ 7 – CN',
            },
          ] as const
        ).map(({ id, label, icon: Icon, stat }) => {
          const active = activeTab === id;
          return (
            <motion.button
              key={id}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setActiveTab(id);
                setAiError('');
                setSearchParams((prev) => {
                  const next = new URLSearchParams(prev);
                  next.set('tab', id);
                  return next;
                }, { replace: true });
              }}
              className={`rounded-2xl p-3.5 text-left border transition-colors cursor-pointer flex flex-col gap-1 ${
                active
                  ? id === 'boss'
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-[#4F46E5] text-white border-[#4F46E5]'
                  : 'bg-white dark:bg-[#131A2A] border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-white hover:border-[#4F46E5]/50'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 text-sm font-bold">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              <span
                className={`text-[11px] tabular-nums truncate ${
                  active ? 'text-white/85' : 'text-[#6B7280] dark:text-[#94A3B8]'
                }`}
              >
                {stat}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Thanh bổ sung câu hỏi mới bằng AI cho 4 trò chơi */}
      {activeTab !== 'jar' && activeTab !== 'boss' && (
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm text-[#374151] dark:text-[#E2E8F0]">
              Muốn đổi gió với bộ câu hỏi mới lạ hơn?{' '}
              {activeAICount[activeTab] > 0 && (
                <span className="font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  (Đang lưu {activeAICount[activeTab]} mục AI đã tạo)
                </span>
              )}
            </p>
            {aiError && (
              <p className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
                {aiError}{' '}
                {!hasApiKey && (
                  <Link to="/settings" className="underline text-[#4F46E5] dark:text-[#A5B4FC]">
                    Mở Cài đặt
                  </Link>
                )}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeAICount[activeTab] > 0 && (
              <button
                type="button"
                onClick={() => clearAIBankSection(activeTab)}
                aria-label="Xóa bộ AI của trò chơi này"
                title="Xóa bộ AI đã tạo"
                className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border border-[#E5E7EB] dark:border-white/10 text-[#6B7280] hover:text-rose-600 hover:border-rose-300 dark:hover:border-rose-500/40 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              disabled={aiGenerating !== null}
              onClick={() => handleGenerateGameContent(activeTab)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-[#EEF2FF] dark:bg-[#4F46E5]/20 border border-[#C7D2FE] dark:border-[#6366F1]/40 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:bg-[#E0E7FF] dark:hover:bg-[#4F46E5]/30 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {aiGenerating === activeTab ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Đang soạn bộ mới...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{activeAIGenLabel[activeTab]}</span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      )}

      {/* NỘI DUNG TỪNG TRÒ CHƠI */}
      {activeTab === 'speed' && (
        <motion.section
          key="speed"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className={`rounded-2xl border p-6 space-y-5 will-change-[transform,opacity] ${cardThemeClass}`}
        >
          {!speedRunning && !speedFinished && (
            <div className="text-center py-6 space-y-4 max-w-lg mx-auto">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#4F46E5]/10 text-[#4F46E5] flex items-center justify-center">
                <Timer className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                {speedMode === '45s' ? 'Đột phá 45 giây (x1.5 điểm)' : 'Thử thách 60 giây'}
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
                Trả lời nhanh liên tiếp từ {speedPool.length} câu hỏi để nhân hệ số Combo x2, x3, x4 và vượt mốc kỷ lục cũ.
              </p>

              {/* Chọn chế độ 60s thường / 45s Đột phá (Cấp 4+) */}
              <div className="inline-flex p-1 rounded-xl bg-[#F3F4F6] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setSpeedMode('60s')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    speedMode === '60s'
                      ? 'bg-white dark:bg-[#1E293B] text-[#111827] dark:text-white shadow-sm'
                      : 'text-[#6B7280] dark:text-[#94A3B8]'
                  }`}
                >
                  Thường 60s
                </button>
                <button
                  type="button"
                  disabled={!derived.breakthrough45Unlocked}
                  onClick={() => setSpeedMode('45s')}
                  title={
                    derived.breakthrough45Unlocked
                      ? 'Chế độ Đột phá 45s x1.5 điểm'
                      : 'Đạt Cấp 4 — Cây ra hoa để mở khóa'
                  }
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-semibold ${
                    !derived.breakthrough45Unlocked
                      ? 'text-[#9CA3AF] cursor-not-allowed'
                      : speedMode === '45s'
                      ? 'bg-pink-600 text-white shadow-sm cursor-pointer'
                      : 'text-[#6B7280] dark:text-[#94A3B8] cursor-pointer'
                  }`}
                >
                  {!derived.breakthrough45Unlocked && <Lock className="w-3 h-3" />}
                  <span>Đột phá 45s (x1.5)</span>
                </button>
              </div>

              {(gameHighScores.speed60s > 0 || (gameHighScores.speed60sLast ?? 0) > 0) && (
                <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center justify-center gap-4 tabular-nums">
                  <span>Kỷ lục 60s: <strong>{gameHighScores.speed60s}đ</strong></span>
                  {(gameHighScores.speed60sLast ?? 0) > 0 && (
                    <span>Lượt trước: <strong>{gameHighScores.speed60sLast}đ</strong></span>
                  )}
                  {(gameHighScores.speed45sBest ?? 0) > 0 && (
                    <span>Kỷ lục 45s: <strong>{gameHighScores.speed45sBest}đ</strong></span>
                  )}
                </div>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => startSpeedGame()}
                className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Bắt đầu ngay</span>
              </motion.button>
            </div>
          )}

          {speedRunning && currentSpeedQ && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-mono tabular-nums text-lg font-bold px-3 py-1 rounded-xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400">
                    {timeLeft}s
                  </span>
                  {speedMode === '45s' && (
                    <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-pink-100 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300">
                      x1.5 điểm
                    </span>
                  )}
                  {currentMult > 1 && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300">
                      <Flame className="w-3.5 h-3.5" />
                      Combo x{currentMult}
                    </span>
                  )}
                  {currentSpeedQ.isAI && (
                    <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                      Câu mới AI
                    </span>
                  )}
                </div>
                <div className="text-lg font-bold text-[#111827] dark:text-white">
                  Điểm: <NumberTicker value={speedScore} />
                </div>
              </div>

              {/* Thanh Ghost Run so sánh tiến độ với kỷ lục / lượt trước */}
              {(() => {
                const ghostTarget =
                  speedMode === '45s'
                    ? gameHighScores.speed45sBest ?? 0
                    : gameHighScores.speed60s || gameHighScores.speed60sLast || 0;
                if (ghostTarget <= 0) return null;
                const diff = speedScore - ghostTarget;
                const ratio = Math.min(100, Math.round((speedScore / ghostTarget) * 100));
                return (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-medium tabular-nums text-[#6B7280] dark:text-[#94A3B8]">
                      <span>So với kỷ lục ({ghostTarget}đ)</span>
                      <span
                        className={
                          diff >= 0
                            ? 'text-emerald-600 dark:text-emerald-400 font-bold'
                            : 'text-[#6B7280] dark:text-[#94A3B8]'
                        }
                      >
                        {diff >= 0 ? `Vượt +${diff}đ!` : `Còn ${Math.abs(diff)}đ`}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#F3F4F6] dark:bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-200 ${
                          diff >= 0 ? 'bg-emerald-500' : 'bg-amber-400'
                        }`}
                        style={{ width: `${ratio}%` }}
                      />
                    </div>
                  </div>
                );
              })()}

              {/* Thanh đếm ngược GPU-accelerated (scaleX) */}
              <div className="h-2 w-full rounded-full bg-[#F3F4F6] dark:bg-white/10 overflow-hidden">
                <div
                  className={`h-full w-full rounded-full origin-left transition-transform duration-300 ease-linear will-change-transform ${
                    timeLeft <= 10 ? 'bg-rose-500' : 'bg-[#4F46E5]'
                  }`}
                  style={{
                    transform: `scaleX(${Math.max(0, Math.min(1, timeLeft / speedRunDuration))})`,
                  }}
                />
              </div>

              <motion.div
                key={speedIndex}
                animate={
                  speedFeedback && speedFeedback.chosen !== speedFeedback.correct
                    ? { x: [0, -8, 8, -5, 5, 0] }
                    : { x: 0 }
                }
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="text-base sm:text-lg font-semibold text-[#111827] dark:text-white leading-relaxed">
                  <MathMarkdown content={currentSpeedQ.question} compact />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(['A', 'B', 'C', 'D'] as OptionKey[]).map((key) => {
                    let styleClass =
                      'border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 bg-[#F9FAFB] dark:bg-[#0B0F19]';
                    if (speedFeedback) {
                      if (key === speedFeedback.correct) {
                        styleClass =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
                      } else if (key === speedFeedback.chosen) {
                        styleClass =
                          'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200';
                      }
                    }
                    return (
                      <motion.button
                        key={key}
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSpeedAnswer(key)}
                        className={`min-h-[48px] rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${styleClass}`}
                      >
                        <span className="font-mono font-bold text-[#4F46E5] dark:text-[#818CF8]">
                          {key}.
                        </span>
                        <span className="flex-1 min-w-0">
                          <MathMarkdown content={currentSpeedQ.options[key] ?? ''} compact />
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          )}

          {speedFinished && (
            <div className="py-4 space-y-5 max-w-lg mx-auto">
              <div className="text-center space-y-2">
                <Trophy className="w-10 h-10 mx-auto text-amber-500" />
                <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                  {speedIsRecord ? 'Kỷ lục mới!' : 'Hoàn thành lượt chơi'}
                </h2>
                <div className="text-3xl font-bold text-[#4F46E5] dark:text-[#818CF8]">
                  <NumberTicker value={speedScore} /> điểm
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
                  <span>Combo cao nhất: <strong>{speedMaxCombo}</strong></span>
                  <span>Câu sai: <strong>{speedWrong.length}</strong></span>
                  {speedMode === '60s' && gameHighScores.speed60s > 0 && (
                    <span>Kỷ lục: <strong>{gameHighScores.speed60s}đ</strong></span>
                  )}
                </div>
              </div>

              {weakTopicsSummary.length > 0 && (
                <div className="rounded-2xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-2.5">
                  <p className="text-xs font-bold text-[#111827] dark:text-white">
                    Chủ đề nên xem lại (đã tự đưa vào Hũ nỗ lực):
                  </p>
                  <div className="space-y-2">
                    {weakTopicsSummary.map((item) => (
                      <div
                        key={`${item.subject}:${item.name}`}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <span className="min-w-0 truncate">
                          <span
                            className="font-semibold mr-1.5"
                            style={{ color: SUBJECTS[item.subject].color }}
                          >
                            {SUBJECTS[item.subject].shortName}
                          </span>
                          <span className="text-[#374151] dark:text-[#E2E8F0]">
                            {item.name} (sai {item.count})
                          </span>
                        </span>
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            to={`/knowledge?subject=${item.subject}`}
                            className="text-[#4F46E5] dark:text-[#A5B4FC] font-semibold hover:underline"
                          >
                            Ôn bài
                          </Link>
                          <Link
                            to="/tutor"
                            className="text-[#0D9488] dark:text-teal-400 font-semibold hover:underline"
                          >
                            Hỏi gia sư
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => startSpeedGame()}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#4F46E5] text-white text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Chơi lại</span>
                </button>
                {(speedIsRecord || speedScore > 0) && (
                  <button
                    type="button"
                    onClick={() =>
                      openShareCard({
                        headline:
                          speedMode === '45s'
                            ? 'Kỷ lục Đột phá 45 giây'
                            : 'Thành tích Thử thách 60 giây',
                        subtitle: `Combo cao nhất: ${speedMaxCombo} · ${
                          speedIsRecord ? 'Phá kỷ lục cá nhân!' : 'Cố gắng bứt phá hơn nữa'
                        }`,
                        studentName: settings.studentName || 'Học viên Ôn Thi 10',
                        titleLabel: derived.equippedTitleMeta.name,
                        scoreLabel: 'Điểm đạt được',
                        scoreValue: `${speedScore}đ`,
                        treeLevel: derived.treeLevel.level,
                        treeName: derived.treeLevel.name,
                        treePoints,
                        streakDays: streak.current,
                        stickerEmoji: derived.equippedStickerMeta.previewValue || undefined,
                        isDark: settings.theme === 'dark',
                      })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#C7D2FE] dark:border-indigo-500/40 bg-[#EEF2FF] dark:bg-indigo-500/15 text-[#4F46E5] dark:text-[#A5B4FC] text-sm font-semibold cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Xuất ảnh</span>
                  </button>
                )}
                {speedWrong.length > 0 && (
                  <button
                    type="button"
                    onClick={pushMissedToJar}
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-200 text-sm font-semibold cursor-pointer"
                  >
                    <Star className="w-4 h-4" />
                    <span>Mở Hũ nỗ lực</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.section>
      )}

      {activeTab === 'trap' && (
        <motion.section
          key="trap"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="max-w-2xl mx-auto space-y-4 will-change-[transform,opacity]"
        >
          <div className="flex items-center justify-between text-xs text-[#6B7280] dark:text-[#94A3B8]">
            <span>Mẹo: vuốt trái / phím ← (Chuẩn) hoặc phải / phím → (Bẫy)</span>
            <span className="font-mono font-bold text-[#E11D48] dark:text-rose-400">
              Chuỗi đúng: {trapStreak}
            </span>
          </div>

          {activeTrapCard && (
            <motion.div
              key={activeTrapCard.id}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={(_, info) => {
                if (trapResult) return;
                if (info.offset.x > 100) answerTrap(true);
                else if (info.offset.x < -100) answerTrap(false);
              }}
              className="rounded-3xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 shadow-sm p-6 sm:p-8 space-y-5 text-center"
            >
              <div
                className="text-xs font-semibold flex items-center justify-center gap-2"
                style={{ color: SUBJECTS[activeTrapCard.subject].color }}
              >
                <span>
                  {SUBJECTS[activeTrapCard.subject].shortName} · {activeTrapCard.topicName}
                </span>
                {activeTrapCard.isAI && (
                  <span className="text-[#4F46E5] dark:text-[#A5B4FC]">· Thẻ AI</span>
                )}
              </div>

              <div className="text-base sm:text-xl font-semibold text-[#111827] dark:text-white leading-relaxed min-h-[72px] flex items-center justify-center">
                <MathMarkdown content={activeTrapCard.statement} compact />
              </div>

              {!trapResult ? (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => answerTrap(false)}
                    className="min-h-[52px] rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Check className="w-5 h-5" />
                    <span>Chuẩn</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => answerTrap(true)}
                    className="min-h-[52px] rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                    <span>Bẫy đề</span>
                  </motion.button>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16, ease: 'easeOut' }}
                  className={`rounded-2xl p-4 text-left space-y-2 ${
                    trapResult.isCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <p className="text-sm font-bold">
                    {trapResult.isCorrect ? 'Chính xác! (+5 điểm)' : 'Chưa đúng rồi!'}
                  </p>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <MathMarkdown content={trapResult.explanation} compact />
                  </div>
                  <div className="pt-1 text-right">
                    <button
                      type="button"
                      onClick={nextTrapCard}
                      className="min-h-[40px] px-4 py-2 rounded-xl bg-[#111827] dark:bg-white text-white dark:text-[#0B0F19] text-xs font-semibold cursor-pointer"
                    >
                      Thẻ tiếp theo →
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </motion.section>
      )}

      {activeTab === 'wordle' && (
        <motion.section
          key="wordle"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="max-w-lg mx-auto rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-5 will-change-[transform,opacity]"
        >
          <div className="text-center space-y-1.5">
            <span
              className="text-xs font-semibold"
              style={{ color: SUBJECTS[currentWordle.subject].color }}
            >
              {SUBJECTS[currentWordle.subject].shortName} · {targetWord.length} chữ cái (không dấu)
              {currentWordle.isAI ? ' · AI tạo' : ''}
            </span>
            <p className="text-sm text-[#374151] dark:text-[#E2E8F0]">
              Gợi ý: <MathMarkdown content={currentWordle.hint} compact />
            </p>
          </div>

          <div className="space-y-2 flex flex-col items-center">
            {Array.from({ length: maxAttempts }).map((_, rowIdx) => {
              const isSubmitted = rowIdx < guesses.length;
              const rowText = isSubmitted
                ? guesses[rowIdx]
                : rowIdx === guesses.length
                ? currentGuess
                : '';
              return (
                <div key={rowIdx} className="flex items-center gap-1.5 sm:gap-2">
                  {Array.from({ length: targetWord.length }).map((__, colIdx) => {
                    const ch = rowText[colIdx] ?? '';
                    const cls = isSubmitted
                      ? getTileColor(rowText, colIdx)
                      : 'bg-[#F6F7FB] dark:bg-[#0B0F19] border-[#D1D5DB] dark:border-white/15 text-[#111827] dark:text-white';
                    return (
                      <div
                        key={colIdx}
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl border-2 font-mono font-bold text-base sm:text-lg flex items-center justify-center ${cls}`}
                      >
                        {ch}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {(wordleWon || wordleLost) && (
            <div
              className={`rounded-xl p-4 text-center space-y-2 ${
                wordleWon
                  ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-200'
              }`}
            >
              <p className="text-sm font-bold">
                {wordleWon
                  ? `Đoán trúng từ khóa "${targetWord}"! (+20 điểm)`
                  : `Đáp án là "${targetWord}". Cố lên lượt sau nhé!`}
              </p>
              <div className="text-xs">
                <MathMarkdown content={currentWordle.summary} compact />
              </div>
              <button
                type="button"
                onClick={() => resetWordle(true)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-xs font-semibold cursor-pointer"
              >
                Từ khóa tiếp theo
              </button>
            </div>
          )}

          {!wordleWon && !wordleLost && (
            <div className="text-right">
              <button
                type="button"
                onClick={() => resetWordle(true)}
                className="text-xs font-medium text-[#6B7280] hover:text-[#4F46E5] dark:text-[#94A3B8] dark:hover:text-[#A5B4FC] cursor-pointer"
              >
                Đổi từ khóa khác →
              </button>
            </div>
          )}

          <div className="space-y-1.5 pt-1">
            {KEYBOARD_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="flex justify-center gap-1">
                {row.map((key) => (
                  <motion.button
                    key={key}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => handleVirtualKey(key)}
                    className={`h-10 rounded-lg font-mono text-xs font-bold bg-[#F3F4F6] dark:bg-white/10 text-[#111827] dark:text-white hover:bg-[#E5E7EB] dark:hover:bg-white/20 cursor-pointer flex items-center justify-center ${
                      key === 'ENTER' || key === 'BACK' ? 'px-2.5 sm:px-3.5' : 'w-7 sm:w-9'
                    }`}
                  >
                    {key === 'BACK' ? <Delete className="w-4 h-4" /> : key === 'ENTER' ? 'OK' : key}
                  </motion.button>
                ))}
              </div>
            ))}
          </div>
        </motion.section>
      )}

      {activeTab === 'match' && (
        <motion.section
          key="match"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-5 will-change-[transform,opacity]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                Ghép cặp nhanh
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                Chọn 1 khái niệm bên trái và ghép đúng với công thức / ý nghĩa bên phải.
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-[#374151] dark:text-[#CBD5E1]">
              <span>
                Đã ghép: {matchedIds.length}/{matchRoundPairs.length}
              </span>
              <span>Lượt: {matchMoves}</span>
              <span>{matchSeconds}s</span>
              <button
                type="button"
                onClick={() => startMatchRound()}
                className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 font-sans font-semibold hover:border-[#4F46E5]/50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Ván mới</span>
              </button>
            </div>
          </div>

          {matchRoundPairs.length < 4 ? (
            <div className="py-10 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
              Chưa đủ dữ liệu ghép cặp cho bộ lọc này. Bạn hãy chọn môn khác hoặc bấm "AI tạo cặp thẻ mới" ở trên nhé.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Cột trái: Khái niệm */}
              <div className="space-y-2.5">
                {matchRoundPairs.map((pair) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedLeftId === pair.id;
                  const isWrong = matchMistake?.leftId === pair.id;
                  return (
                    <motion.button
                      key={`L_${pair.id}`}
                      type="button"
                      disabled={isMatched}
                      animate={isWrong ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.28 }}
                      onClick={() => handleSelectLeft(pair.id)}
                      className={`w-full min-h-[62px] rounded-2xl border p-3.5 text-left text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        isMatched
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400/60 text-emerald-800 dark:text-emerald-200 cursor-default'
                          : isWrong
                          ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200'
                          : isSelected
                          ? 'bg-[#EEF2FF] dark:bg-[#4F46E5]/20 border-[#4F46E5] text-[#1E1B4B] dark:text-white'
                          : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50'
                      }`}
                    >
                      <span className="flex-1 min-w-0 leading-snug">
                        <MathMarkdown content={pair.left} compact />
                      </span>
                      {isMatched && <Check className="w-4 h-4 shrink-0 text-emerald-600" />}
                    </motion.button>
                  );
                })}
              </div>

              {/* Cột phải: Công thức / Ý nghĩa */}
              <div className="space-y-2.5">
                {matchRightOrder.map((pair) => {
                  const isMatched = matchedIds.includes(pair.id);
                  const isSelected = selectedRightId === pair.id;
                  const isWrong = matchMistake?.rightId === pair.id;
                  return (
                    <motion.button
                      key={`R_${pair.id}`}
                      type="button"
                      disabled={isMatched}
                      animate={isWrong ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
                      transition={{ duration: 0.28 }}
                      onClick={() => handleSelectRight(pair.id)}
                      className={`w-full min-h-[62px] rounded-2xl border p-3.5 text-left text-xs sm:text-sm transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                        isMatched
                          ? 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-400/60 text-emerald-800 dark:text-emerald-200 cursor-default'
                          : isWrong
                          ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200'
                          : isSelected
                          ? 'bg-[#EEF2FF] dark:bg-[#4F46E5]/20 border-[#4F46E5] text-[#1E1B4B] dark:text-white'
                          : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#E2E8F0] hover:border-[#4F46E5]/50'
                      }`}
                    >
                      <span className="flex-1 min-w-0 leading-snug">
                        <MathMarkdown content={pair.right} compact />
                      </span>
                      {isMatched && <Check className="w-4 h-4 shrink-0 text-emerald-600" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          {matchDone && (
            <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  Xuất sắc! Hoàn thành trong {matchSeconds} giây với {matchMoves} lượt chọn.
                </p>
                <p className="text-xs text-emerald-800/80 dark:text-emerald-200/80">
                  Cây tri thức đã nhận thêm +15 điểm. Thử thêm một ván khác nhé!
                </p>
              </div>
              <button
                type="button"
                onClick={() => startMatchRound()}
                className="min-h-[42px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer shrink-0"
              >
                Chơi ván tiếp theo
              </button>
            </div>
          )}
        </motion.section>
      )}

      {activeTab === 'jar' && (
        <motion.section
          key="jar"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-6 space-y-5 will-change-[transform,opacity]"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#111827] dark:text-white">
                Hũ thủy tinh nỗ lực
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                Bấm vào từng viên đá xám để làm lại. Trả lời đúng sẽ hóa thành Ngôi sao vàng lấp lánh (+15 điểm).
              </p>
            </div>
            <div className="text-xs font-mono font-semibold text-[#D97706] tabular-nums">
              {starItems.length} sao vàng · {stoneItems.length} viên đá
            </div>
          </div>

          <div className="rounded-3xl border-2 border-[#C7D2FE] dark:border-indigo-500/30 bg-gradient-to-b from-[#EEF2FF]/60 to-[#F8FAFC] dark:from-[#1E293B]/60 dark:to-[#0B0F19] p-5 min-h-[190px]">
            {effortJar.length === 0 ? (
              <div className="h-[150px] flex flex-col items-center justify-center text-center text-sm text-[#6B7280] dark:text-[#94A3B8] space-y-1">
                <Star className="w-7 h-7 text-amber-400" />
                <span>
                  Hũ đang trống. Khi làm sai câu hỏi ở Luyện đề hoặc Thử thách 60s, viên đá sẽ rơi vào đây.
                </span>
              </div>
            ) : (
              <div ref={jarListRef} className="flex flex-wrap gap-2.5">
                {effortJar.map((item) => {
                  const isStar = item.status === 'star';
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openStoneRetry(item)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs font-semibold border cursor-pointer max-w-full ${
                        isStar
                          ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-400/40 text-amber-800 dark:text-amber-200'
                          : 'bg-[#E5E7EB] dark:bg-white/10 border-[#D1D5DB] dark:border-white/15 text-[#374151] dark:text-[#E2E8F0]'
                      }`}
                    >
                      {isStar ? (
                        <Star className="w-4 h-4 fill-amber-400 text-amber-500 shrink-0" />
                      ) : (
                        <span className="w-3 h-3 rounded-full bg-[#6B7280] shrink-0" />
                      )}
                      <span className="truncate max-w-[220px]">
                        {SUBJECTS[item.subject].shortName}: {stripMathToPlainText(item.question)}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.section>
      )}

      {activeTab === 'boss' && (
        <motion.section
          key="boss"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          className={`rounded-2xl border p-6 space-y-5 will-change-[transform,opacity] ${cardThemeClass}`}
        >
          {!bossRunning && !bossFinished && (
            <div className="text-center py-6 space-y-4 max-w-lg mx-auto">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <Swords className="w-7 h-7" />
              </div>
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                Boss cuối tuần — 10 câu tổng hợp
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
                Thử thách kết hợp cả 4 môn (Toán, Ngữ văn, Tiếng Anh, KHTN). Sai không quá 2 câu (đạt ≥ 8/10) để hạ Boss, nhận +40 điểm và mở danh hiệu <strong>Kẻ diệt Boss</strong>!
              </p>
              {extras.boss.bestScore > 0 && (
                <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
                  Thành tích cao nhất: <strong>{extras.boss.bestScore}/10</strong>
                  {derived.bossClearedThisWeek ? ' · Đã vượt tuần này' : ''}
                </p>
              )}
              {derived.bossOpenNow ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={startBossFight}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold cursor-pointer"
                >
                  <Swords className="w-4 h-4" />
                  <span>{derived.bossClearedThisWeek ? 'Đánh lại Boss' : 'Bắt đầu khiêu chiến'}</span>
                </motion.button>
              ) : (
                <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3.5 text-xs sm:text-sm text-amber-800 dark:text-amber-200">
                  Boss cuối tuần mở vào <strong>Thứ 7 &amp; Chủ nhật</strong>. Bạn ôn thêm gói bẫy hoặc quay lại cuối tuần nhé!
                </div>
              )}
            </div>
          )}

          {bossRunning && currentBossQ && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                <span className="inline-flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
                  <Swords className="w-4 h-4" />
                  <span>Câu {bossIdx + 1}/{bossQueue.length}</span>
                </span>
                <span className="text-[#4B5563] dark:text-[#94A3B8] tabular-nums">
                  Đúng: <strong className="text-emerald-600 dark:text-emerald-400">{bossCorrectCount}</strong> · Sai:{' '}
                  <strong className="text-rose-600 dark:text-rose-400">{bossIdx - bossCorrectCount}</strong>/2 cho phép
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#F3F4F6] dark:bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-rose-500 transition-all duration-300"
                  style={{ width: `${((bossIdx + 1) / bossQueue.length) * 100}%` }}
                />
              </div>
              <div className="text-xs font-semibold" style={{ color: SUBJECTS[currentBossQ.subject].color }}>
                {SUBJECTS[currentBossQ.subject].shortName}
                {currentBossQ.topicName ? ` · ${currentBossQ.topicName}` : ''}
              </div>
              <div className="text-base sm:text-lg font-semibold text-[#111827] dark:text-white leading-relaxed">
                <MathMarkdown content={currentBossQ.question} compact />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['A', 'B', 'C', 'D'] as OptionKey[]).map((key) => {
                  let cls =
                    'border-[#E5E7EB] dark:border-white/10 hover:border-rose-400 bg-[#F9FAFB] dark:bg-[#0B0F19]';
                  if (bossFeedback) {
                    if (key === bossFeedback.correct) {
                      cls =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
                    } else if (key === bossFeedback.chosen) {
                      cls =
                        'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleBossAnswer(key)}
                      className={`min-h-[48px] rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer flex items-start gap-2.5 ${cls}`}
                    >
                      <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
                        {key}.
                      </span>
                      <span className="flex-1 min-w-0">
                        <MathMarkdown content={currentBossQ.options[key] ?? ''} compact />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {bossFinished && (
            <div className="text-center py-4 space-y-4 max-w-md mx-auto">
              <Trophy
                className={`w-11 h-11 mx-auto ${
                  bossResultInfo?.cleared ? 'text-amber-500' : 'text-[#9CA3AF]'
                }`}
              />
              <h2 className="text-xl font-bold text-[#111827] dark:text-white">
                {bossResultInfo?.cleared
                  ? bossResultInfo.firstClear
                    ? 'Hạ gục Boss thành công! (+40đ)'
                    : 'Tiếp tục thắng Boss! (+15đ)'
                  : 'Suýt hạ được Boss rồi!'}
              </h2>
              <div className="text-3xl font-bold text-rose-600 dark:text-rose-400 tabular-nums">
                {bossCorrectCount}/{bossQueue.length}
              </div>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                {bossResultInfo?.cleared
                  ? 'Bạn đã giữ được kỷ luật tuyệt vời trước 10 câu tổng hợp 4 môn.'
                  : 'Các câu sai đã được chuyển vào Hũ nỗ lực để bạn ôn lại.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={startBossFight}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-rose-600 text-white text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Đánh lại</span>
                </button>
                {bossResultInfo?.cleared && (
                  <button
                    type="button"
                    onClick={() =>
                      openShareCard({
                        headline: 'Chiến thắng Boss cuối tuần',
                        subtitle: 'Vượt qua 10 câu tổng hợp cả 4 môn GDPT 2018',
                        studentName: settings.studentName || 'Học viên Ôn Thi 10',
                        titleLabel: 'Kẻ diệt Boss',
                        scoreLabel: 'Kết quả Boss',
                        scoreValue: `${bossCorrectCount}/${bossQueue.length}`,
                        treeLevel: derived.treeLevel.level,
                        treeName: derived.treeLevel.name,
                        treePoints,
                        streakDays: streak.current,
                        highlightBadge: 'Kẻ diệt Boss',
                        stickerEmoji: derived.equippedStickerMeta.previewValue || undefined,
                        isDark: settings.theme === 'dark',
                      })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-200 text-sm font-semibold cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Xuất thẻ thành tích</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </motion.section>
      )}

      {/* CÂY TRI THỨC & LƯỚI HUY HIỆU */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5">
          <KnowledgeTree levelInfo={treeLevel} points={treePoints} showPathLink />
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-[#4F46E5]" />
              <span>Huy hiệu thành tích</span>
            </h2>
            <Link
              to="/path"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline whitespace-nowrap"
            >
              <span>
                {derived.badgeStatuses.filter((b) => b.unlocked).length}/
                {derived.badgeStatuses.length} · Xem tủ đồ
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {derived.badgeStatuses.slice(0, 8).map(({ meta, unlocked, progress, target }) => {
              const isSecretLocked = Boolean(meta.hidden && !unlocked);
              return (
                <div
                  key={meta.id}
                  className={`rounded-xl border p-3.5 flex items-start gap-3 ${
                    unlocked
                      ? 'bg-[#EEF2FF]/60 dark:bg-indigo-500/10 border-[#4F46E5]/30'
                      : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10 opacity-80'
                  }`}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: unlocked ? meta.accentColor : '#9CA3AF' }}
                  >
                    {unlocked ? <Sparkles className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0 space-y-0.5 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#111827] dark:text-white truncate">
                        {isSecretLocked ? '???' : meta.name}
                      </p>
                      {!isSecretLocked && (
                        <span className="text-[10px] font-mono tabular-nums text-[#6B7280] dark:text-[#94A3B8] shrink-0">
                          {progress}/{target}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-[#4B5563] dark:text-[#94A3B8] leading-snug">
                      {isSecretLocked
                        ? 'Huy hiệu ẩn — khám phá nhé!'
                        : unlocked
                        ? meta.description
                        : meta.conditionLabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal làm lại viên đá trong Hũ nỗ lực */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedStone && (
              <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelectedStone(null)}
                  className="fixed inset-0 bg-slate-950/65 backdrop-blur-md"
                />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="relative z-10 w-full max-w-lg rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-6 space-y-4 shadow-2xl will-change-[transform,opacity]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                  {SUBJECTS[selectedStone.subject].shortName} ·{' '}
                  {selectedStone.status === 'star' ? 'Ngôi sao vàng' : 'Gỡ lỗi câu sai'}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedStone(null)}
                  aria-label="Đóng"
                  className="p-1.5 rounded-lg hover:bg-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="text-sm sm:text-base font-semibold text-[#111827] dark:text-white leading-relaxed">
                <MathMarkdown content={selectedStone.question} compact />
              </div>

              {selectedStone.options && selectedStone.correctAnswer ? (
                <div className="space-y-2">
                  {(['A', 'B', 'C', 'D'] as OptionKey[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => submitStoneRetry(k)}
                      className={`w-full rounded-xl border p-3 text-left text-sm flex items-start gap-2 cursor-pointer transition-colors ${
                        stoneStatus === 'right' && k === selectedStone.correctAnswer
                          ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15'
                          : stoneStatus === 'wrong' && stoneChoice === k
                          ? 'border-rose-500 bg-rose-50 dark:bg-rose-500/15'
                          : 'border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50'
                      }`}
                    >
                      <span className="font-mono font-bold">{k}.</span>
                      <span>
                        <MathMarkdown content={selectedStone.options?.[k] ?? ''} compact />
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={markManualStoneSolved}
                  className="w-full min-h-[42px] rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold cursor-pointer"
                >
                  Đã hiểu & hóa thành sao vàng
                </button>
              )}

              {(stoneStatus === 'right' ||
                stoneStatus === 'wrong' ||
                selectedStone.status === 'star') &&
                selectedStone.explanation && (
                  <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] p-3 text-xs text-[#374151] dark:text-[#CBD5E1]">
                    <MathMarkdown content={selectedStone.explanation} compact />
                  </div>
                )}

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const correctLabel =
                      selectedStone.correctAnswer &&
                      selectedStone.options?.[selectedStone.correctAnswer]
                        ? `${selectedStone.correctAnswer}. ${selectedStone.options[selectedStone.correctAnswer]}`
                        : selectedStone.correctAnswer ?? '';
                    const prompt = `Giải thích giúp mình câu này trong Hũ nỗ lực (môn ${SUBJECTS[selectedStone.subject].shortName}):\n"${selectedStone.question}"${
                      correctLabel ? `\nĐáp án đúng: ${correctLabel}` : ''
                    }\nHãy chỉ rõ hướng giải từng bước và bẫy dễ nhầm lẫn nhé!`;
                    setSelectedStone(null);
                    openAISidebar(prompt);
                  }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl bg-[#EEF2FF] dark:bg-[#4F46E5]/20 border border-[#C7D2FE] dark:border-[#6366F1]/40 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:bg-[#E0E7FF] dark:hover:bg-[#4F46E5]/30 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Hỏi Gia sư AI câu này</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
