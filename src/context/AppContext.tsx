import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { loadKnowledgeBase } from '../data';
import { BADGE_MAP, computeTreeLevel } from '../data/gamification';
import {
  AIEnrichedTopicContent,
  BadgeId,
  CustomFlashcard,
  DailyTrapState,
  EffortJarItem,
  ExamAttempt,
  GameHighScores,
  KnowledgeBaseStats,
  NormalizedTopic,
  StreakState,
  TreeLevelInfo,
  UserSettings,
  WrongNote,
} from '../types/knowledge';
import {
  buildBackupPayload,
  clearAllProgressStorage,
  computeNextStreak,
  downloadBackupFile,
  getTodayISO,
  loadAICache,
  loadCustomFlashcards,
  loadDailyTrap,
  loadEffortJar,
  loadExamHistory,
  loadGameHighScores,
  loadMasteredFlashcardIds,
  loadMasteredIds,
  loadStreak,
  loadTreePoints,
  loadUnlockedBadges,
  loadUserSettings,
  loadWrongNotes,
  parseAndValidateBackup,
  saveAICache,
  saveCustomFlashcards,
  saveDailyTrap,
  saveEffortJar,
  saveExamHistory,
  saveGameHighScores,
  saveMasteredFlashcardIds,
  saveMasteredIds,
  saveStreak,
  saveTreePoints,
  saveUnlockedBadges,
  saveUserSettings,
  saveWrongNotes,
} from '../utils/storage';

export type ToastTone = 'info' | 'success' | 'error';

export interface ToastMessage {
  id: string;
  message: string;
  tone: ToastTone;
}

export type PomodoroPhase = 'focus' | 'break';

export interface PomodoroState {
  phase: PomodoroPhase;
  secondsLeft: number;
  running: boolean;
  completedSessions: number;
}

const FOCUS_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

interface AppContextValue {
  topics: NormalizedTopic[];
  stats: KnowledgeBaseStats;
  reloadKnowledge: () => void;

  masteredIds: string[];
  isMastered: (topicId: string) => boolean;
  toggleMastered: (topicId: string) => void;

  wrongNotes: WrongNote[];
  addWrongNote: (note: Omit<WrongNote, 'id' | 'createdAt'>) => void;
  removeWrongNote: (id: string) => void;
  clearWrongNotes: () => void;

  examHistory: ExamAttempt[];
  addExamAttempt: (attempt: Omit<ExamAttempt, 'id' | 'completedAt'>) => void;

  streak: StreakState;
  recordStudyActivity: () => void;
  markTopicVisited: (topicId: string) => void;

  aiCache: Record<string, AIEnrichedTopicContent>;
  saveAIEnrichment: (content: AIEnrichedTopicContent) => void;

  /* Thẻ ghi nhớ */
  customFlashcards: CustomFlashcard[];
  addCustomFlashcard: (card: Omit<CustomFlashcard, 'id' | 'createdAt'>) => void;
  addManyCustomFlashcards: (cards: Omit<CustomFlashcard, 'id' | 'createdAt'>[]) => void;
  updateCustomFlashcard: (id: string, patch: Partial<Omit<CustomFlashcard, 'id' | 'createdAt'>>) => void;
  deleteCustomFlashcard: (id: string) => void;
  masteredFlashcardIds: string[];
  isFlashcardMastered: (cardId: string) => boolean;
  toggleFlashcardMastered: (cardId: string, forceMastered?: boolean) => void;

  /* Hũ thủy tinh nỗ lực */
  effortJar: EffortJarItem[];
  addEffortJarItem: (item: Omit<EffortJarItem, 'id' | 'createdAt' | 'status'>) => void;
  convertJarItemToStar: (id: string) => void;
  removeEffortJarItem: (id: string) => void;

  /* Cây tri thức & Huy hiệu */
  treePoints: number;
  treeLevel: TreeLevelInfo;
  addTreePoints: (delta: number) => void;
  unlockedBadges: BadgeId[];
  unlockBadge: (badgeId: BadgeId) => void;

  /* Điểm cao trò chơi & Bẫy đề hôm nay */
  gameHighScores: GameHighScores;
  updateGameHighScore: (game: keyof GameHighScores, score: number) => boolean;
  dailyTrap: DailyTrapState;
  claimDailyTrap: (topicId: string) => boolean;

  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
  toggleTheme: () => void;
  hasApiKey: boolean;

  exportBackup: () => void;
  importBackup: (rawJson: string) => { ok: boolean; error?: string };
  resetProgress: () => void;

  isSearchOpen: boolean;
  setSearchOpen: (open: boolean) => void;

  isAISidebarOpen: boolean;
  setAISidebarOpen: (open: boolean) => void;
  activeLessonContext: NormalizedTopic | null;
  setActiveLessonContext: (topic: NormalizedTopic | null) => void;
  pendingAIPrompt: string;
  clearPendingAIPrompt: () => void;
  openAISidebar: (prompt?: string) => void;

  pomodoro: PomodoroState;
  startPausePomodoro: () => void;
  resetPomodoro: () => void;
  switchPomodoroPhase: (phase: PomodoroPhase) => void;

  toasts: ToastMessage[];
  showToast: (message: string, tone?: ToastTone) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(659.25, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.46);
  } catch {
    // Bỏ qua nếu trình duyệt chưa cho phép phát âm thanh
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [kb, setKb] = useState(() => loadKnowledgeBase());
  const [settings, setSettings] = useState<UserSettings>(() => loadUserSettings());
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMasteredIds());
  const [wrongNotes, setWrongNotes] = useState<WrongNote[]>(() => loadWrongNotes());
  const [examHistory, setExamHistory] = useState<ExamAttempt[]>(() => loadExamHistory());
  const [streak, setStreak] = useState<StreakState>(() => loadStreak());
  const [aiCache, setAiCache] = useState<Record<string, AIEnrichedTopicContent>>(() =>
    loadAICache()
  );

  const [customFlashcards, setCustomFlashcards] = useState<CustomFlashcard[]>(() =>
    loadCustomFlashcards()
  );
  const [masteredFlashcardIds, setMasteredFlashcardIds] = useState<string[]>(() =>
    loadMasteredFlashcardIds()
  );
  const [effortJar, setEffortJar] = useState<EffortJarItem[]>(() => loadEffortJar());
  const [treePoints, setTreePoints] = useState<number>(() => loadTreePoints());
  const [unlockedBadges, setUnlockedBadges] = useState<BadgeId[]>(() => loadUnlockedBadges());
  const [gameHighScores, setGameHighScores] = useState<GameHighScores>(() => loadGameHighScores());
  const [dailyTrap, setDailyTrap] = useState<DailyTrapState>(() => loadDailyTrap());

  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isAISidebarOpen, setAISidebarOpen] = useState(false);
  const [activeLessonContext, setActiveLessonContext] = useState<NormalizedTopic | null>(null);
  const [pendingAIPrompt, setPendingAIPrompt] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [pomodoro, setPomodoro] = useState<PomodoroState>({
    phase: 'focus',
    secondsLeft: FOCUS_SECONDS,
    running: false,
    completedSessions: 0,
  });

  const toastTimersRef = useRef<Map<string, number>>(new Map());

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    const timer = toastTimersRef.current.get(id);
    if (timer) {
      window.clearTimeout(timer);
      toastTimersRef.current.delete(id);
    }
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      const timer = window.setTimeout(() => {
        dismissToast(id);
      }, 3400);
      toastTimersRef.current.set(id, timer);
    },
    [dismissToast]
  );

  const unlockBadge = useCallback(
    (badgeId: BadgeId) => {
      setUnlockedBadges((prev) => {
        if (prev.includes(badgeId)) return prev;
        const next = [...prev, badgeId];
        saveUnlockedBadges(next);
        const meta = BADGE_MAP[badgeId];
        if (meta) {
          showToast(`Mở khóa huy hiệu mới: ${meta.name}!`, 'success');
        }
        return next;
      });
    },
    [showToast]
  );

  const addTreePoints = useCallback((delta: number) => {
    if (!Number.isFinite(delta) || delta === 0) return;
    setTreePoints((prev) => {
      const next = Math.max(0, Math.floor(prev + delta));
      saveTreePoints(next);
      return next;
    });
  }, []);

  const treeLevel = useMemo(() => computeTreeLevel(treePoints), [treePoints]);

  // Đồng bộ class dark trên thẻ html
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
    saveUserSettings(settings);
  }, [settings]);

  // Phím tắt toàn cục Ctrl + K / Cmd + K
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
        setAISidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Bộ đếm Pomodoro
  useEffect(() => {
    if (!pomodoro.running) return;
    const interval = window.setInterval(() => {
      setPomodoro((prev) => {
        if (!prev.running) return prev;
        if (prev.secondsLeft > 1) {
          return { ...prev, secondsLeft: prev.secondsLeft - 1 };
        }
        playGentleChime();
        if (prev.phase === 'focus') {
          addTreePoints(25);
          showToast('Hết 25 phút tập trung (+25 điểm Cây tri thức). Nghỉ 5 phút nhé!', 'success');
          return {
            phase: 'break',
            secondsLeft: BREAK_SECONDS,
            running: false,
            completedSessions: prev.completedSessions + 1,
          };
        }
        showToast('Hết giờ nghỉ. Sẵn sàng phiên học mới!', 'info');
        return {
          ...prev,
          phase: 'focus',
          secondsLeft: FOCUS_SECONDS,
          running: false,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [pomodoro.running, addTreePoints, showToast]);

  const reloadKnowledge = useCallback(() => {
    const next = loadKnowledgeBase();
    setKb(next);
    showToast(`Đã làm mới ${next.stats.total} chuyên đề.`, 'success');
  }, [showToast]);

  const recordStudyActivity = useCallback(() => {
    const hour = new Date().getHours();
    if (hour >= 21 || hour < 5) {
      unlockBadge('cu_dem_cham_chi');
    }
    setStreak((prev) => {
      const next = computeNextStreak(prev);
      if (next !== prev) {
        saveStreak(next);
      }
      if (next.current >= 7) {
        unlockBadge('chien_than_7_ngay');
      }
      return next;
    });
  }, [unlockBadge]);

  const markTopicVisited = useCallback((topicId: string) => {
    if (!topicId) return;
    setSettings((prev) =>
      prev.lastStudiedTopicId === topicId ? prev : { ...prev, lastStudiedTopicId: topicId }
    );
  }, []);

  const clearPendingAIPrompt = useCallback(() => {
    setPendingAIPrompt('');
  }, []);

  const openAISidebar = useCallback((prompt?: string) => {
    if (prompt && prompt.trim()) {
      setPendingAIPrompt(prompt.trim());
    }
    setAISidebarOpen(true);
  }, []);

  const isMastered = useCallback(
    (topicId: string) => masteredIds.includes(topicId),
    [masteredIds]
  );

  const toggleMastered = useCallback(
    (topicId: string) => {
      setMasteredIds((prev) => {
        const exists = prev.includes(topicId);
        const next = exists ? prev.filter((id) => id !== topicId) : [...prev, topicId];
        saveMasteredIds(next);
        if (!exists) {
          recordStudyActivity();
          addTreePoints(10);
          showToast('Đã đánh dấu thuộc bài (+10 điểm).', 'success');
        } else {
          showToast('Đã bỏ đánh dấu thuộc bài.', 'info');
        }
        return next;
      });
    },
    [recordStudyActivity, addTreePoints, showToast]
  );

  const addEffortJarItem = useCallback(
    (item: Omit<EffortJarItem, 'id' | 'createdAt' | 'status'>) => {
      setEffortJar((prev) => {
        const duplicate = prev.some(
          (existing) =>
            existing.question.trim().toLowerCase() === item.question.trim().toLowerCase() &&
            existing.subject === item.subject
        );
        if (duplicate) return prev;
        const entry: EffortJarItem = {
          ...item,
          id: `jar_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          status: 'stone',
          createdAt: new Date().toISOString(),
        };
        const next = [entry, ...prev].slice(0, 200);
        saveEffortJar(next);
        return next;
      });
    },
    []
  );

  const convertJarItemToStar = useCallback(
    (id: string) => {
      setEffortJar((prev) => {
        let converted = false;
        const next = prev.map((item) => {
          if (item.id === id && item.status === 'stone') {
            converted = true;
            return {
              ...item,
              status: 'star' as const,
              transformedAt: new Date().toISOString(),
            };
          }
          return item;
        });
        if (converted) {
          saveEffortJar(next);
          addTreePoints(15);
          recordStudyActivity();
          const starCount = next.filter((i) => i.status === 'star').length;
          if (starCount >= 5) {
            unlockBadge('nguoi_go_loi');
          }
        }
        return next;
      });
    },
    [addTreePoints, recordStudyActivity, unlockBadge]
  );

  const removeEffortJarItem = useCallback((id: string) => {
    setEffortJar((prev) => {
      const next = prev.filter((item) => item.id !== id);
      saveEffortJar(next);
      return next;
    });
  }, []);

  const addWrongNote = useCallback(
    (note: Omit<WrongNote, 'id' | 'createdAt'>) => {
      setWrongNotes((prev) => {
        const duplicate = prev.some(
          (item) =>
            item.question.trim().toLowerCase() === note.question.trim().toLowerCase() &&
            item.subject === note.subject
        );
        if (duplicate) return prev;
        const entry: WrongNote = {
          ...note,
          id: `wn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          createdAt: new Date().toISOString(),
        };
        const next = [entry, ...prev];
        saveWrongNotes(next);
        return next;
      });
      // Đồng thời thả vào Hũ thủy tinh nỗ lực dưới dạng viên đá xám
      addEffortJarItem({
        subject: note.subject,
        grade: note.grade,
        topicId: note.topicId,
        question: note.question,
        options: note.options,
        correctAnswer: note.correctAnswer,
        explanation: note.explanation,
      });
    },
    [addEffortJarItem]
  );

  const removeWrongNote = useCallback(
    (id: string) => {
      setWrongNotes((prev) => {
        const next = prev.filter((n) => n.id !== id);
        saveWrongNotes(next);
        return next;
      });
      showToast('Đã xóa câu hỏi khỏi sổ tay lỗi sai.', 'info');
    },
    [showToast]
  );

  const clearWrongNotes = useCallback(() => {
    setWrongNotes([]);
    saveWrongNotes([]);
    showToast('Đã dọn sạch sổ tay lỗi sai.', 'info');
  }, [showToast]);

  const addExamAttempt = useCallback(
    (attempt: Omit<ExamAttempt, 'id' | 'completedAt'>) => {
      const entry: ExamAttempt = {
        ...attempt,
        id: `exam_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        completedAt: new Date().toISOString(),
      };
      setExamHistory((prev) => {
        const next = [entry, ...prev].slice(0, 100);
        saveExamHistory(next);
        return next;
      });
      addTreePoints(Math.max(10, attempt.score * 4));
      recordStudyActivity();
    },
    [addTreePoints, recordStudyActivity]
  );

  const saveAIEnrichment = useCallback(
    (content: AIEnrichedTopicContent) => {
      setAiCache((prev) => {
        const next = { ...prev, [content.topicId]: content };
        saveAICache(next);
        return next;
      });
      recordStudyActivity();
    },
    [recordStudyActivity]
  );

  /* ===== Thẻ ghi nhớ ===== */
  const addCustomFlashcard = useCallback(
    (card: Omit<CustomFlashcard, 'id' | 'createdAt'>) => {
      const entry: CustomFlashcard = {
        ...card,
        id: `fc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
      };
      setCustomFlashcards((prev) => {
        const next = [entry, ...prev];
        saveCustomFlashcards(next);
        return next;
      });
      addTreePoints(5);
      recordStudyActivity();
      showToast('Đã thêm thẻ ghi nhớ mới.', 'success');
    },
    [addTreePoints, recordStudyActivity, showToast]
  );

  const addManyCustomFlashcards = useCallback(
    (cards: Omit<CustomFlashcard, 'id' | 'createdAt'>[]) => {
      if (cards.length === 0) return;
      const nowIso = new Date().toISOString();
      const created: CustomFlashcard[] = cards.map((card, idx) => ({
        ...card,
        id: `fc_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
        createdAt: nowIso,
      }));
      setCustomFlashcards((prev) => {
        const next = [...created, ...prev].slice(0, 500);
        saveCustomFlashcards(next);
        return next;
      });
      addTreePoints(10);
      recordStudyActivity();
      showToast(`Đã lưu ${created.length} thẻ mới do AI tạo.`, 'success');
    },
    [addTreePoints, recordStudyActivity, showToast]
  );

  const updateCustomFlashcard = useCallback(
    (id: string, patch: Partial<Omit<CustomFlashcard, 'id' | 'createdAt'>>) => {
      setCustomFlashcards((prev) => {
        const next = prev.map((c) => (c.id === id ? { ...c, ...patch } : c));
        saveCustomFlashcards(next);
        return next;
      });
      showToast('Đã cập nhật thẻ ghi nhớ.', 'success');
    },
    [showToast]
  );

  const deleteCustomFlashcard = useCallback(
    (id: string) => {
      setCustomFlashcards((prev) => {
        const next = prev.filter((c) => c.id !== id);
        saveCustomFlashcards(next);
        return next;
      });
      setMasteredFlashcardIds((prev) => {
        if (!prev.includes(id)) return prev;
        const next = prev.filter((fid) => fid !== id);
        saveMasteredFlashcardIds(next);
        return next;
      });
      showToast('Đã xóa thẻ ghi nhớ.', 'info');
    },
    [showToast]
  );

  const isFlashcardMastered = useCallback(
    (cardId: string) => masteredFlashcardIds.includes(cardId),
    [masteredFlashcardIds]
  );

  const toggleFlashcardMastered = useCallback(
    (cardId: string, forceMastered?: boolean) => {
      setMasteredFlashcardIds((prev) => {
        const already = prev.includes(cardId);
        const shouldBeMastered = typeof forceMastered === 'boolean' ? forceMastered : !already;
        if (shouldBeMastered === already) return prev;
        const next = shouldBeMastered
          ? [...prev, cardId]
          : prev.filter((id) => id !== cardId);
        saveMasteredFlashcardIds(next);
        if (shouldBeMastered) {
          addTreePoints(3);
          recordStudyActivity();
          if (next.length >= 20) {
            unlockBadge('bac_thay_the_ghi_nho');
          }
        }
        return next;
      });
    },
    [addTreePoints, recordStudyActivity, unlockBadge]
  );

  /* ===== Điểm cao trò chơi & Bẫy đề hôm nay ===== */
  const updateGameHighScore = useCallback(
    (game: keyof GameHighScores, score: number): boolean => {
      let isNewRecord = false;
      setGameHighScores((prev) => {
        if (game === 'wordleWins') {
          const next = { ...prev, wordleWins: prev.wordleWins + score };
          saveGameHighScores(next);
          isNewRecord = true;
          return next;
        }
        if (score > prev[game]) {
          isNewRecord = true;
          const next = { ...prev, [game]: score };
          saveGameHighScores(next);
          if (game === 'trapHunterBest' && score >= 5) {
            unlockBadge('tho_san_bay_de');
          }
          return next;
        }
        return prev;
      });
      return isNewRecord;
    },
    [unlockBadge]
  );

  const claimDailyTrap = useCallback(
    (topicId: string): boolean => {
      const today = getTodayISO();
      let justClaimed = false;
      setDailyTrap((prev) => {
        if (prev.date === today && prev.claimed) return prev;
        justClaimed = true;
        const next: DailyTrapState = { date: today, topicId, claimed: true };
        saveDailyTrap(next);
        return next;
      });
      if (justClaimed) {
        addTreePoints(15);
        recordStudyActivity();
        unlockBadge('tho_san_bay_de');
        showToast('Đã né thành công Bẫy đề hôm nay (+15 điểm Cây tri thức)!', 'success');
      }
      return justClaimed;
    },
    [addTreePoints, recordStudyActivity, unlockBadge, showToast]
  );

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const exportBackup = useCallback(() => {
    const payload = buildBackupPayload({
      masteredIds,
      wrongNotes,
      examHistory,
      streak,
      aiCache,
      customFlashcards,
      masteredFlashcardIds,
      effortJar,
      treePoints,
      unlockedBadges,
      gameHighScores,
      dailyTrap,
      settings,
    });
    downloadBackupFile(payload);
    showToast('Đã tải tệp sao lưu đầy đủ (không kèm khóa AI).', 'success');
  }, [
    masteredIds,
    wrongNotes,
    examHistory,
    streak,
    aiCache,
    customFlashcards,
    masteredFlashcardIds,
    effortJar,
    treePoints,
    unlockedBadges,
    gameHighScores,
    dailyTrap,
    settings,
    showToast,
  ]);

  const importBackup = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      const result = parseAndValidateBackup(rawJson);
      if (!result.ok) {
        const errMsg = result.error;
        showToast(errMsg, 'error');
        return { ok: false, error: errMsg };
      }
      const data = result.data;
      setMasteredIds(data.masteredIds);
      saveMasteredIds(data.masteredIds);
      setWrongNotes(data.wrongNotes);
      saveWrongNotes(data.wrongNotes);
      setExamHistory(data.examHistory);
      saveExamHistory(data.examHistory);
      setStreak(data.streak);
      saveStreak(data.streak);
      setAiCache(data.aiCache);
      saveAICache(data.aiCache);
      setCustomFlashcards(data.customFlashcards);
      saveCustomFlashcards(data.customFlashcards);
      setMasteredFlashcardIds(data.masteredFlashcardIds);
      saveMasteredFlashcardIds(data.masteredFlashcardIds);
      setEffortJar(data.effortJar);
      saveEffortJar(data.effortJar);
      setTreePoints(data.treePoints);
      saveTreePoints(data.treePoints);
      setUnlockedBadges(data.unlockedBadges);
      saveUnlockedBadges(data.unlockedBadges);
      setGameHighScores(data.gameHighScores);
      saveGameHighScores(data.gameHighScores);
      setDailyTrap(data.dailyTrap);
      saveDailyTrap(data.dailyTrap);
      setSettings((prev) => ({
        ...prev,
        theme: data.settings.theme,
        studentName: data.settings.studentName,
        examGoalSchool: data.settings.examGoalSchool,
        examDate: data.settings.examDate ?? prev.examDate,
        lastStudiedTopicId: data.settings.lastStudiedTopicId ?? prev.lastStudiedTopicId,
      }));
      showToast('Đã khôi phục toàn bộ tiến độ học tập thành công.', 'success');
      return { ok: true };
    },
    [showToast]
  );

  const resetProgress = useCallback(() => {
    clearAllProgressStorage();
    setMasteredIds([]);
    setWrongNotes([]);
    setExamHistory([]);
    setStreak({ current: 0, best: 0, lastStudyDate: '' });
    setAiCache({});
    setCustomFlashcards([]);
    setMasteredFlashcardIds([]);
    setEffortJar([]);
    setTreePoints(0);
    setUnlockedBadges([]);
    setGameHighScores({ speed60s: 0, trapHunterBest: 0, wordleWins: 0 });
    setDailyTrap({ date: '', topicId: '', claimed: false });
    showToast('Đã đặt lại tiến độ học tập.', 'info');
  }, [showToast]);

  const startPausePomodoro = useCallback(() => {
    setPomodoro((prev) => ({ ...prev, running: !prev.running }));
  }, []);

  const resetPomodoro = useCallback(() => {
    setPomodoro((prev) => ({
      ...prev,
      running: false,
      secondsLeft: prev.phase === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS,
    }));
  }, []);

  const switchPomodoroPhase = useCallback((phase: PomodoroPhase) => {
    setPomodoro((prev) => ({
      ...prev,
      phase,
      running: false,
      secondsLeft: phase === 'focus' ? FOCUS_SECONDS : BREAK_SECONDS,
    }));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      topics: kb.topics,
      stats: kb.stats,
      reloadKnowledge,
      masteredIds,
      isMastered,
      toggleMastered,
      wrongNotes,
      addWrongNote,
      removeWrongNote,
      clearWrongNotes,
      examHistory,
      addExamAttempt,
      streak,
      recordStudyActivity,
      markTopicVisited,
      aiCache,
      saveAIEnrichment,
      customFlashcards,
      addCustomFlashcard,
      addManyCustomFlashcards,
      updateCustomFlashcard,
      deleteCustomFlashcard,
      masteredFlashcardIds,
      isFlashcardMastered,
      toggleFlashcardMastered,
      effortJar,
      addEffortJarItem,
      convertJarItemToStar,
      removeEffortJarItem,
      treePoints,
      treeLevel,
      addTreePoints,
      unlockedBadges,
      unlockBadge,
      gameHighScores,
      updateGameHighScore,
      dailyTrap,
      claimDailyTrap,
      settings,
      updateSettings,
      toggleTheme,
      hasApiKey: settings.geminiApiKey.trim().length > 0,
      exportBackup,
      importBackup,
      resetProgress,
      isSearchOpen,
      setSearchOpen,
      isAISidebarOpen,
      setAISidebarOpen,
      activeLessonContext,
      setActiveLessonContext,
      pendingAIPrompt,
      clearPendingAIPrompt,
      openAISidebar,
      pomodoro,
      startPausePomodoro,
      resetPomodoro,
      switchPomodoroPhase,
      toasts,
      showToast,
      dismissToast,
    }),
    [
      kb,
      reloadKnowledge,
      masteredIds,
      isMastered,
      toggleMastered,
      wrongNotes,
      addWrongNote,
      removeWrongNote,
      clearWrongNotes,
      examHistory,
      addExamAttempt,
      streak,
      recordStudyActivity,
      markTopicVisited,
      aiCache,
      saveAIEnrichment,
      customFlashcards,
      addCustomFlashcard,
      addManyCustomFlashcards,
      updateCustomFlashcard,
      deleteCustomFlashcard,
      masteredFlashcardIds,
      isFlashcardMastered,
      toggleFlashcardMastered,
      effortJar,
      addEffortJarItem,
      convertJarItemToStar,
      removeEffortJarItem,
      treePoints,
      treeLevel,
      addTreePoints,
      unlockedBadges,
      unlockBadge,
      gameHighScores,
      updateGameHighScore,
      dailyTrap,
      claimDailyTrap,
      settings,
      updateSettings,
      toggleTheme,
      exportBackup,
      importBackup,
      resetProgress,
      isSearchOpen,
      isAISidebarOpen,
      activeLessonContext,
      pendingAIPrompt,
      clearPendingAIPrompt,
      openAISidebar,
      pomodoro,
      startPausePomodoro,
      resetPomodoro,
      switchPomodoroPhase,
      toasts,
      showToast,
      dismissToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp phải được sử dụng bên trong AppProvider');
  }
  return ctx;
}
