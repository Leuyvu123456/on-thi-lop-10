export type SubjectId = 'toan' | 'van' | 'english' | 'khtn';

export type GradeLevel = 6 | 7 | 8 | 9;

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface TopicExample {
  prompt: string;
  solution: string;
}

export interface SelfCheckQuestion {
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
}

export interface VerifiedTopic {
  id: string;
  subject: SubjectId;
  grade: GradeLevel;
  category: string;
  subcategory: string;
  name: string;
  isExamFocus: boolean;
  objectives: string[];
  definition: string;
  formulas: string[];
  formulaExplain: string;
  conditions: string;
  example: TopicExample;
  method: string[];
  commonErrors: string[];
  examTraps: string[];
  memoryTip: string;
  selfCheck: SelfCheckQuestion;
  related: string[];
}

export interface TopicCatalogEntry {
  id: string;
  subject: SubjectId;
  grade: GradeLevel;
  category: string;
  subcategory: string;
  name: string;
  isExamFocus: boolean;
  objectives?: string[];
  definition?: string;
  formulas?: string[];
  formulaExplain?: string;
  conditions?: string;
  example?: Partial<TopicExample>;
  method?: string[];
  commonErrors?: string[];
  examTraps?: string[];
  memoryTip?: string;
  selfCheck?: Partial<SelfCheckQuestion>;
  related?: string[];
}

export interface RawVerifiedTopic {
  id?: string;
  subject?: string;
  grade?: number | string;
  category?: string;
  subcategory?: string;
  name?: string;
  isExamFocus?: boolean;
  objectives?: string[] | string;
  definition?: string;
  formulas?: string[] | string;
  formulaExplain?: string;
  conditions?: string;
  example?: Partial<TopicExample>;
  method?: string[] | string;
  commonErrors?: string[] | string;
  examTraps?: string[] | string;
  memoryTip?: string;
  selfCheck?: {
    question?: string;
    options?: Partial<Record<string, string>>;
    answer?: string;
    explanation?: string;
  };
  related?: string[] | string;
}

export interface PlaceholderCheckResult {
  isMissingContent: boolean;
  isPlaceholder: boolean;
  isCriticalPlaceholder: boolean;
  fields: string[];
  reasons: string[];
}

export type TopicSource = 'catalog' | 'sample' | 'knowledge' | 'external';

export interface NormalizedTopic extends VerifiedTopic {
  source: TopicSource;
  placeholder: PlaceholderCheckResult;
  searchText: string;
}

export interface AIEnrichedTopicContent {
  topicId: string;
  summary: string;
  objectives?: string[];
  keyPoints: string[];
  formulas: string[];
  formulaExplain?: string;
  conditions?: string;
  example: TopicExample;
  method?: string[];
  commonErrors?: string[];
  examTraps?: string[];
  selfCheck: SelfCheckQuestion;
  memoryTip: string;
  createdAt: string;
}

export interface SubjectMeta {
  id: SubjectId;
  name: string;
  shortName: string;
  color: string;
  bgSoftLight: string;
  bgSoftDark: string;
  textColorLight: string;
  textColorDark: string;
  borderActive: string;
  description: string;
  examFocusNote: string;
}

export interface WrongNote {
  id: string;
  topicId?: string;
  subject: SubjectId;
  grade?: GradeLevel;
  question: string;
  options?: Record<OptionKey, string>;
  chosenAnswer?: OptionKey;
  correctAnswer?: OptionKey;
  explanation: string;
  source: 'selfCheck' | 'quickQuiz' | 'aiExam' | 'manual' | 'game';
  createdAt: string;
}

export interface ExamAttempt {
  id: string;
  mode: 'quick' | 'ai';
  subject: SubjectId | 'all';
  difficulty?: 'de' | 'trung_binh' | 'kho';
  score: number;
  total: number;
  durationSec: number;
  completedAt: string;
}

export interface StreakState {
  current: number;
  best: number;
  lastStudyDate: string; // YYYY-MM-DD
}

export type ThemeMode = 'light' | 'dark';

export interface UserSettings {
  theme: ThemeMode;
  geminiApiKey: string;
  studentName: string;
  examGoalSchool: string;
  examDate?: string; // YYYY-MM-DD
  lastStudiedTopicId?: string;
  sfxEnabled?: boolean;
}

/* ===== THẺ GHI NHỚ (FLASHCARD) ===== */
export interface CustomFlashcard {
  id: string;
  deckName: string;
  subject: SubjectId;
  grade?: GradeLevel;
  front: string;
  back: string;
  source: 'manual' | 'ai';
  createdAt: string;
}

/* ===== HŨ THỦY TINH NỖ LỰC ===== */
export interface EffortJarItem {
  id: string;
  subject: SubjectId;
  grade?: GradeLevel;
  topicId?: string;
  topicName?: string;
  reason?: string;
  question: string;
  options?: Record<OptionKey, string>;
  correctAnswer?: OptionKey;
  explanation: string;
  status: 'stone' | 'star';
  createdAt: string;
  transformedAt?: string;
}

/* ===== ĐIỂM CAO TRÒ CHƠI & GHOST RUN ===== */
export interface GameHighScores {
  speed60s: number;
  speed60sLast?: number;
  speedMaxCombo?: number;
  speed45sBest?: number;
  trapHunterBest: number;
  wordleWins: number;
  wordleSubjects?: SubjectId[];
  matchBestSec?: number;
}

/* ===== BẪY ĐỀ HÔM NAY ===== */
export interface DailyTrapState {
  date: string; // YYYY-MM-DD
  topicId: string;
  claimed: boolean;
}

/* ===== CÂY TRI THỨC 5 CẤP ===== */
export type TreeStageLevel = 1 | 2 | 3 | 4 | 5;

export interface TreeLevelInfo {
  level: TreeStageLevel;
  name: string;
  description: string;
  minPoints: number;
  nextPoints: number | null;
  progressPercent: number;
}

/* ===== HUY HIỆU THÀNH TÍCH & HUY HIỆU ẨN ===== */
export type BadgeId =
  | 'cu_dem_cham_chi'
  | 'tho_san_bay_de'
  | 'chien_than_7_ngay'
  | 'bac_thay_the_ghi_nho'
  | 'nguoi_go_loi'
  | 'phan_xa_thep'
  | 'chuyen_gia_go_bay'
  | 'tu_dien_song'
  | 'tia_chop_ghep_cap'
  | 'daily_mix_3_ngay'
  | 'cu_sang_som'
  | 'khong_bo_cuoc'
  | 'hidden_midnight'
  | 'hidden_combo_15'
  | 'hidden_jar_100';

export interface BadgeMeta {
  id: BadgeId;
  name: string;
  description: string;
  conditionLabel: string;
  accentColor: string;
  target?: number;
  hidden?: boolean;
}

/* ===== CÁ NHÂN HÓA (COSMETICS) ===== */
export type CosmeticCategory = 'title' | 'badgeFrame' | 'cardTheme' | 'sticker';

export interface CosmeticItem {
  id: string;
  category: CosmeticCategory;
  name: string;
  description: string;
  previewValue: string;
  unlockStage?: TreeStageLevel;
  unlockSource?: 'default' | 'stage' | 'chest' | 'boss';
}

export interface CosmeticsState {
  unlockedIds: string[];
  equippedTitle: string;
  equippedFrame: string;
  equippedCardTheme: string;
  equippedSticker: string;
}

/* ===== RƯƠNG THƯỞNG, KHIÊN CHUỖI, BOSS & DAILY MIX ===== */
export interface ChestRewardRecord {
  chestId: string;
  openedAt: string;
  rewardType: 'points' | 'shield' | 'cosmetic' | 'trap';
  rewardLabel: string;
  cosmeticId?: string;
  trapQuote?: string;
}

export interface StreakShieldState {
  count: number;
  maxCount: number;
  lastProtectedDate: string;
}

export interface WeekendBossState {
  clearedWeeks: string[];
  bestScore: number;
  lastPlayedWeek: string;
}

export type DailyMissionKey = 'flashcard' | 'trap' | 'speed';

export interface DailyMixState {
  date: string;
  completedKeys: DailyMissionKey[];
  claimed: boolean;
  totalCompletedDays: number;
  lastCompletedDate: string;
}

export interface TrapLogEntry {
  id: string;
  subject: SubjectId;
  topicName: string;
  quote: string;
  source: 'speed' | 'trap' | 'boss';
  createdAt: string;
}

export interface GamificationExtras {
  schemaVersion: number;
  cosmetics: CosmeticsState;
  openedChests: ChestRewardRecord[];
  streakShield: StreakShieldState;
  boss: WeekendBossState;
  dailyMix: DailyMixState;
  lostSpeedCount: number;
  recoveredAfterLoss: number;
  secretTraps: string[];
}

export interface AppProgressBackup {
  version: number;
  exportedAt: string;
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
  settings: Omit<UserSettings, 'geminiApiKey'>;
}

export interface KnowledgeBaseStats {
  total: number;
  knowledgeSourceCount: number;
  externalCount: number;
  sampleCount: number;
  catalogOnlyCount: number;
  examFocusCount: number;
  placeholderCount: number;
  missingContentCount: number;
  bySubject: Record<SubjectId, number>;
  byGrade: Record<GradeLevel, number>;
  bySubjectGrade: Record<SubjectId, Record<GradeLevel, number>>;
}

export type ExternalKnowledgeShape = Record<string, unknown> | unknown[];

declare global {
  interface Window {
    App?: {
      KnowledgeData?: Record<string, unknown>;
      Knowledge?: ExternalKnowledgeShape;
      VerifiedContent?: Record<string, RawVerifiedTopic | undefined>;
    };
  }
}
