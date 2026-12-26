import {
  AIEnrichedTopicContent,
  AppProgressBackup,
  BadgeId,
  CustomFlashcard,
  DailyTrapState,
  EffortJarItem,
  ExamAttempt,
  GameHighScores,
  GamificationExtras,
  StreakState,
  SubjectId,
  ThemeMode,
  UserSettings,
  WrongNote,
} from '../types/knowledge';
import {
  DEFAULT_COSMETICS,
  GAMIFICATION_SCHEMA_VERSION,
  MAX_STREAK_SHIELDS,
  buildDefaultExtras,
} from '../data/gamification';

export const STORAGE_KEYS = {
  THEME: 'onthi10_theme_v1',
  API_KEY: 'onthi10_gemini_key_v1',
  SETTINGS: 'onthi10_settings_v1',
  MASTERED: 'onthi10_mastered_v1',
  WRONG_NOTES: 'onthi10_wrong_notes_v1',
  EXAM_HISTORY: 'onthi10_exam_history_v1',
  STREAK: 'onthi10_streak_v1',
  AI_CACHE: 'onthi10_ai_cache_v1',
  CUSTOM_FLASHCARDS: 'onthi10_custom_flashcards_v1',
  MASTERED_FLASHCARDS: 'onthi10_mastered_flashcards_v1',
  EFFORT_JAR: 'onthi10_effort_jar_v1',
  TREE_POINTS: 'onthi10_tree_points_v1',
  UNLOCKED_BADGES: 'onthi10_unlocked_badges_v1',
  GAME_HIGH_SCORES: 'onthi10_game_high_scores_v1',
  DAILY_TRAP: 'onthi10_daily_trap_v1',
  GAMIFICATION_EXTRAS: 'onthi10_gamification_v3',
  AI_EXAM_CACHE: 'onthi10_ai_exam_cache_v1',
  AI_FLASHCARD_CACHE: 'onthi10_ai_flashcard_cache_v1',
  AI_GAME_CACHE: 'onthi10_ai_game_cache_v1',
} as const;

export const BACKUP_VERSION = 3;

const VALID_BADGE_IDS: BadgeId[] = [
  'cu_dem_cham_chi',
  'tho_san_bay_de',
  'chien_than_7_ngay',
  'bac_thay_the_ghi_nho',
  'nguoi_go_loi',
  'phan_xa_thep',
  'chuyen_gia_go_bay',
  'tu_dien_song',
  'tia_chop_ghep_cap',
  'daily_mix_3_ngay',
  'cu_sang_som',
  'khong_bo_cuoc',
  'hidden_midnight',
  'hidden_combo_15',
  'hidden_jar_100',
];

const DEFAULT_HIGH_SCORES: GameHighScores = {
  speed60s: 0,
  speed60sLast: 0,
  speedMaxCombo: 0,
  speed45sBest: 0,
  trapHunterBest: 0,
  wordleWins: 0,
  wordleSubjects: [],
  matchBestSec: 0,
};

function safeReadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJSON<T>(key: string, value: T): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getYesterdayISO(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function loadTheme(): ThemeMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.THEME);
    if (raw === 'dark' || raw === 'light') return raw;
  } catch {
    // Bỏ qua lỗi quyền truy cập bộ nhớ
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch {
    // Bỏ qua lỗi quyền truy cập bộ nhớ
  }
}

export function loadGeminiApiKey(): string {
  try {
    return localStorage.getItem(STORAGE_KEYS.API_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function saveGeminiApiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (!trimmed) {
      localStorage.removeItem(STORAGE_KEYS.API_KEY);
    } else {
      localStorage.setItem(STORAGE_KEYS.API_KEY, trimmed);
    }
  } catch {
    // Bỏ qua lỗi quyền truy cập bộ nhớ
  }
}

export function getDefaultExamDate(): string {
  const now = new Date();
  const year = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear();
  return `${year}-06-05`;
}

export function isValidISODate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  return /^\d{4}-\d{2}-\d{2}$/.test(value.trim());
}

export function loadUserSettings(): UserSettings {
  const saved = safeReadJSON<Partial<UserSettings>>(STORAGE_KEYS.SETTINGS, {});
  return {
    theme: loadTheme(),
    geminiApiKey: loadGeminiApiKey(),
    studentName: typeof saved.studentName === 'string' ? saved.studentName.trim() : '',
    examGoalSchool: typeof saved.examGoalSchool === 'string' ? saved.examGoalSchool.trim() : '',
    examDate: isValidISODate(saved.examDate) ? saved.examDate.trim() : getDefaultExamDate(),
    lastStudiedTopicId:
      typeof saved.lastStudiedTopicId === 'string' ? saved.lastStudiedTopicId.trim() : '',
    sfxEnabled: typeof saved.sfxEnabled === 'boolean' ? saved.sfxEnabled : true,
  };
}

export function saveUserSettings(settings: UserSettings): void {
  saveTheme(settings.theme);
  saveGeminiApiKey(settings.geminiApiKey);
  safeWriteJSON(STORAGE_KEYS.SETTINGS, {
    studentName: settings.studentName.trim(),
    examGoalSchool: settings.examGoalSchool.trim(),
    examDate: isValidISODate(settings.examDate) ? settings.examDate : getDefaultExamDate(),
    lastStudiedTopicId: settings.lastStudiedTopicId?.trim() ?? '',
    sfxEnabled: typeof settings.sfxEnabled === 'boolean' ? settings.sfxEnabled : true,
  });
}

export function loadMasteredIds(): string[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.MASTERED, []);
  if (!Array.isArray(data)) return [];
  return Array.from(new Set(data.filter((item): item is string => typeof item === 'string')));
}

export function saveMasteredIds(ids: string[]): void {
  safeWriteJSON(STORAGE_KEYS.MASTERED, Array.from(new Set(ids)));
}

export function loadWrongNotes(): WrongNote[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.WRONG_NOTES, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item): item is WrongNote =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as WrongNote).id === 'string' &&
      typeof (item as WrongNote).question === 'string'
  );
}

export function saveWrongNotes(notes: WrongNote[]): void {
  safeWriteJSON(STORAGE_KEYS.WRONG_NOTES, notes.slice(0, 300));
}

export function loadExamHistory(): ExamAttempt[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.EXAM_HISTORY, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item): item is ExamAttempt =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as ExamAttempt).id === 'string' &&
      typeof (item as ExamAttempt).score === 'number' &&
      typeof (item as ExamAttempt).total === 'number'
  );
}

export function saveExamHistory(history: ExamAttempt[]): void {
  safeWriteJSON(STORAGE_KEYS.EXAM_HISTORY, history.slice(0, 100));
}

export function loadStreak(): StreakState {
  const fallback: StreakState = { current: 0, best: 0, lastStudyDate: '' };
  const data = safeReadJSON<Partial<StreakState>>(STORAGE_KEYS.STREAK, fallback);
  const current =
    typeof data.current === 'number' && Number.isFinite(data.current)
      ? Math.max(0, Math.floor(data.current))
      : 0;
  const best =
    typeof data.best === 'number' && Number.isFinite(data.best)
      ? Math.max(0, Math.floor(data.best))
      : 0;
  const lastStudyDate = typeof data.lastStudyDate === 'string' ? data.lastStudyDate : '';
  return { current, best, lastStudyDate };
}

export function computeNextStreak(prev: StreakState): StreakState {
  const today = getTodayISO();
  const yesterday = getYesterdayISO();
  if (prev.lastStudyDate === today) {
    return prev;
  }
  const nextCurrent = prev.lastStudyDate === yesterday ? prev.current + 1 : 1;
  const nextBest = Math.max(prev.best, nextCurrent);
  return {
    current: nextCurrent,
    best: nextBest,
    lastStudyDate: today,
  };
}

export function saveStreak(streak: StreakState): void {
  safeWriteJSON(STORAGE_KEYS.STREAK, streak);
}

export function loadAICache(): Record<string, AIEnrichedTopicContent> {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.AI_CACHE, {});
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return data as Record<string, AIEnrichedTopicContent>;
}

export function saveAICache(cache: Record<string, AIEnrichedTopicContent>): void {
  safeWriteJSON(STORAGE_KEYS.AI_CACHE, cache);
}

/* ===== THẺ GHI NHỚ TỰ TẠO & TRẠNG THÁI THUỘC ===== */
export function loadCustomFlashcards(): CustomFlashcard[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.CUSTOM_FLASHCARDS, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item): item is CustomFlashcard =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as CustomFlashcard).id === 'string' &&
      typeof (item as CustomFlashcard).front === 'string' &&
      typeof (item as CustomFlashcard).back === 'string'
  );
}

export function saveCustomFlashcards(cards: CustomFlashcard[]): void {
  safeWriteJSON(STORAGE_KEYS.CUSTOM_FLASHCARDS, cards.slice(0, 500));
}

export function loadMasteredFlashcardIds(): string[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.MASTERED_FLASHCARDS, []);
  if (!Array.isArray(data)) return [];
  return Array.from(new Set(data.filter((item): item is string => typeof item === 'string')));
}

export function saveMasteredFlashcardIds(ids: string[]): void {
  safeWriteJSON(STORAGE_KEYS.MASTERED_FLASHCARDS, Array.from(new Set(ids)));
}

/* ===== HŨ THỦY TINH NỖ LỰC ===== */
export function loadEffortJar(): EffortJarItem[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.EFFORT_JAR, []);
  if (!Array.isArray(data)) return [];
  return data.filter(
    (item): item is EffortJarItem =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as EffortJarItem).id === 'string' &&
      typeof (item as EffortJarItem).question === 'string'
  );
}

export function saveEffortJar(items: EffortJarItem[]): void {
  safeWriteJSON(STORAGE_KEYS.EFFORT_JAR, items.slice(0, 200));
}

/* ===== CÂY TRI THỨC ===== */
export function loadTreePoints(): number {
  const raw = safeReadJSON<unknown>(STORAGE_KEYS.TREE_POINTS, 0);
  return typeof raw === 'number' && Number.isFinite(raw) ? Math.max(0, Math.floor(raw)) : 0;
}

export function saveTreePoints(points: number): void {
  safeWriteJSON(STORAGE_KEYS.TREE_POINTS, Math.max(0, Math.floor(points)));
}

/* ===== HUY HIỆU ===== */
export function loadUnlockedBadges(): BadgeId[] {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.UNLOCKED_BADGES, []);
  if (!Array.isArray(data)) return [];
  return Array.from(
    new Set(
      data.filter(
        (item): item is BadgeId =>
          typeof item === 'string' && VALID_BADGE_IDS.includes(item as BadgeId)
      )
    )
  );
}

export function saveUnlockedBadges(badges: BadgeId[]): void {
  safeWriteJSON(STORAGE_KEYS.UNLOCKED_BADGES, Array.from(new Set(badges)));
}

/* ===== ĐIỂM CAO TRÒ CHƠI ===== */
export function loadGameHighScores(): GameHighScores {
  const data = safeReadJSON<Partial<GameHighScores>>(
    STORAGE_KEYS.GAME_HIGH_SCORES,
    DEFAULT_HIGH_SCORES
  );
  const validSubjects = new Set<SubjectId>(['toan', 'van', 'english', 'khtn']);
  return {
    speed60s:
      typeof data.speed60s === 'number' && Number.isFinite(data.speed60s)
        ? Math.max(0, Math.floor(data.speed60s))
        : 0,
    speed60sLast:
      typeof data.speed60sLast === 'number' && Number.isFinite(data.speed60sLast)
        ? Math.max(0, Math.floor(data.speed60sLast))
        : 0,
    speedMaxCombo:
      typeof data.speedMaxCombo === 'number' && Number.isFinite(data.speedMaxCombo)
        ? Math.max(0, Math.floor(data.speedMaxCombo))
        : 0,
    speed45sBest:
      typeof data.speed45sBest === 'number' && Number.isFinite(data.speed45sBest)
        ? Math.max(0, Math.floor(data.speed45sBest))
        : 0,
    trapHunterBest:
      typeof data.trapHunterBest === 'number' && Number.isFinite(data.trapHunterBest)
        ? Math.max(0, Math.floor(data.trapHunterBest))
        : 0,
    wordleWins:
      typeof data.wordleWins === 'number' && Number.isFinite(data.wordleWins)
        ? Math.max(0, Math.floor(data.wordleWins))
        : 0,
    wordleSubjects: Array.isArray(data.wordleSubjects)
      ? Array.from(
          new Set(data.wordleSubjects.filter((s): s is SubjectId => validSubjects.has(s as SubjectId)))
        )
      : [],
    matchBestSec:
      typeof data.matchBestSec === 'number' && Number.isFinite(data.matchBestSec)
        ? Math.max(0, Math.floor(data.matchBestSec))
        : 0,
  };
}

export function saveGameHighScores(scores: GameHighScores): void {
  safeWriteJSON(STORAGE_KEYS.GAME_HIGH_SCORES, scores);
}

/* ===== BẪY ĐỀ HÔM NAY ===== */
export function loadDailyTrap(): DailyTrapState {
  const fallback: DailyTrapState = { date: '', topicId: '', claimed: false };
  const data = safeReadJSON<Partial<DailyTrapState>>(STORAGE_KEYS.DAILY_TRAP, fallback);
  return {
    date: typeof data.date === 'string' ? data.date : '',
    topicId: typeof data.topicId === 'string' ? data.topicId : '',
    claimed: Boolean(data.claimed),
  };
}

export function saveDailyTrap(state: DailyTrapState): void {
  safeWriteJSON(STORAGE_KEYS.DAILY_TRAP, state);
}

/* ===== GAMIFICATION MỞ RỘNG (SCHEMA V3) ===== */
export function loadGamificationExtras(): GamificationExtras {
  const today = getTodayISO();
  const base = buildDefaultExtras(today);
  const raw = safeReadJSON<Partial<GamificationExtras> | null>(
    STORAGE_KEYS.GAMIFICATION_EXTRAS,
    null
  );
  if (!raw || typeof raw !== 'object') return base;

  const unlockedIds = Array.isArray(raw.cosmetics?.unlockedIds)
    ? Array.from(
        new Set([
          ...DEFAULT_COSMETICS.unlockedIds,
          ...raw.cosmetics.unlockedIds.filter((x): x is string => typeof x === 'string'),
        ])
      )
    : [...DEFAULT_COSMETICS.unlockedIds];

  const isSameDay = raw.dailyMix?.date === today;

  return {
    schemaVersion: GAMIFICATION_SCHEMA_VERSION,
    cosmetics: {
      unlockedIds,
      equippedTitle:
        typeof raw.cosmetics?.equippedTitle === 'string'
          ? raw.cosmetics.equippedTitle
          : DEFAULT_COSMETICS.equippedTitle,
      equippedFrame:
        typeof raw.cosmetics?.equippedFrame === 'string'
          ? raw.cosmetics.equippedFrame
          : DEFAULT_COSMETICS.equippedFrame,
      equippedCardTheme:
        typeof raw.cosmetics?.equippedCardTheme === 'string'
          ? raw.cosmetics.equippedCardTheme
          : DEFAULT_COSMETICS.equippedCardTheme,
      equippedSticker:
        typeof raw.cosmetics?.equippedSticker === 'string'
          ? raw.cosmetics.equippedSticker
          : DEFAULT_COSMETICS.equippedSticker,
    },
    openedChests: Array.isArray(raw.openedChests) ? raw.openedChests.slice(0, 30) : [],
    streakShield: {
      count:
        typeof raw.streakShield?.count === 'number' && Number.isFinite(raw.streakShield.count)
          ? Math.max(0, Math.min(MAX_STREAK_SHIELDS, Math.floor(raw.streakShield.count)))
          : 0,
      maxCount: MAX_STREAK_SHIELDS,
      lastProtectedDate:
        typeof raw.streakShield?.lastProtectedDate === 'string'
          ? raw.streakShield.lastProtectedDate
          : '',
    },
    boss: {
      clearedWeeks: Array.isArray(raw.boss?.clearedWeeks)
        ? Array.from(new Set(raw.boss.clearedWeeks.filter((w): w is string => typeof w === 'string'))).slice(-52)
        : [],
      bestScore:
        typeof raw.boss?.bestScore === 'number' && Number.isFinite(raw.boss.bestScore)
          ? Math.max(0, Math.min(10, Math.floor(raw.boss.bestScore)))
          : 0,
      lastPlayedWeek:
        typeof raw.boss?.lastPlayedWeek === 'string' ? raw.boss.lastPlayedWeek : '',
    },
    dailyMix: {
      date: today,
      completedKeys:
        isSameDay && Array.isArray(raw.dailyMix?.completedKeys)
          ? Array.from(new Set(raw.dailyMix.completedKeys))
          : [],
      claimed: isSameDay ? Boolean(raw.dailyMix?.claimed) : false,
      totalCompletedDays:
        typeof raw.dailyMix?.totalCompletedDays === 'number' &&
        Number.isFinite(raw.dailyMix.totalCompletedDays)
          ? Math.max(0, Math.floor(raw.dailyMix.totalCompletedDays))
          : 0,
      lastCompletedDate:
        typeof raw.dailyMix?.lastCompletedDate === 'string' ? raw.dailyMix.lastCompletedDate : '',
    },
    lostSpeedCount:
      typeof raw.lostSpeedCount === 'number' && Number.isFinite(raw.lostSpeedCount)
        ? Math.max(0, Math.floor(raw.lostSpeedCount))
        : 0,
    recoveredAfterLoss:
      typeof raw.recoveredAfterLoss === 'number' && Number.isFinite(raw.recoveredAfterLoss)
        ? Math.max(0, Math.floor(raw.recoveredAfterLoss))
        : 0,
    secretTraps: Array.isArray(raw.secretTraps)
      ? raw.secretTraps.filter((t): t is string => typeof t === 'string').slice(0, 20)
      : [],
  };
}

export function saveGamificationExtras(extras: GamificationExtras): void {
  safeWriteJSON(STORAGE_KEYS.GAMIFICATION_EXTRAS, {
    ...extras,
    schemaVersion: GAMIFICATION_SCHEMA_VERSION,
  });
}

/* ===== SAO LƯU & KHÔI PHỤC JSON ===== */
export function buildBackupPayload(params: {
  masteredIds: string[];
  wrongNotes: WrongNote[];
  examHistory: ExamAttempt[];
  streak: StreakState;
  aiCache: Record<string, AIEnrichedTopicContent>;
  customFlashcards: CustomFlashcard[];
  masteredFlashcardIds: string[];
  effortJar: EffortJarItem[];
  treePoints: number;
  unlockedBadges: BadgeId[];
  gameHighScores: GameHighScores;
  dailyTrap: DailyTrapState;
  gamification?: GamificationExtras;
  settings: UserSettings;
}): AppProgressBackup {
  return {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    masteredIds: params.masteredIds,
    wrongNotes: params.wrongNotes,
    examHistory: params.examHistory,
    streak: params.streak,
    aiCache: params.aiCache,
    customFlashcards: params.customFlashcards,
    masteredFlashcardIds: params.masteredFlashcardIds,
    effortJar: params.effortJar,
    treePoints: params.treePoints,
    unlockedBadges: params.unlockedBadges,
    gameHighScores: params.gameHighScores,
    dailyTrap: params.dailyTrap,
    gamification: params.gamification,
    settings: {
      theme: params.settings.theme,
      studentName: params.settings.studentName,
      examGoalSchool: params.settings.examGoalSchool,
      examDate: isValidISODate(params.settings.examDate)
        ? params.settings.examDate
        : getDefaultExamDate(),
      lastStudiedTopicId: params.settings.lastStudiedTopicId ?? '',
      sfxEnabled: typeof params.settings.sfxEnabled === 'boolean' ? params.settings.sfxEnabled : true,
    },
  };
}

export function downloadBackupFile(backup: AppProgressBackup): void {
  const json = JSON.stringify(backup, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateTag = getTodayISO();
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `on-thi-10-sao-luu-${dateTag}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function parseAndValidateBackup(rawText: string):
  | {
      ok: true;
      data: AppProgressBackup;
    }
  | {
      ok: false;
      error: string;
    } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return { ok: false, error: 'Tệp JSON không hợp lệ hoặc bị hỏng.' };
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    return { ok: false, error: 'Cấu trúc tệp sao lưu không đúng định dạng.' };
  }

  const obj = parsed as Partial<AppProgressBackup>;
  if (!Array.isArray(obj.masteredIds) || !Array.isArray(obj.wrongNotes)) {
    return {
      ok: false,
      error: 'Tệp sao lưu thiếu dữ liệu tiến độ bắt buộc.',
    };
  }

  const validTheme: ThemeMode = obj.settings?.theme === 'dark' ? 'dark' : 'light';

  return {
    ok: true,
    data: {
      version: typeof obj.version === 'number' ? obj.version : BACKUP_VERSION,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      masteredIds: Array.from(
        new Set(obj.masteredIds.filter((x): x is string => typeof x === 'string'))
      ),
      wrongNotes: obj.wrongNotes.filter(
        (n): n is WrongNote =>
          Boolean(n) &&
          typeof n === 'object' &&
          typeof n.id === 'string' &&
          typeof n.question === 'string'
      ),
      examHistory: Array.isArray(obj.examHistory)
        ? obj.examHistory.filter(
            (e): e is ExamAttempt =>
              Boolean(e) && typeof e === 'object' && typeof e.id === 'string'
          )
        : [],
      streak: {
        current:
          typeof obj.streak?.current === 'number'
            ? Math.max(0, Math.floor(obj.streak.current))
            : 0,
        best:
          typeof obj.streak?.best === 'number' ? Math.max(0, Math.floor(obj.streak.best)) : 0,
        lastStudyDate:
          typeof obj.streak?.lastStudyDate === 'string' ? obj.streak.lastStudyDate : '',
      },
      aiCache:
        obj.aiCache && typeof obj.aiCache === 'object' && !Array.isArray(obj.aiCache)
          ? obj.aiCache
          : {},
      customFlashcards: Array.isArray(obj.customFlashcards)
        ? obj.customFlashcards.filter(
            (c): c is CustomFlashcard =>
              Boolean(c) &&
              typeof c === 'object' &&
              typeof c.id === 'string' &&
              typeof c.front === 'string' &&
              typeof c.back === 'string'
          )
        : [],
      masteredFlashcardIds: Array.isArray(obj.masteredFlashcardIds)
        ? Array.from(
            new Set(obj.masteredFlashcardIds.filter((x): x is string => typeof x === 'string'))
          )
        : [],
      effortJar: Array.isArray(obj.effortJar)
        ? obj.effortJar.filter(
            (j): j is EffortJarItem =>
              Boolean(j) &&
              typeof j === 'object' &&
              typeof j.id === 'string' &&
              typeof j.question === 'string'
          )
        : [],
      treePoints:
        typeof obj.treePoints === 'number' && Number.isFinite(obj.treePoints)
          ? Math.max(0, Math.floor(obj.treePoints))
          : 0,
      unlockedBadges: Array.isArray(obj.unlockedBadges)
        ? Array.from(
            new Set(
              obj.unlockedBadges.filter(
                (b): b is BadgeId =>
                  typeof b === 'string' && VALID_BADGE_IDS.includes(b as BadgeId)
              )
            )
          )
        : [],
      gameHighScores: {
        speed60s:
          typeof obj.gameHighScores?.speed60s === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.speed60s))
            : 0,
        speed60sLast:
          typeof obj.gameHighScores?.speed60sLast === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.speed60sLast))
            : 0,
        speedMaxCombo:
          typeof obj.gameHighScores?.speedMaxCombo === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.speedMaxCombo))
            : 0,
        speed45sBest:
          typeof obj.gameHighScores?.speed45sBest === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.speed45sBest))
            : 0,
        trapHunterBest:
          typeof obj.gameHighScores?.trapHunterBest === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.trapHunterBest))
            : 0,
        wordleWins:
          typeof obj.gameHighScores?.wordleWins === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.wordleWins))
            : 0,
        wordleSubjects: Array.isArray(obj.gameHighScores?.wordleSubjects)
          ? obj.gameHighScores.wordleSubjects
          : [],
        matchBestSec:
          typeof obj.gameHighScores?.matchBestSec === 'number'
            ? Math.max(0, Math.floor(obj.gameHighScores.matchBestSec))
            : 0,
      },
      dailyTrap: {
        date: typeof obj.dailyTrap?.date === 'string' ? obj.dailyTrap.date : '',
        topicId: typeof obj.dailyTrap?.topicId === 'string' ? obj.dailyTrap.topicId : '',
        claimed: Boolean(obj.dailyTrap?.claimed),
      },
      gamification: obj.gamification,
      settings: {
        theme: validTheme,
        studentName:
          typeof obj.settings?.studentName === 'string' ? obj.settings.studentName.trim() : '',
        examGoalSchool:
          typeof obj.settings?.examGoalSchool === 'string'
            ? obj.settings.examGoalSchool.trim()
            : '',
        examDate: isValidISODate(obj.settings?.examDate)
          ? obj.settings.examDate.trim()
          : getDefaultExamDate(),
        lastStudiedTopicId:
          typeof obj.settings?.lastStudiedTopicId === 'string'
            ? obj.settings.lastStudiedTopicId.trim()
            : '',
        sfxEnabled:
          typeof obj.settings?.sfxEnabled === 'boolean' ? obj.settings.sfxEnabled : true,
      },
    },
  };
}

/* ===== CACHE BỘ ĐỀ THI / FLASHCARD / GAME AI (TĂNG TỐC & GIẢM LỖI 429) ===== */
export interface CachedAIExamEntry<TBundle = unknown> {
  key: string;
  createdAt: string;
  bundle: TBundle;
}

export interface CachedAIFlashcardEntry<TCard = unknown> {
  key: string;
  createdAt: string;
  cards: TCard[];
}

export function makeAIExamCacheKey(subject: string, difficulty: string, count: number): string {
  return `${subject}__${difficulty}__${count}`;
}

export function makeAIFlashcardCacheKey(
  subject: string,
  grade: number,
  topicFocus: string,
  count: number
): string {
  const normFocus = topicFocus.trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 80);
  return `${subject}__${grade}__${normFocus}__${count}`;
}

export function loadAIExamCache<TBundle = unknown>(): Record<string, CachedAIExamEntry<TBundle>> {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.AI_EXAM_CACHE, {});
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return data as Record<string, CachedAIExamEntry<TBundle>>;
}

export function saveAIExamCache<TBundle = unknown>(
  cache: Record<string, CachedAIExamEntry<TBundle>>
): void {
  // Giới hạn tối đa 20 bộ đề gần nhất để tránh đầy localStorage
  const entries = Object.entries(cache).slice(-20);
  safeWriteJSON(STORAGE_KEYS.AI_EXAM_CACHE, Object.fromEntries(entries));
}

export function loadAIFlashcardCache<TCard = unknown>(): Record<
  string,
  CachedAIFlashcardEntry<TCard>
> {
  const data = safeReadJSON<unknown>(STORAGE_KEYS.AI_FLASHCARD_CACHE, {});
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return data as Record<string, CachedAIFlashcardEntry<TCard>>;
}

export function saveAIFlashcardCache<TCard = unknown>(
  cache: Record<string, CachedAIFlashcardEntry<TCard>>
): void {
  const entries = Object.entries(cache).slice(-24);
  safeWriteJSON(STORAGE_KEYS.AI_FLASHCARD_CACHE, Object.fromEntries(entries));
}

export function loadAIGameCache<TBank = unknown>(fallback: TBank): TBank {
  return safeReadJSON<TBank>(STORAGE_KEYS.AI_GAME_CACHE, fallback);
}

export function saveAIGameCache<TBank = unknown>(bank: TBank): void {
  safeWriteJSON(STORAGE_KEYS.AI_GAME_CACHE, bank);
}

export function clearAllProgressStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.MASTERED);
    localStorage.removeItem(STORAGE_KEYS.WRONG_NOTES);
    localStorage.removeItem(STORAGE_KEYS.EXAM_HISTORY);
    localStorage.removeItem(STORAGE_KEYS.STREAK);
    localStorage.removeItem(STORAGE_KEYS.AI_CACHE);
    localStorage.removeItem(STORAGE_KEYS.CUSTOM_FLASHCARDS);
    localStorage.removeItem(STORAGE_KEYS.MASTERED_FLASHCARDS);
    localStorage.removeItem(STORAGE_KEYS.EFFORT_JAR);
    localStorage.removeItem(STORAGE_KEYS.TREE_POINTS);
    localStorage.removeItem(STORAGE_KEYS.UNLOCKED_BADGES);
    localStorage.removeItem(STORAGE_KEYS.GAME_HIGH_SCORES);
    localStorage.removeItem(STORAGE_KEYS.DAILY_TRAP);
    localStorage.removeItem(STORAGE_KEYS.GAMIFICATION_EXTRAS);
    localStorage.removeItem(STORAGE_KEYS.AI_EXAM_CACHE);
    localStorage.removeItem(STORAGE_KEYS.AI_FLASHCARD_CACHE);
    localStorage.removeItem(STORAGE_KEYS.AI_GAME_CACHE);
  } catch {
    // Bỏ qua lỗi quyền truy cập bộ nhớ
  }
}
