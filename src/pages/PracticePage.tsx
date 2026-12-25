import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  BookOpenText,
  CheckCircle2,
  Clock,
  Loader2,
  MessageSquareText,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS, filterTopics } from '../data';
import { useApp } from '../context/AppContext';
import { GradeLevel, OptionKey, SubjectId } from '../types/knowledge';
import { isCleanField } from '../utils/placeholder';
import {
  EXAM_BLUEPRINTS,
  GeminiClientError,
  GeneratedAIExamBundle,
  LiteratureEssayGuide,
  explainAnswerStream,
  generateAIExamBundle,
} from '../utils/gemini';
import {
  loadAIExamCache,
  makeAIExamCacheKey,
  saveAIExamCache,
} from '../utils/storage';
import { MathMarkdown } from '../components/MathMarkdown';

type PracticeTab = 'quick' | 'ai';
type Difficulty = 'de' | 'trung_binh' | 'kho';

interface QuizQuestion {
  id: string;
  topicId?: string;
  subject: SubjectId;
  grade?: GradeLevel;
  section?: string;
  topicTag: string;
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
  source: 'quickQuiz' | 'aiExam';
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];
const GRADES: Array<GradeLevel | 'all'> = ['all', 9, 8, 7, 6];
const COUNTS: Array<5 | 10 | 15> = [5, 10, 15];

function formatTimer(seconds: number): string {
  const safe = Math.max(0, seconds);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PracticePage() {
  const {
    topics,
    aiCache,
    settings,
    hasApiKey,
    addWrongNote,
    addExamAttempt,
    examHistory,
    openAISidebar,
    showToast,
  } = useApp();

  const [tab, setTab] = useState<PracticeTab>('quick');

  // Bộ lọc Luyện nhanh
  const [quickSubject, setQuickSubject] = useState<SubjectId | 'all'>('all');
  const [quickGrade, setQuickGrade] = useState<GradeLevel | 'all'>('all');
  const [quickFocusOnly, setQuickFocusOnly] = useState(false);

  // Cấu hình Thi thử AI
  const [aiSubject, setAiSubject] = useState<SubjectId>('toan');
  const [aiCount, setAiCount] = useState<5 | 10 | 15>(5);
  const [aiDifficulty, setAiDifficulty] = useState<Difficulty>('trung_binh');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiPrefetching, setAiPrefetching] = useState(false);
  const [aiCacheVersion, setAiCacheVersion] = useState(0);
  const abortRef = useRef<AbortController | null>(null);
  const prefetchAbortRef = useRef<AbortController | null>(null);

  // Streaming giải thích nhanh cho từng câu đã nộp
  const [streamingExplainId, setStreamingExplainId] = useState<string | null>(null);
  const [streamedExplanations, setStreamedExplanations] = useState<Record<string, string>>({});
  const explainAbortRef = useRef<AbortController | null>(null);

  // Trạng thái bài làm đang diễn ra
  const [activeMode, setActiveMode] = useState<PracticeTab | null>(null);
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [readingPassage, setReadingPassage] = useState<string | null>(null);
  const [essayGuide, setEssayGuide] = useState<LiteratureEssayGuide | null>(null);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [sessionSubject, setSessionSubject] = useState<SubjectId | 'all'>('all');
  const [sessionDifficulty, setSessionDifficulty] = useState<Difficulty | undefined>(undefined);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      prefetchAbortRef.current?.abort();
      explainAbortRef.current?.abort();
    };
  }, []);

  const activeExamCacheKey = makeAIExamCacheKey(aiSubject, aiDifficulty, aiCount);
  const cachedExamBundle = useMemo(() => {
    const cache = loadAIExamCache<GeneratedAIExamBundle>();
    return cache[activeExamCacheKey]?.bundle ?? null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExamCacheKey, aiCacheVersion]);

  const activeBlueprint = EXAM_BLUEPRINTS[aiSubject];

  // Gom toàn bộ câu selfCheck hợp lệ theo bộ lọc Luyện nhanh
  const quickPool = useMemo<QuizQuestion[]>(() => {
    const filtered = filterTopics(topics, {
      subject: quickSubject,
      grade: quickGrade,
      examFocusOnly: quickFocusOnly,
    });

    const list: QuizQuestion[] = [];
    for (const topic of filtered) {
      const cached = aiCache[topic.id];
      const quiz =
        isCleanField(topic.selfCheck?.question) &&
        topic.selfCheck.options.A &&
        topic.selfCheck.options.B &&
        topic.selfCheck.options.C &&
        topic.selfCheck.options.D
          ? topic.selfCheck
          : cached?.selfCheck?.question
          ? cached.selfCheck
          : null;

      if (!quiz) continue;
      list.push({
        id: `q_${topic.id}`,
        topicId: topic.id,
        subject: topic.subject,
        grade: topic.grade,
        topicTag: topic.name,
        question: quiz.question,
        options: quiz.options,
        answer: quiz.answer,
        explanation: quiz.explanation,
        source: 'quickQuiz',
      });
    }
    return list;
  }, [topics, aiCache, quickSubject, quickGrade, quickFocusOnly]);

  // Chốt điểm, bắn pháo giấy nếu đạt cao, và lưu lỗi sai
  const finishSession = (
    currentQuestions: QuizQuestion[],
    currentAnswers: Record<string, OptionKey>,
    duration: number
  ) => {
    let score = 0;
    let wrongCount = 0;

    for (const q of currentQuestions) {
      const chosen = currentAnswers[q.id];
      if (chosen === q.answer) {
        score += 1;
      } else {
        wrongCount += 1;
        addWrongNote({
          topicId: q.topicId,
          subject: q.subject,
          grade: q.grade,
          question: q.question,
          options: q.options,
          chosenAnswer: chosen,
          correctAnswer: q.answer,
          explanation: q.explanation,
          source: q.source,
        });
      }
    }

    setSubmitted(true);
    addExamAttempt({
      mode: activeMode ?? 'quick',
      subject: sessionSubject,
      difficulty: sessionDifficulty,
      score,
      total: currentQuestions.length,
      durationSec: duration,
    });

    const ratio = currentQuestions.length > 0 ? score / currentQuestions.length : 0;
    if (ratio >= 0.8) {
      confetti({
        particleCount: 80,
        spread: 75,
        origin: { y: 0.58 },
      });
    }

    if (wrongCount > 0) {
      showToast(
        `Đạt ${score}/${currentQuestions.length} câu đúng · Đã lưu ${wrongCount} câu sai vào sổ tay.`,
        'info'
      );
    } else {
      showToast(
        `Xuất sắc! Bạn đúng tuyệt đối ${score}/${currentQuestions.length} câu.`,
        'success'
      );
    }
  };

  // Bộ đếm thời gian làm bài
  useEffect(() => {
    if (!activeMode || submitted || sessionQuestions.length === 0) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (activeMode === 'ai') {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [activeMode, submitted, sessionQuestions.length]);

  // Tự nộp bài an toàn khi đồng hồ Thi thử AI chạm 0
  useEffect(() => {
    if (
      activeMode === 'ai' &&
      !submitted &&
      sessionQuestions.length > 0 &&
      elapsedSec > 0 &&
      timeLeft === 0
    ) {
      finishSession(sessionQuestions, answers, elapsedSec);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMode, submitted, sessionQuestions.length, timeLeft]);

  const startQuickQuiz = () => {
    if (quickPool.length === 0) {
      showToast('Chưa có câu hỏi phù hợp bộ lọc này.', 'error');
      return;
    }
    const shuffled = [...quickPool];
    for (let i = shuffled.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setSessionQuestions(shuffled);
    setReadingPassage(null);
    setEssayGuide(null);
    setAnswers({});
    setSubmitted(false);
    setElapsedSec(0);
    setTimeLeft(0);
    setSessionSubject(quickSubject);
    setSessionDifficulty(undefined);
    setActiveMode('quick');
  };

  const buildLocalFallbackQuestions = (
    targetSubject: SubjectId,
    needed: number,
    existingTexts: Set<string>
  ): QuizQuestion[] => {
    const pool: QuizQuestion[] = [];
    for (const topic of topics) {
      if (topic.subject !== targetSubject) continue;
      const cached = aiCache[topic.id];
      const quiz =
        isCleanField(topic.selfCheck?.question) &&
        OPTION_KEYS.every((k) => Boolean(topic.selfCheck.options[k]?.trim()))
          ? topic.selfCheck
          : cached?.selfCheck?.question
          ? cached.selfCheck
          : null;
      if (!quiz) continue;
      const norm = quiz.question.trim().toLowerCase();
      if (existingTexts.has(norm)) continue;
      existingTexts.add(norm);
      pool.push({
        id: `local_${topic.id}_${Date.now()}`,
        topicId: topic.id,
        subject: topic.subject,
        grade: topic.grade,
        topicTag: topic.name,
        question: quiz.question,
        options: quiz.options,
        answer: quiz.answer,
        explanation: quiz.explanation,
        source: 'quickQuiz',
      });
    }
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, needed);
  };

  const persistExamToCache = (cacheKey: string, bundle: GeneratedAIExamBundle) => {
    const current = loadAIExamCache<GeneratedAIExamBundle>();
    current[cacheKey] = {
      key: cacheKey,
      createdAt: new Date().toISOString(),
      bundle,
    };
    saveAIExamCache(current);
    setAiCacheVersion((v) => v + 1);
  };

  const prefetchRemainingExamBatches = async (params: {
    cacheKey: string;
    subject: SubjectId;
    difficulty: Difficulty;
    totalTarget: number;
    initialBundle: GeneratedAIExamBundle;
    initialQuestions: QuizQuestion[];
  }) => {
    let remaining = params.totalTarget - params.initialQuestions.length;
    if (remaining <= 0) return;

    prefetchAbortRef.current?.abort();
    const controller = new AbortController();
    prefetchAbortRef.current = controller;
    setAiPrefetching(true);

    let accumulated = [...params.initialQuestions];
    let bundleQuestions = [...params.initialBundle.questions];

    try {
      while (remaining > 0 && !controller.signal.aborted) {
        const batchSize = Math.min(5, remaining);
        const nextBatch = await generateAIExamBundle({
          apiKey: settings.geminiApiKey,
          subject: params.subject,
          count: batchSize,
          difficulty: params.difficulty,
          avoidQuestions: accumulated.map((q) => q.question),
          includeLiteratureContext: false,
          signal: controller.signal,
        });

        if (controller.signal.aborted) return;

        const mapped: QuizQuestion[] = nextBatch.questions.map((g) => ({
          id: g.id,
          subject: params.subject,
          grade: 9,
          section: g.section,
          topicTag: g.topicTag,
          question: g.question,
          options: g.options,
          answer: g.answer,
          explanation: g.explanation,
          source: 'aiExam',
        }));

        accumulated = [...accumulated, ...mapped];
        bundleQuestions = [...bundleQuestions, ...nextBatch.questions];
        remaining = params.totalTarget - accumulated.length;

        setSessionQuestions(accumulated);
        persistExamToCache(params.cacheKey, {
          ...params.initialBundle,
          questions: bundleQuestions,
        });
      }
    } catch {
      if (controller.signal.aborted) return;
      // Nếu API bận (429/503/timeout) khi tải ngầm -> bù ngay từ kho câu hỏi có sẵn để không treo màn hình
      const seen = new Set(accumulated.map((q) => q.question.trim().toLowerCase()));
      const fallbackItems = buildLocalFallbackQuestions(params.subject, remaining, seen);
      if (fallbackItems.length > 0) {
        accumulated = [...accumulated, ...fallbackItems];
        setSessionQuestions(accumulated);
        showToast(
          `AI đang bận, đã tự động bù ${fallbackItems.length} câu từ kho có sẵn.`,
          'info'
        );
      }
    } finally {
      if (prefetchAbortRef.current === controller) {
        setAiPrefetching(false);
        prefetchAbortRef.current = null;
      }
    }
  };

  const applyExamBundle = (
    bundle: GeneratedAIExamBundle,
    subject: SubjectId,
    difficulty: Difficulty,
    totalCount: number
  ) => {
    const normalized: QuizQuestion[] = bundle.questions.map((g) => ({
      id: g.id,
      subject,
      grade: 9,
      section: g.section,
      topicTag: g.topicTag,
      question: g.question,
      options: g.options,
      answer: g.answer,
      explanation: g.explanation,
      source: 'aiExam',
    }));

    setSessionQuestions(normalized);
    setReadingPassage(bundle.readingPassage ?? null);
    setEssayGuide(bundle.essayGuide ?? null);
    setAnswers({});
    setSubmitted(false);
    setStreamedExplanations({});
    setStreamingExplainId(null);
    setElapsedSec(0);
    setTimeLeft(totalCount * 90);
    setSessionSubject(subject);
    setSessionDifficulty(difficulty);
    setActiveMode('ai');
    return normalized;
  };

  const startAIExam = async (forceNew = false) => {
    const cacheKey = activeExamCacheKey;

    // Ưu tiên nạp tức thì từ cache khi người dùng không bấm "Sinh bộ mới"
    if (!forceNew && cachedExamBundle && cachedExamBundle.questions.length >= aiCount) {
      applyExamBundle(
        {
          ...cachedExamBundle,
          questions: cachedExamBundle.questions.slice(0, aiCount),
        },
        aiSubject,
        aiDifficulty,
        aiCount
      );
      showToast(`Đã mở nhanh bộ đề ${aiCount} câu từ bộ nhớ đệm.`, 'info');
      return;
    }

    if (!hasApiKey) {
      setAiError('Chưa có Gemini API Key. Hãy vào mục Cài đặt để dán khóa cá nhân.');
      return;
    }

    abortRef.current?.abort();
    prefetchAbortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setAiLoading(true);
    setAiError(null);

    // Sinh ngay lô đầu 5 câu để vào phòng thi siêu nhanh; các câu còn lại prefetch ngầm!
    const firstBatchSize = Math.min(5, aiCount);

    try {
      const bundle = await generateAIExamBundle({
        apiKey: settings.geminiApiKey,
        subject: aiSubject,
        count: firstBatchSize,
        difficulty: aiDifficulty,
        signal: controller.signal,
      });

      const initialNormalized = applyExamBundle(bundle, aiSubject, aiDifficulty, aiCount);
      persistExamToCache(cacheKey, bundle);

      if (aiCount > initialNormalized.length) {
        showToast(
          `Đã sẵn sàng ${initialNormalized.length} câu đầu — đang tải ngầm ${aiCount - initialNormalized.length} câu tiếp theo...`,
          'success'
        );
        void prefetchRemainingExamBatches({
          cacheKey,
          subject: aiSubject,
          difficulty: aiDifficulty,
          totalTarget: aiCount,
          initialBundle: bundle,
          initialQuestions: initialNormalized,
        });
      } else {
        showToast(`Đã tạo xong đề thi thử ${initialNormalized.length} câu chuẩn cấu trúc.`, 'success');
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

      // Auto fallback về kho câu hỏi có sẵn để không treo màn hình loading
      const fallback = buildLocalFallbackQuestions(aiSubject, aiCount, new Set());
      if (fallback.length > 0) {
        setSessionQuestions(fallback);
        setReadingPassage(null);
        setEssayGuide(null);
        setAnswers({});
        setSubmitted(false);
        setStreamedExplanations({});
        setStreamingExplainId(null);
        setElapsedSec(0);
        setTimeLeft(fallback.length * 90);
        setSessionSubject(aiSubject);
        setSessionDifficulty(aiDifficulty);
        setActiveMode('ai');
        showToast(
          `AI đang quá tải, đã mở ngay ${fallback.length} câu từ kho ${SUBJECTS[aiSubject].shortName} có sẵn.`,
          'info'
        );
      } else if (err instanceof GeminiClientError) {
        setAiError(err.message);
      } else {
        setAiError('Không thể tạo đề thi lúc này. Vui lòng thử lại.');
      }
    } finally {
      if (abortRef.current === controller) {
        setAiLoading(false);
        abortRef.current = null;
      }
    }
  };

  const handleStreamExplain = async (q: QuizQuestion, chosen?: OptionKey) => {
    if (!hasApiKey) {
      openAISidebar(
        `Mình vừa làm sai câu này (chọn ${chosen ?? 'bỏ trống'}, đáp án đúng là ${q.answer}):\n"${q.question}"\nHãy giải thích từng bước thật dễ hiểu.`
      );
      return;
    }

    explainAbortRef.current?.abort();
    const controller = new AbortController();
    explainAbortRef.current = controller;
    setStreamingExplainId(q.id);
    setStreamedExplanations((prev) => ({ ...prev, [q.id]: '' }));

    try {
      const chosenText = chosen && q.options[chosen] ? `${chosen}. ${q.options[chosen]}` : chosen;
      const correctText = `${q.answer}. ${q.options[q.answer]}`;
      const finalText = await explainAnswerStream({
        apiKey: settings.geminiApiKey,
        subject: q.subject,
        question: q.question,
        chosenAnswer: chosenText,
        correctAnswer: correctText,
        baseExplanation: q.explanation,
        onChunk: (_delta, accumulated) => {
          setStreamedExplanations((prev) => ({ ...prev, [q.id]: accumulated }));
        },
        signal: controller.signal,
      });
      setStreamedExplanations((prev) => ({ ...prev, [q.id]: finalText }));
    } catch {
      if (!controller.signal.aborted) {
        setStreamedExplanations((prev) => {
          const copy = { ...prev };
          if (!copy[q.id]?.trim()) delete copy[q.id];
          return copy;
        });
      }
    } finally {
      if (explainAbortRef.current === controller) {
        setStreamingExplainId(null);
        explainAbortRef.current = null;
      }
    }
  };

  const exitSession = () => {
    prefetchAbortRef.current?.abort();
    explainAbortRef.current?.abort();
    setAiPrefetching(false);
    setStreamingExplainId(null);
    setStreamedExplanations({});
    setActiveMode(null);
    setSessionQuestions([]);
    setReadingPassage(null);
    setEssayGuide(null);
    setAnswers({});
    setSubmitted(false);
    setElapsedSec(0);
    setTimeLeft(0);
  };

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = sessionQuestions.length;
  const answeredRatio = totalQuestions > 0 ? answeredCount / totalQuestions : 0;
  const finalScore = submitted
    ? sessionQuestions.filter((q) => answers[q.id] === q.answer).length
    : 0;

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
            Luyện đề &amp; Thi thử
          </h1>
          <p className="mt-0.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Luyện nhanh kho câu hỏi hoặc tạo đề thi thử AI chuẩn cấu trúc tuyển sinh vào lớp 10.
          </p>
        </div>

        {activeMode && (
          <div className="inline-flex items-center gap-3 text-sm font-mono tabular-nums text-[#111827] dark:text-white">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10">
              <Clock className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
              <span>{activeMode === 'ai' ? formatTimer(timeLeft) : formatTimer(elapsedSec)}</span>
            </span>
            <button
              type="button"
              onClick={exitSession}
              className="font-sans text-xs font-medium min-h-[36px] px-2.5 rounded-lg text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white cursor-pointer"
            >
              Thoát đề
            </button>
          </div>
        )}
      </div>

      {/* Màn hình cấu hình khi chưa vào phòng thi */}
      {!activeMode && (
        <>
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10">
            <button
              type="button"
              onClick={() => setTab('quick')}
              className={`min-h-[40px] px-4 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                tab === 'quick'
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#4B5563] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              Luyện nhanh
            </button>
            <button
              type="button"
              onClick={() => setTab('ai')}
              className={`min-h-[40px] px-4 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                tab === 'ai'
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#4B5563] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              Thi thử AI chuẩn 10
            </button>
          </div>

          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
          >
            {tab === 'quick' ? (
              <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-5">
                <div className="space-y-2">
                  <div className="text-sm font-medium text-[#111827] dark:text-white">Chọn môn</div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setQuickSubject('all')}
                      className={`min-h-[42px] px-3.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                        quickSubject === 'all'
                          ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                          : 'border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50'
                      }`}
                    >
                      Cả 4 môn
                    </button>
                    {SUBJECT_LIST.map((sid) => (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => setQuickSubject(sid)}
                        className={`min-h-[42px] px-3.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                          quickSubject === sid
                            ? 'text-white border-transparent'
                            : 'border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50'
                        }`}
                        style={
                          quickSubject === sid
                            ? { backgroundColor: SUBJECTS[sid].color }
                            : undefined
                        }
                      >
                        {SUBJECTS[sid].shortName}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-[#111827] dark:text-white">
                      Khối lớp
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {GRADES.map((g) => (
                        <button
                          key={String(g)}
                          type="button"
                          onClick={() => setQuickGrade(g)}
                          className={`min-h-[38px] px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                            quickGrade === g
                              ? 'bg-[#111827] text-white dark:bg-white dark:text-[#0B0F19]'
                              : 'bg-[#F6F7FB] dark:bg-[#0B0F19] text-[#4B5563] dark:text-[#94A3B8]'
                          }`}
                        >
                          {g === 'all' ? 'Mọi lớp' : `Lớp ${g}`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setQuickFocusOnly((prev) => !prev)}
                    className={`min-h-[40px] px-3.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                      quickFocusOnly
                        ? 'border-[#4F46E5] bg-[#4F46E5]/10 text-[#4F46E5] dark:text-[#A5B4FC]'
                        : 'border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#94A3B8]'
                    }`}
                  >
                    Chỉ lấy Trọng tâm thi 10
                  </button>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-sm text-[#4B5563] dark:text-[#94A3B8] tabular-nums">
                    Sẵn sàng{' '}
                    <strong className="text-[#111827] dark:text-white">{quickPool.length}</strong>{' '}
                    câu trắc nghiệm (chạy cả khi chưa có API Key).
                  </span>

                  <button
                    type="button"
                    onClick={startQuickQuiz}
                    disabled={quickPool.length === 0}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-50 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-4 h-4" />
                    <span>Bắt đầu luyện</span>
                  </button>
                </div>
              </section>
            ) : (
              <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-5">
                {!hasApiKey && (
                  <div className="rounded-xl bg-[#EEF2FF]/70 dark:bg-[#4F46E5]/10 border border-[#C7D2FE] dark:border-[#6366F1]/30 p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                    <span className="text-[#374151] dark:text-[#E2E8F0]">
                      Cần dán Gemini API Key cá nhân để tạo đề thi thử chuẩn cấu trúc.
                    </span>
                    <Link
                      to="/settings"
                      className="font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline whitespace-nowrap"
                    >
                      Dán API Key
                    </Link>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-sm font-medium text-[#111827] dark:text-white">
                    Chọn môn thi
                  </div>
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
                    {SUBJECT_LIST.map((sid) => (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => setAiSubject(sid)}
                        className={`min-h-[44px] px-3.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                          aiSubject === sid
                            ? 'text-white border-transparent'
                            : 'border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50'
                        }`}
                        style={
                          aiSubject === sid ? { backgroundColor: SUBJECTS[sid].color } : undefined
                        }
                      >
                        {SUBJECTS[sid].shortName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Khung xem trước cấu trúc ma trận đề chuẩn 10 / định kì KHTN */}
                <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#111827] dark:text-white">
                      {activeBlueprint.title}
                    </h3>
                    <span
                      className="text-[11px] font-semibold px-2 py-0.5 rounded-md"
                      style={{
                        color: SUBJECTS[aiSubject].color,
                        backgroundColor: `${SUBJECTS[aiSubject].color}18`,
                      }}
                    >
                      {activeBlueprint.badge}
                    </span>
                  </div>
                  <p className="text-xs text-[#4B5563] dark:text-[#94A3B8]">
                    {activeBlueprint.durationNote}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#374151] dark:text-[#CBD5E1]">
                    {activeBlueprint.sections.map((sec, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span
                          className="font-mono font-semibold shrink-0"
                          style={{ color: SUBJECTS[aiSubject].color }}
                        >
                          {idx + 1}.
                        </span>
                        <span className="leading-snug">{sec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="text-sm font-medium text-[#111827] dark:text-white">
                      Số lượng câu hỏi
                    </div>
                    <div className="flex gap-2">
                      {COUNTS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setAiCount(c)}
                          className={`flex-1 min-h-[44px] rounded-xl text-sm font-medium font-mono tabular-nums border transition-colors cursor-pointer ${
                            aiCount === c
                              ? 'border-[#4F46E5] bg-[#4F46E5] text-white'
                              : 'border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {c} câu
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-sm font-medium text-[#111827] dark:text-white">Độ khó</div>
                    <div className="flex gap-2">
                      {(
                        [
                          { id: 'de', label: 'Cơ bản' },
                          { id: 'trung_binh', label: 'Chuẩn đề 10' },
                          { id: 'kho', label: 'Nâng cao' },
                        ] as const
                      ).map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setAiDifficulty(d.id)}
                          className={`flex-1 min-h-[44px] px-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                            aiDifficulty === d.id
                              ? 'border-[#111827] bg-[#111827] text-white dark:bg-white dark:text-[#0B0F19] dark:border-white'
                              : 'border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1]'
                          }`}
                        >
                          {d.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {aiError && (
                  <div className="text-sm text-rose-700 dark:text-rose-400 flex items-center gap-2">
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{aiError}</span>
                  </div>
                )}

                <div className="pt-4 border-t border-[#E5E7EB] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
                    Thời gian dự kiến: {formatTimer(aiCount * 90)} · Tải lô 5 câu + prefetch ngầm
                    {cachedExamBundle ? ' · Đã có cache sẵn sàng.' : '.'}
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    {aiLoading && (
                      <button
                        type="button"
                        onClick={() => abortRef.current?.abort()}
                        className="min-h-[46px] px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#4B5563] dark:text-[#CBD5E1] cursor-pointer"
                      >
                        Hủy
                      </button>
                    )}
                    {cachedExamBundle && !aiLoading && (
                      <button
                        type="button"
                        onClick={() => void startAIExam(true)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#E2E8F0] hover:border-[#4F46E5]/60 cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>Sinh bộ mới</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void startAIExam(false)}
                      disabled={aiLoading}
                      className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {aiLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Đang ra đề...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>{cachedExamBundle ? 'Mở đề đã lưu' : 'Tạo đề thi mới'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </section>
            )}
          </motion.div>

          {/* Lịch sử làm đề gần đây */}
          {examHistory.length > 0 && (
            <section className="space-y-2.5">
              <h2 className="text-base font-semibold text-[#111827] dark:text-white">
                Kết quả gần đây
              </h2>
              <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 divide-y divide-[#E5E7EB] dark:divide-white/10">
                {examHistory.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    className="px-5 py-3.5 flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="font-medium text-[#111827] dark:text-white">
                        {item.mode === 'ai' ? 'Thi thử AI' : 'Luyện nhanh'} ·{' '}
                        {item.subject === 'all' ? 'Cả 4 môn' : SUBJECTS[item.subject].shortName}
                      </div>
                      <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
                        {new Date(item.completedAt).toLocaleDateString('vi-VN')} ·{' '}
                        {formatTimer(item.durationSec)}
                      </div>
                    </div>
                    <div className="font-mono tabular-nums font-semibold text-[#4F46E5] dark:text-[#A5B4FC] shrink-0">
                      {item.score}/{item.total}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* Màn hình làm bài & Chấm điểm */}
      {activeMode && (
        <div className="space-y-4 sm:space-y-5">
          {submitted && (
            <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                  Đã hoàn thành bài làm
                </div>
                <div className="font-mono tabular-nums text-3xl font-bold text-[#111827] dark:text-white">
                  {finalScore} / {totalQuestions} câu đúng
                </div>
                <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] tabular-nums">
                  Thời gian: {formatTimer(elapsedSec)} · Quy đổi thang 10:{' '}
                  {((finalScore / Math.max(1, totalQuestions)) * 10).toFixed(1)} điểm
                </p>
              </div>
              <div className="grid grid-cols-2 sm:flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAnswers({});
                    setSubmitted(false);
                    setElapsedSec(0);
                    if (activeMode === 'ai') setTimeLeft(totalQuestions * 90);
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Làm lại</span>
                </button>
                <button
                  type="button"
                  onClick={exitSession}
                  className="min-h-[44px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold cursor-pointer whitespace-nowrap"
                >
                  Chọn đề khác
                </button>
              </div>
            </section>
          )}

          {/* Ngữ liệu Đọc hiểu ngoài SGK cho môn Ngữ văn */}
          {readingPassage && (
            <section className="rounded-2xl bg-[#FFF1F2]/70 dark:bg-rose-500/10 border border-[#FECDD3] dark:border-rose-500/30 p-5 sm:p-6 space-y-2.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E11D48] dark:text-rose-400">
                <BookOpenText className="w-4 h-4" />
                <span>Phần I — Ngữ liệu đọc hiểu ngoài SGK</span>
              </div>
              <div className="text-sm leading-relaxed text-[#1F2937] dark:text-[#F1F5F9] whitespace-pre-line">
                {readingPassage}
              </div>
            </section>
          )}

          <div className="space-y-4">
            {sessionQuestions.map((q, idx) => {
              const meta = SUBJECTS[q.subject];
              const chosen = answers[q.id];
              const isRight = submitted && chosen === q.answer;

              return (
                <article
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    <span className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono font-semibold text-[#111827] dark:text-white">
                        Câu {idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold" style={{ color: meta.color }}>
                        {meta.shortName}
                      </span>
                      {q.section && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#4B5563] dark:text-[#CBD5E1]">{q.section}</span>
                        </>
                      )}
                      {!q.section && q.topicTag && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{q.topicTag}</span>
                        </>
                      )}
                    </span>
                    {submitted && (
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          isRight
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {isRight ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Đúng</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Sai</span>
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <MathMarkdown content={q.question} className="font-medium" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {OPTION_KEYS.map((key) => {
                      const selected = chosen === key;
                      const correct = q.answer === key;

                      let cls =
                        'border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50';
                      if (submitted) {
                        if (correct) {
                          cls =
                            'border-emerald-600 bg-emerald-50 dark:bg-emerald-500/15 dark:border-emerald-500/60';
                        } else if (selected && !correct) {
                          cls =
                            'border-rose-600 bg-rose-50 dark:bg-rose-500/15 dark:border-rose-500/60';
                        }
                      } else if (selected) {
                        cls =
                          'border-[#4F46E5] bg-[#EEF2FF] dark:bg-[#4F46E5]/20 dark:border-[#818CF8]';
                      }

                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={submitted}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: key }))}
                          className={`flex items-start gap-2.5 min-h-[48px] p-3.5 rounded-xl border text-left transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <span className="font-mono font-semibold text-sm text-[#4F46E5] dark:text-[#A5B4FC] shrink-0">
                            {key}.
                          </span>
                          <div className="flex-1 min-w-0">
                            <MathMarkdown content={q.options[key]} className="text-sm space-y-0" />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#111827] dark:text-white">
                          Đáp án đúng: {q.answer}
                        </span>
                        {!isRight && (
                          <div className="flex flex-wrap items-center gap-2">
                            {streamingExplainId === q.id ? (
                              <button
                                type="button"
                                onClick={() => explainAbortRef.current?.abort()}
                                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" />
                                <span>Dừng tạo</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => void handleStreamExplain(q, chosen)}
                                className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:bg-[#EEF2FF] dark:hover:bg-[#4F46E5]/15 transition-colors cursor-pointer"
                              >
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Giải thích nhanh AI</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                openAISidebar(
                                  `Mình vừa làm sai câu này (chọn ${chosen ?? 'bỏ trống'}, đáp án đúng là ${q.answer}):\n"${q.question}"\nHãy giải thích từng bước thật dễ hiểu và chỉ ra bẫy mình dễ vấp.`
                                )
                              }
                              className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 rounded-lg text-xs font-semibold text-[#4B5563] dark:text-[#CBD5E1] hover:bg-[#F3F4F6] dark:hover:bg-white/10 transition-colors cursor-pointer"
                            >
                              <MessageSquareText className="w-3.5 h-3.5" />
                              <span>Hỏi sâu hơn</span>
                            </button>
                          </div>
                        )}
                      </div>
                      <MathMarkdown
                        content={q.explanation}
                        className="text-sm text-[#4B5563] dark:text-[#CBD5E1]"
                      />
                      {streamedExplanations[q.id] !== undefined && (
                        <div className="rounded-xl bg-[#EEF2FF]/60 dark:bg-[#4F46E5]/10 border border-[#C7D2FE]/80 dark:border-[#6366F1]/30 p-3 space-y-1">
                          <div className="text-[11px] font-semibold text-[#4F46E5] dark:text-[#A5B4FC]">
                            Giải thích trực tiếp từ AI
                          </div>
                          {streamedExplanations[q.id] ? (
                            <MathMarkdown
                              content={streamedExplanations[q.id]}
                              isStreaming={streamingExplainId === q.id}
                              className="text-sm"
                            />
                          ) : (
                            <div className="inline-flex items-center gap-1.5 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4F46E5]" />
                              <span>Đang viết lời giải...</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
            {aiPrefetching && (
              <div className="rounded-xl bg-white dark:bg-[#131A2A] border border-dashed border-[#C7D2FE] dark:border-[#6366F1]/40 px-4 py-3 flex items-center gap-2 text-xs text-[#4B5563] dark:text-[#94A3B8]">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4F46E5]" />
                <span>Đang tải ngầm thêm câu hỏi tiếp theo...</span>
              </div>
            )}
          </div>

          {/* Phần II: Tự luận Nghị luận xã hội & Nghị luận văn học cho đề Ngữ văn */}
          {essayGuide && (
            <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#E11D48] dark:text-rose-400">
                <PenLine className="w-4 h-4" />
                <span>Phần II — Tự luận (Gợi ý dàn ý chuẩn thi vào 10)</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] p-4 space-y-2">
                  <div className="text-xs font-semibold text-[#111827] dark:text-white">
                    Nghị luận xã hội (~200 chữ)
                  </div>
                  <p className="text-sm text-[#374151] dark:text-[#E2E8F0] leading-relaxed">
                    {essayGuide.nlxhPrompt}
                  </p>
                  {essayGuide.nlxhOutline.length > 0 && (
                    <ul className="list-disc pl-4 space-y-1 text-xs text-[#4B5563] dark:text-[#94A3B8]">
                      {essayGuide.nlxhOutline.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  )}
                </div>

                {essayGuide.nlvhPrompt && (
                  <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] p-4 space-y-2">
                    <div className="text-xs font-semibold text-[#111827] dark:text-white">
                      Nghị luận văn học
                    </div>
                    <p className="text-sm text-[#374151] dark:text-[#E2E8F0] leading-relaxed">
                      {essayGuide.nlvhPrompt}
                    </p>
                    {essayGuide.nlvhOutline.length > 0 && (
                      <ul className="list-disc pl-4 space-y-1 text-xs text-[#4B5563] dark:text-[#94A3B8]">
                        {essayGuide.nlvhOutline.map((line, i) => (
                          <li key={i}>{line}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </section>
          )}

          {!submitted && (
            <div className="sticky bottom-20 lg:bottom-4 z-20 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 px-4 sm:px-5 py-3 flex items-center justify-between gap-4 shadow-md">
              <div className="flex-1 min-w-0 space-y-1.5">
                <div className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8] tabular-nums">
                  Đã chọn{' '}
                  <strong className="text-[#111827] dark:text-white">{answeredCount}</strong>/
                  {totalQuestions} câu
                </div>
                <div className="h-1.5 w-full max-w-[200px] rounded-full bg-[#EEF2FF] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full w-full origin-left rounded-full bg-[#4F46E5] transition-transform duration-300 ease-out will-change-transform"
                    style={{ transform: `scaleX(${Math.max(0.01, answeredRatio)})` }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => finishSession(sessionQuestions, answers, elapsedSec)}
                className="min-h-[44px] px-5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Nộp bài
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
