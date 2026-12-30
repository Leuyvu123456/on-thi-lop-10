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
import {
  BADGE_MAP,
  COSMETIC_ITEMS,
  DerivedGamificationStats,
  SECRET_TRAP_QUOTES,
  STREAK_SHIELD_COST_POINTS,
  buildDefaultExtras,
  computeTreeLevel,
  deriveStats,
  getISOWeekKey,
} from '../data/gamification';
import {
  AIEnrichedTopicContent,
  BadgeId,
  ChestRewardRecord,
  CosmeticCategory,
  CustomFlashcard,
  DailyMissionKey,
  DailyTrapState,
  EffortJarItem,
  ExamAttempt,
  GameHighScores,
  GamificationExtras,
  KnowledgeBaseStats,
  NormalizedTopic,
  StreakState,
  SubjectId,
  TrapLogEntry,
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
  getYesterdayISO,
  loadAICache,
  loadCustomFlashcards,
  loadDailyTrap,
  loadEffortJar,
  loadExamHistory,
  loadGameHighScores,
  loadGamificationExtras,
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
  saveGamificationExtras,
  saveMasteredFlashcardIds,
  saveMasteredIds,
  saveStreak,
  saveTreePoints,
  saveUnlockedBadges,
  saveUserSettings,
  saveWrongNotes,
} from '../utils/storage';
import { idbAddTrapLog, idbClearTrapLogs, idbLoadTrapLogs } from '../utils/idb';
import { playSfx, setSfxEnabled } from '../utils/sfx';
import { AchievementCardPayload } from '../utils/cardExporter';
import { isProxyConfigured } from '../utils/gemini';
import { AchievementShareModal } from '../components/AchievementShareModal';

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

function getDaysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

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

  /* Cây tri thức, Huy hiệu, Lộ trình & Cosmetics */
  treePoints: number;
  treeLevel: TreeLevelInfo;
  addTreePoints: (delta: number) => void;
  unlockedBadges: BadgeId[];
  unlockBadge: (badgeId: BadgeId) => void;
  extras: GamificationExtras;
  derived: DerivedGamificationStats;
  openChest: (chestId: string) => ChestRewardRecord | null;
  buyStreakShield: () => boolean;
  equipCosmetic: (category: CosmeticCategory, itemId: string) => void;
  completeDailyMission: (key: DailyMissionKey) => void;
  recordBossResult: (score: number) => { cleared: boolean; firstClear: boolean };
  trapLogs: TrapLogEntry[];
  addTrapLog: (entry: Omit<TrapLogEntry, 'id' | 'createdAt'>) => void;
  clearTrapLogs: () => void;
  flushStateNow: () => void;

  /* Điểm cao trò chơi & Bẫy đề hôm nay */
  gameHighScores: GameHighScores;
  updateGameHighScore: (game: keyof GameHighScores, score: number) => boolean;
  recordSpeedRunOutcome: (params: {
    score: number;
    maxCombo: number;
    isBreakthrough45: boolean;
    hadWrong: boolean;
  }) => { isRecord: boolean };
  recordWordleWin: (subject: SubjectId) => void;
  recordMatchWin: (seconds: number) => void;
  dailyTrap: DailyTrapState;
  claimDailyTrap: (topicId: string) => boolean;

  /* Xuất thẻ thành tích PNG */
  openShareCard: (payload: AchievementCardPayload) => void;

  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
  toggleTheme: () => void;
  toggleSfx: () => void;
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

export function AppProvider({ children }: { children: ReactNode }) {
  const [kb, setKb] = useState(() => loadKnowledgeBase());
  const [settings, setSettings] = useState<UserSettings>(() => loadUserSettings());
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMasteredIds());
  const [wrongNotes, setWrongNotes] = useState<WrongNote[]>(() => loadWrongNotes());
  const [examHistory, setExamHistory] = useState<ExamAttempt[]>(() => loadExamHistory());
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

  // Đọc & xử lý Khiên giữ chuỗi tự động khi vừa mở app
  const initialStreakBundle = useMemo(() => {
    const rawStreak = loadStreak();
    const rawExtras = loadGamificationExtras();
    const today = getTodayISO();
    const yesterday = getYesterdayISO();
    const twoDaysAgo = getDaysAgoISO(2);

    if (
      rawStreak.current > 0 &&
      rawStreak.lastStudyDate &&
      rawStreak.lastStudyDate !== today &&
      rawStreak.lastStudyDate !== yesterday
    ) {
      // Lỡ nghỉ đúng 1 ngày & có khiên giữ chuỗi -> tự động bảo vệ chuỗi
      if (rawStreak.lastStudyDate === twoDaysAgo && rawExtras.streakShield.count > 0) {
        const nextStreak: StreakState = { ...rawStreak, lastStudyDate: yesterday };
        const nextExtras: GamificationExtras = {
          ...rawExtras,
          streakShield: {
            ...rawExtras.streakShield,
            count: rawExtras.streakShield.count - 1,
            lastProtectedDate: today,
          },
        };
        saveStreak(nextStreak);
        saveGamificationExtras(nextExtras);
        return { streak: nextStreak, extras: nextExtras, shieldUsed: true };
      }
      // Quá 1 ngày hoặc hết khiên -> đặt lại chuỗi hiện tại
      const resetStreak: StreakState = { ...rawStreak, current: 0 };
      saveStreak(resetStreak);
      return { streak: resetStreak, extras: rawExtras, shieldUsed: false };
    }

    return { streak: rawStreak, extras: rawExtras, shieldUsed: false };
  }, []);

  const [streak, setStreak] = useState<StreakState>(initialStreakBundle.streak);
  const [extras, setExtras] = useState<GamificationExtras>(initialStreakBundle.extras);
  const [trapLogs, setTrapLogs] = useState<TrapLogEntry[]>([]);

  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isAISidebarOpen, setAISidebarOpen] = useState(false);
  const [activeLessonContext, setActiveLessonContext] = useState<NormalizedTopic | null>(null);
  const [pendingAIPrompt, setPendingAIPrompt] = useState('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [sharePayload, setSharePayload] = useState<AchievementCardPayload | null>(null);

  const [pomodoro, setPomodoro] = useState<PomodoroState>({
    phase: 'focus',
    secondsLeft: FOCUS_SECONDS,
    running: false,
    completedSessions: 0,
  });

  const toastTimersRef = useRef<Map<string, number>>(new Map());
  const prevLevelRef = useRef<number>(computeTreeLevel(loadTreePoints()).level);
  const shieldToastShownRef = useRef(false);

  // Ref giữ trạng thái mới nhất để batch flush khi ẩn tab / rời trang
  const latestFlushRef = useRef({
    treePoints,
    unlockedBadges,
    gameHighScores,
    extras,
    streak,
    effortJar,
    masteredFlashcardIds,
  });
  latestFlushRef.current = {
    treePoints,
    unlockedBadges,
    gameHighScores,
    extras,
    streak,
    effortJar,
    masteredFlashcardIds,
  };

  const dirtyRef = useRef(false);

  const flushStateNow = useCallback(() => {
    if (!dirtyRef.current) return;
    dirtyRef.current = false;
    const snap = latestFlushRef.current;
    saveTreePoints(snap.treePoints);
    saveUnlockedBadges(snap.unlockedBadges);
    saveGameHighScores(snap.gameHighScores);
    saveGamificationExtras(snap.extras);
    saveStreak(snap.streak);
    saveEffortJar(snap.effortJar);
    saveMasteredFlashcardIds(snap.masteredFlashcardIds);
  }, []);

  // Batch flush tự động khi chuyển tab nền / đóng trang
  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') flushStateNow();
    };
    const onPageHide = () => flushStateNow();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      flushStateNow();
    };
  }, [flushStateNow]);

  // Nạp Nhật ký pha bẫy từ IndexedDB (giữ localStorage gọn)
  useEffect(() => {
    let active = true;
    void idbLoadTrapLogs().then((rows) => {
      if (active) setTrapLogs(rows);
    });
    return () => {
      active = false;
    };
  }, []);

  // Đồng bộ SFX với cài đặt
  useEffect(() => {
    setSfxEnabled(settings.sfxEnabled !== false);
  }, [settings.sfxEnabled]);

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

  useEffect(() => {
    if (initialStreakBundle.shieldUsed && !shieldToastShownRef.current) {
      shieldToastShownRef.current = true;
      showToast('Khiên giữ chuỗi đã tự bảo vệ chuỗi học hôm qua của bạn!', 'success');
      playSfx('shield');
    }
  }, [initialStreakBundle.shieldUsed, showToast]);

  const openShareCard = useCallback((payload: AchievementCardPayload) => {
    setSharePayload(payload);
  }, []);

  const unlockBadge = useCallback(
    (badgeId: BadgeId) => {
      setUnlockedBadges((prev) => {
        if (prev.includes(badgeId)) return prev;
        const next = [...prev, badgeId];
        dirtyRef.current = true;
        saveUnlockedBadges(next);
        const meta = BADGE_MAP[badgeId];
        if (meta) {
          playSfx('ding');
          showToast(
            meta.hidden
              ? `Khám phá huy hiệu ẩn: ${meta.name}!`
              : `Mở khóa huy hiệu: ${meta.name}!`,
            'success'
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const treeLevel = useMemo(() => computeTreeLevel(treePoints), [treePoints]);

  // Tự mở khóa các vật phẩm theo chặng Cây tri thức
  useEffect(() => {
    const stageUnlockedIds = COSMETIC_ITEMS.filter(
      (item) => item.unlockStage && treeLevel.level >= item.unlockStage
    ).map((item) => item.id);

    if (stageUnlockedIds.length > 0) {
      setExtras((prev) => {
        const missing = stageUnlockedIds.filter((id) => !prev.cosmetics.unlockedIds.includes(id));
        if (missing.length === 0) return prev;
        const next: GamificationExtras = {
          ...prev,
          cosmetics: {
            ...prev.cosmetics,
            unlockedIds: [...prev.cosmetics.unlockedIds, ...missing],
          },
        };
        dirtyRef.current = true;
        saveGamificationExtras(next);
        return next;
      });
    }

    if (treeLevel.level > prevLevelRef.current) {
      prevLevelRef.current = treeLevel.level;
      playSfx('levelup');
      showToast(`Chúc mừng! Cây tri thức lên Cấp ${treeLevel.level} — ${treeLevel.name}!`, 'success');
    } else {
      prevLevelRef.current = treeLevel.level;
    }
  }, [treeLevel.level, treeLevel.name, showToast]);

  const derived = useMemo(
    () =>
      deriveStats({
        treePoints,
        streak,
        masteredFlashcardIds,
        effortJar,
        gameHighScores,
        unlockedBadges,
        extras,
      }),
    [treePoints, streak, masteredFlashcardIds, effortJar, gameHighScores, unlockedBadges, extras]
  );

  const addTreePoints = useCallback((delta: number) => {
    if (!Number.isFinite(delta) || delta === 0) return;
    setTreePoints((prev) => {
      const next = Math.max(0, Math.floor(prev + delta));
      dirtyRef.current = true;
      saveTreePoints(next);
      return next;
    });
  }, []);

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
        playSfx('ding');
        if (prev.phase === 'focus') {
          addTreePoints(25);
          showToast('Hết 25 phút tập trung (+25 điểm). Nghỉ 5 phút nhé!', 'success');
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
    if (hour === 0) {
      unlockBadge('hidden_midnight');
    }
    if (hour >= 21 || hour < 5) {
      unlockBadge('cu_dem_cham_chi');
    }
    if (hour >= 5 && hour < 7) {
      unlockBadge('cu_sang_som');
    }
    setStreak((prev) => {
      const next = computeNextStreak(prev);
      if (next !== prev) {
        dirtyRef.current = true;
        saveStreak(next);
      }
      if (next.current >= 7) {
        unlockBadge('chien_than_7_ngay');
      }
      return next;
    });
  }, [unlockBadge]);

  const completeDailyMission = useCallback(
    (key: DailyMissionKey) => {
      const today = getTodayISO();
      let awardedDaily = false;

      setExtras((prev) => {
        const sameDay = prev.dailyMix.date === today;
        const currentKeys = sameDay ? prev.dailyMix.completedKeys : [];
        if (currentKeys.includes(key)) return prev;

        const nextKeys = [...currentKeys, key];
        const allDone = nextKeys.length >= 3;
        const alreadyClaimed = sameDay && prev.dailyMix.claimed;

        let nextTotalDays = prev.dailyMix.totalCompletedDays;
        let nextLastDate = prev.dailyMix.lastCompletedDate;
        let nextClaimed = alreadyClaimed;

        if (allDone && !alreadyClaimed) {
          awardedDaily = true;
          nextClaimed = true;
          if (nextLastDate !== today) {
            nextTotalDays += 1;
            nextLastDate = today;
          }
        }

        const next: GamificationExtras = {
          ...prev,
          dailyMix: {
            date: today,
            completedKeys: nextKeys,
            claimed: nextClaimed,
            totalCompletedDays: nextTotalDays,
            lastCompletedDate: nextLastDate,
          },
        };
        dirtyRef.current = true;
        saveGamificationExtras(next);

        if (nextTotalDays >= 3) {
          window.setTimeout(() => unlockBadge('daily_mix_3_ngay'), 0);
        }
        return next;
      });

      if (awardedDaily) {
        addTreePoints(20);
        recordStudyActivity();
        playSfx('chest');
        showToast('Hoàn thành Daily Mix hôm nay (+20 điểm)!', 'success');
      }
    },
    [addTreePoints, recordStudyActivity, showToast, unlockBadge]
  );

  const openChest = useCallback(
    (chestId: string): ChestRewardRecord | null => {
      let record: ChestRewardRecord | null = null;
      const alreadyOpened = extras.openedChests.some((c) => c.chestId === chestId);
      if (alreadyOpened) return null;

      // Xoay phần thưởng ngẫu nhiên cân bằng
      const lockedChestCosmetics = COSMETIC_ITEMS.filter(
        (c) =>
          (c.unlockSource === 'chest' || c.category === 'sticker' || c.category === 'cardTheme') &&
          !extras.cosmetics.unlockedIds.includes(c.id)
      );
      const canGiveShield = extras.streakShield.count < extras.streakShield.maxCount;
      const unusedTraps = SECRET_TRAP_QUOTES.filter((q) => !extras.secretTraps.includes(q));

      const pool: Array<'points' | 'shield' | 'cosmetic' | 'trap'> = ['points'];
      if (canGiveShield) pool.push('shield');
      if (lockedChestCosmetics.length > 0) pool.push('cosmetic');
      if (unusedTraps.length > 0) pool.push('trap');

      const chosenType = pool[Math.floor(Math.random() * pool.length)];
      let rewardLabel = '+15 điểm Cây tri thức';
      let grantedCosmeticId: string | null = null;
      let grantedTrap: string | null = null;

      if (chosenType === 'shield') {
        rewardLabel = '+1 Khiên giữ chuỗi';
      } else if (chosenType === 'cosmetic' && lockedChestCosmetics.length > 0) {
        const picked =
          lockedChestCosmetics[Math.floor(Math.random() * lockedChestCosmetics.length)];
        grantedCosmeticId = picked.id;
        rewardLabel = `Mở vật phẩm: ${picked.name}`;
      } else if (chosenType === 'trap' && unusedTraps.length > 0) {
        grantedTrap = unusedTraps[Math.floor(Math.random() * unusedTraps.length)];
        rewardLabel = '1 câu bẫy siêu dị mới';
      }

      record = {
        chestId,
        openedAt: new Date().toISOString(),
        rewardType: chosenType,
        rewardLabel,
        ...(grantedCosmeticId ? { cosmeticId: grantedCosmeticId } : {}),
        ...(grantedTrap ? { trapQuote: grantedTrap } : {}),
      };

      setExtras((prev) => {
        const nextCosmetics = grantedCosmeticId
          ? {
              ...prev.cosmetics,
              unlockedIds: Array.from(new Set([...prev.cosmetics.unlockedIds, grantedCosmeticId])),
            }
          : prev.cosmetics;
        const nextShield =
          chosenType === 'shield'
            ? {
                ...prev.streakShield,
                count: Math.min(prev.streakShield.maxCount, prev.streakShield.count + 1),
              }
            : prev.streakShield;
        const nextTraps = grantedTrap ? [grantedTrap, ...prev.secretTraps].slice(0, 20) : prev.secretTraps;

        const next: GamificationExtras = {
          ...prev,
          cosmetics: nextCosmetics,
          streakShield: nextShield,
          secretTraps: nextTraps,
          openedChests: [record!, ...prev.openedChests],
        };
        dirtyRef.current = true;
        saveGamificationExtras(next);
        return next;
      });

      if (chosenType === 'points') {
        addTreePoints(15);
      }

      playSfx('chest');
      showToast(`Mở rương nhận được: ${rewardLabel}!`, 'success');
      return record;
    },
    [addTreePoints, extras, showToast]
  );

  const buyStreakShield = useCallback((): boolean => {
    if (extras.streakShield.count >= extras.streakShield.maxCount) {
      showToast(`Bạn đã có tối đa ${extras.streakShield.maxCount} khiên giữ chuỗi.`, 'info');
      return false;
    }
    if (treePoints < STREAK_SHIELD_COST_POINTS) {
      showToast(`Cần ${STREAK_SHIELD_COST_POINTS} điểm Cây tri thức để mua 1 khiên.`, 'error');
      return false;
    }
    addTreePoints(-STREAK_SHIELD_COST_POINTS);
    setExtras((prev) => {
      const next: GamificationExtras = {
        ...prev,
        streakShield: {
          ...prev.streakShield,
          count: Math.min(prev.streakShield.maxCount, prev.streakShield.count + 1),
        },
      };
      dirtyRef.current = true;
      saveGamificationExtras(next);
      return next;
    });
    playSfx('shield');
    showToast('Đã kích hoạt +1 Khiên giữ chuỗi!', 'success');
    return true;
  }, [addTreePoints, extras.streakShield.count, extras.streakShield.maxCount, showToast, treePoints]);

  const equipCosmetic = useCallback(
    (category: CosmeticCategory, itemId: string) => {
      if (!extras.cosmetics.unlockedIds.includes(itemId)) return;
      setExtras((prev) => {
        const nextCos = { ...prev.cosmetics };
        if (category === 'title') nextCos.equippedTitle = itemId;
        if (category === 'badgeFrame') nextCos.equippedFrame = itemId;
        if (category === 'cardTheme') nextCos.equippedCardTheme = itemId;
        if (category === 'sticker') nextCos.equippedSticker = itemId;
        const next = { ...prev, cosmetics: nextCos };
        dirtyRef.current = true;
        saveGamificationExtras(next);
        return next;
      });
      playSfx('click');
    },
    [extras.cosmetics.unlockedIds]
  );

  const recordBossResult = useCallback(
    (score: number): { cleared: boolean; firstClear: boolean } => {
      const weekKey = getISOWeekKey();
      const cleared = score >= 8; // 10 câu, sai không quá 2 câu
      let firstClear = false;

      setExtras((prev) => {
        const already = prev.boss.clearedWeeks.includes(weekKey);
        const nextCleared =
          cleared && !already ? [...prev.boss.clearedWeeks, weekKey] : prev.boss.clearedWeeks;
        if (cleared && !already) firstClear = true;

        const nextUnlocked =
          cleared && !prev.cosmetics.unlockedIds.includes('title_boss_slayer')
            ? [...prev.cosmetics.unlockedIds, 'title_boss_slayer']
            : prev.cosmetics.unlockedIds;

        const next: GamificationExtras = {
          ...prev,
          cosmetics: { ...prev.cosmetics, unlockedIds: nextUnlocked },
          boss: {
            clearedWeeks: nextCleared,
            bestScore: Math.max(prev.boss.bestScore, score),
            lastPlayedWeek: weekKey,
          },
        };
        dirtyRef.current = true;
        saveGamificationExtras(next);
        return next;
      });

      if (cleared) {
        addTreePoints(firstClear ? 40 : 15);
        recordStudyActivity();
        playSfx('levelup');
      }
      return { cleared, firstClear };
    },
    [addTreePoints, recordStudyActivity]
  );

  const addTrapLog = useCallback((entry: Omit<TrapLogEntry, 'id' | 'createdAt'>) => {
    const full: TrapLogEntry = {
      ...entry,
      id: `tl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    setTrapLogs((prev) => [full, ...prev].slice(0, 150));
    void idbAddTrapLog(full);
  }, []);

  const clearTrapLogs = useCallback(() => {
    setTrapLogs([]);
    void idbClearTrapLogs();
    showToast('Đã xóa nhật ký pha bẫy.', 'info');
  }, [showToast]);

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
          playSfx('correct');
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
        dirtyRef.current = true;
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
          dirtyRef.current = true;
          saveEffortJar(next);
          addTreePoints(15);
          recordStudyActivity();
          playSfx('correct');
          const starCount = next.filter((i) => i.status === 'star').length;
          const stoneCount = next.filter((i) => i.status === 'stone').length;
          if (starCount >= 5) {
            unlockBadge('nguoi_go_loi');
          }
          if (starCount >= 10) {
            unlockBadge('chuyen_gia_go_bay');
          }
          if (starCount >= 5 && stoneCount === 0) {
            unlockBadge('hidden_jar_100');
          }
          if (extras.lostSpeedCount > 0) {
            setExtras((prevEx) => {
              const nextEx: GamificationExtras = {
                ...prevEx,
                recoveredAfterLoss: prevEx.recoveredAfterLoss + 1,
              };
              dirtyRef.current = true;
              saveGamificationExtras(nextEx);
              return nextEx;
            });
            unlockBadge('khong_bo_cuoc');
          }
        }
        return next;
      });
    },
    [addTreePoints, extras.lostSpeedCount, recordStudyActivity, unlockBadge]
  );

  const removeEffortJarItem = useCallback((id: string) => {
    setEffortJar((prev) => {
      const next = prev.filter((item) => item.id !== id);
      dirtyRef.current = true;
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
        dirtyRef.current = true;
        saveMasteredFlashcardIds(next);
        if (shouldBeMastered) {
          addTreePoints(3);
          recordStudyActivity();
          completeDailyMission('flashcard');
          playSfx('correct');
          if (next.length >= 20) {
            unlockBadge('bac_thay_the_ghi_nho');
          }
        }
        return next;
      });
    },
    [addTreePoints, completeDailyMission, recordStudyActivity, unlockBadge]
  );

  /* ===== Điểm cao trò chơi & Bẫy đề hôm nay ===== */
  const updateGameHighScore = useCallback(
    (game: keyof GameHighScores, score: number): boolean => {
      let isNewRecord = false;
      setGameHighScores((prev) => {
        if (game === 'wordleWins') {
          const next = { ...prev, wordleWins: prev.wordleWins + score };
          dirtyRef.current = true;
          saveGameHighScores(next);
          isNewRecord = true;
          return next;
        }
        const prevVal = typeof prev[game] === 'number' ? (prev[game] as number) : 0;
        if (score > prevVal) {
          isNewRecord = true;
          const next = { ...prev, [game]: score };
          dirtyRef.current = true;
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

  const recordSpeedRunOutcome = useCallback(
    (params: {
      score: number;
      maxCombo: number;
      isBreakthrough45: boolean;
      hadWrong: boolean;
    }): { isRecord: boolean } => {
      let isRecord = false;
      setGameHighScores((prev) => {
        const next: GameHighScores = {
          ...prev,
          speed60sLast: params.isBreakthrough45 ? prev.speed60sLast : params.score,
          speedMaxCombo: Math.max(prev.speedMaxCombo ?? 0, params.maxCombo),
        };
        if (params.isBreakthrough45) {
          if (params.score > (prev.speed45sBest ?? 0)) {
            next.speed45sBest = params.score;
            isRecord = true;
          }
        } else if (params.score > prev.speed60s) {
          next.speed60s = params.score;
          isRecord = true;
        }
        dirtyRef.current = true;
        saveGameHighScores(next);
        return next;
      });

      if (params.maxCombo >= 10) {
        unlockBadge('phan_xa_thep');
      }
      if (params.maxCombo >= 15) {
        unlockBadge('hidden_combo_15');
      }
      if (params.hadWrong) {
        setExtras((prev) => {
          const next: GamificationExtras = { ...prev, lostSpeedCount: prev.lostSpeedCount + 1 };
          dirtyRef.current = true;
          saveGamificationExtras(next);
          return next;
        });
      }
      completeDailyMission('speed');
      return { isRecord };
    },
    [completeDailyMission, unlockBadge]
  );

  const recordWordleWin = useCallback(
    (subject: SubjectId) => {
      setGameHighScores((prev) => {
        const nextSubjects = Array.from(new Set([...(prev.wordleSubjects ?? []), subject]));
        const next: GameHighScores = {
          ...prev,
          wordleWins: prev.wordleWins + 1,
          wordleSubjects: nextSubjects,
        };
        dirtyRef.current = true;
        saveGameHighScores(next);
        if (nextSubjects.length >= 3) {
          window.setTimeout(() => unlockBadge('tu_dien_song'), 0);
        }
        return next;
      });
      playSfx('correct');
    },
    [unlockBadge]
  );

  const recordMatchWin = useCallback(
    (seconds: number) => {
      setGameHighScores((prev) => {
        const prevBest = prev.matchBestSec ?? 0;
        const nextBest = prevBest === 0 ? seconds : Math.min(prevBest, seconds);
        const next: GameHighScores = { ...prev, matchBestSec: nextBest };
        dirtyRef.current = true;
        saveGameHighScores(next);
        return next;
      });
      if (seconds < 25) {
        unlockBadge('tia_chop_ghep_cap');
      }
      playSfx('correct');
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
        playSfx('ding');
        showToast('Đã né thành công Bẫy đề hôm nay (+15 điểm)!', 'success');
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

  const toggleSfx = useCallback(() => {
    setSettings((prev) => {
      const nextEnabled = prev.sfxEnabled === false;
      setSfxEnabled(nextEnabled);
      if (nextEnabled) playSfx('click');
      return { ...prev, sfxEnabled: nextEnabled };
    });
  }, []);

  const exportBackup = useCallback(() => {
    flushStateNow();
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
      gamification: extras,
      settings,
    });
    downloadBackupFile(payload);
    showToast('Đã tải bản sao lưu dữ liệu (không kèm khóa AI).', 'success');
  }, [
    flushStateNow,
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
    extras,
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
      if (data.gamification) {
        saveGamificationExtras(data.gamification);
        setExtras(loadGamificationExtras());
      }
      setSettings((prev) => ({
        ...prev,
        theme: data.settings.theme,
        studentName: data.settings.studentName,
        examGoalSchool: data.settings.examGoalSchool,
        examDate: data.settings.examDate ?? prev.examDate,
        lastStudiedTopicId: data.settings.lastStudiedTopicId ?? prev.lastStudiedTopicId,
        sfxEnabled: data.settings.sfxEnabled ?? prev.sfxEnabled,
      }));
      showToast('Đã khôi phục tiến độ học tập thành công.', 'success');
      return { ok: true };
    },
    [showToast]
  );

  const resetProgress = useCallback(() => {
    clearAllProgressStorage();
    void idbClearTrapLogs();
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
    setGameHighScores({
      speed60s: 0,
      speed60sLast: 0,
      speedMaxCombo: 0,
      speed45sBest: 0,
      trapHunterBest: 0,
      wordleWins: 0,
      wordleSubjects: [],
      matchBestSec: 0,
    });
    setDailyTrap({ date: '', topicId: '', claimed: false });
    setExtras(buildDefaultExtras(getTodayISO()));
    setTrapLogs([]);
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
      extras,
      derived,
      openChest,
      buyStreakShield,
      equipCosmetic,
      completeDailyMission,
      recordBossResult,
      trapLogs,
      addTrapLog,
      clearTrapLogs,
      flushStateNow,
      gameHighScores,
      updateGameHighScore,
      recordSpeedRunOutcome,
      recordWordleWin,
      recordMatchWin,
      dailyTrap,
      claimDailyTrap,
      openShareCard,
      settings,
      updateSettings,
      toggleTheme,
      toggleSfx,
      hasApiKey: settings.geminiApiKey.trim().length > 0 || isProxyConfigured(),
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
      extras,
      derived,
      openChest,
      buyStreakShield,
      equipCosmetic,
      completeDailyMission,
      recordBossResult,
      trapLogs,
      addTrapLog,
      clearTrapLogs,
      flushStateNow,
      gameHighScores,
      updateGameHighScore,
      recordSpeedRunOutcome,
      recordWordleWin,
      recordMatchWin,
      dailyTrap,
      claimDailyTrap,
      openShareCard,
      settings,
      updateSettings,
      toggleTheme,
      toggleSfx,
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

  return (
    <AppContext.Provider value={value}>
      {children}
      <AchievementShareModal
        open={Boolean(sharePayload)}
        payload={sharePayload}
        onClose={() => setSharePayload(null)}
      />
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp phải được sử dụng bên trong AppProvider');
  }
  return ctx;
}
