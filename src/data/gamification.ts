import {
  BadgeId,
  BadgeMeta,
  CosmeticItem,
  CosmeticsState,
  DailyMissionKey,
  EffortJarItem,
  GameHighScores,
  GamificationExtras,
  StreakState,
  SubjectId,
  TreeLevelInfo,
  TreeStageLevel,
} from '../types/knowledge';

export const GAMIFICATION_SCHEMA_VERSION = 3;
export const MAX_STREAK_SHIELDS = 2;
export const STREAK_SHIELD_COST_POINTS = 45;

export interface TreeStageMeta {
  level: TreeStageLevel;
  name: string;
  description: string;
  minPoints: number;
  perkLabel: string;
  accentColor: string;
  chestId: string;
  trapSubject: SubjectId | 'all';
  trapLabel: string;
}

export const TREE_STAGES: TreeStageMeta[] = [
  {
    level: 1,
    name: 'Mầm nhỏ',
    description: 'Khởi đầu hành trình, gieo từng kiến thức nhỏ mỗi ngày.',
    minPoints: 0,
    perkLabel: 'Mở khóa 5 trò chơi cơ bản',
    accentColor: '#38BDF8',
    chestId: 'chest_stage_1',
    trapSubject: 'toan',
    trapLabel: 'Gói bẫy Toán cơ bản',
  },
  {
    level: 2,
    name: 'Cây non',
    description: 'Đã bắt nhịp tốt, chồi kiến thức đang vươn lên.',
    minPoints: 60,
    perkLabel: 'Khung thẻ mặc định + gợi ý phím/vuốt',
    accentColor: '#6366F1',
    chestId: 'chest_stage_2',
    trapSubject: 'english',
    trapLabel: 'Gói bẫy Tiếng Anh hay sai',
  },
  {
    level: 3,
    name: 'Tán lá xanh',
    description: 'Tán lá xum xuê, nền tảng lớp 6–9 ngày càng vững.',
    minPoints: 180,
    perkLabel: 'Gói bẫy nâng cao + viền avatar xanh ngọc',
    accentColor: '#14B8A6',
    chestId: 'chest_stage_3',
    trapSubject: 'van',
    trapLabel: 'Gói bẫy Ngữ văn nâng cao',
  },
  {
    level: 4,
    name: 'Cây ra hoa',
    description: 'Kiến thức kết nụ rực rỡ, sẵn sàng bứt phá.',
    minPoints: 360,
    perkLabel: 'Chế độ Đột phá 45s (x1.5 điểm) + theme tối nhẹ',
    accentColor: '#EC4899',
    chestId: 'chest_stage_4',
    trapSubject: 'khtn',
    trapLabel: 'Gói bẫy KHTN tổng hợp',
  },
  {
    level: 5,
    name: 'Đại thụ tri thức',
    description: 'Vững vàng trước mọi dạng đề thi tuyển sinh vào lớp 10.',
    minPoints: 650,
    perkLabel: 'Khung vàng + dấu watermark đặc biệt khi xuất ảnh',
    accentColor: '#F59E0B',
    chestId: 'chest_stage_5',
    trapSubject: 'all',
    trapLabel: 'Bộ đề bẫy tổng hợp 4 môn',
  },
];

export function computeTreeLevel(points: number): TreeLevelInfo {
  const safePts = Math.max(0, Math.floor(points));
  let currentStage = TREE_STAGES[0];
  let nextStage: TreeStageMeta | null = TREE_STAGES[1];

  for (let i = 0; i < TREE_STAGES.length; i += 1) {
    if (safePts >= TREE_STAGES[i].minPoints) {
      currentStage = TREE_STAGES[i];
      nextStage = TREE_STAGES[i + 1] ?? null;
    }
  }

  if (!nextStage) {
    return {
      level: currentStage.level,
      name: currentStage.name,
      description: currentStage.description,
      minPoints: currentStage.minPoints,
      nextPoints: null,
      progressPercent: 100,
    };
  }

  const span = Math.max(1, nextStage.minPoints - currentStage.minPoints);
  const progressPercent = Math.max(
    0,
    Math.min(100, Math.round(((safePts - currentStage.minPoints) / span) * 100))
  );

  return {
    level: currentStage.level,
    name: currentStage.name,
    description: currentStage.description,
    minPoints: currentStage.minPoints,
    nextPoints: nextStage.minPoints,
    progressPercent,
  };
}

export const BADGE_LIST: BadgeMeta[] = [
  {
    id: 'tho_san_bay_de',
    name: 'Thợ săn bẫy đề',
    description: 'Nhận diện chính xác các bẫy đề thường gặp.',
    conditionLabel: 'Đạt chuỗi ≥ 5 ở Đúng hay Bẫy hoặc mở Bẫy hôm nay',
    accentColor: '#E11D48',
    target: 5,
  },
  {
    id: 'chien_than_7_ngay',
    name: 'Chiến thần 7 ngày',
    description: 'Duy trì nhịp học liên tiếp suốt 1 tuần.',
    conditionLabel: 'Chuỗi học đạt 7 ngày',
    accentColor: '#D97706',
    target: 7,
  },
  {
    id: 'bac_thay_the_ghi_nho',
    name: 'Bậc thầy Thẻ nhớ',
    description: 'Thuộc nhanh công thức, quy tắc và mẹo nhớ.',
    conditionLabel: 'Thuộc từ 20 thẻ ghi nhớ trở lên',
    accentColor: '#0D9488',
    target: 20,
  },
  {
    id: 'nguoi_go_loi',
    name: 'Người gỡ lỗi',
    description: 'Biến các viên đá lỗi sai trong hũ thành sao vàng.',
    conditionLabel: 'Gỡ đúng 5 câu trong Hũ nỗ lực',
    accentColor: '#2563EB',
    target: 5,
  },
  {
    id: 'phan_xa_thep',
    name: 'Phản xạ thép',
    description: 'Giữ mạch trả lời đúng liên tục trong áp lực 60 giây.',
    conditionLabel: 'Đạt combo 10+ ở Thử thách 60s',
    accentColor: '#7C3AED',
    target: 10,
  },
  {
    id: 'chuyen_gia_go_bay',
    name: 'Chuyên gia gỡ bẫy',
    description: 'Gỡ sạch hàng loạt viên đá sai mà không bỏ cuộc.',
    conditionLabel: 'Hóa vàng 10 câu trong Hũ nỗ lực',
    accentColor: '#059669',
    target: 10,
  },
  {
    id: 'tu_dien_song',
    name: 'Từ điển sống',
    description: 'Chinh phục Từ khóa bí mật ở ít nhất 3 môn khác nhau.',
    conditionLabel: 'Thắng Từ khóa bí mật ở 3 môn',
    accentColor: '#0284C7',
    target: 3,
  },
  {
    id: 'tia_chop_ghep_cap',
    name: 'Tia chớp ghép cặp',
    description: 'Phản xạ nối khái niệm và công thức cực nhanh.',
    conditionLabel: 'Hoàn thành 1 ván Ghép cặp dưới 25 giây',
    accentColor: '#EA580C',
    target: 1,
  },
  {
    id: 'daily_mix_3_ngay',
    name: 'Daily Mix 3 ngày',
    description: 'Hoàn thành đủ 3 nhiệm vụ ngắn trong 3 ngày.',
    conditionLabel: 'Hoàn thành Daily Mix đủ 3 ngày',
    accentColor: '#16A34A',
    target: 3,
  },
  {
    id: 'cu_sang_som',
    name: 'Cú sáng sớm',
    description: 'Dậy sớm ôn bài trong khung giờ vàng 5h – 7h.',
    conditionLabel: 'Học bài trong khung 5h – 7h sáng',
    accentColor: '#F59E0B',
    target: 1,
  },
  {
    id: 'cu_dem_cham_chi',
    name: 'Cú đêm chăm chỉ',
    description: 'Kiên trì ôn bài sau 21h hoặc trước 5h sáng.',
    conditionLabel: 'Học bài khung 21h – 5h',
    accentColor: '#6366F1',
    target: 1,
  },
  {
    id: 'khong_bo_cuoc',
    name: 'Không bỏ cuộc',
    description: 'Vấp ngã ở 60s nhưng quay lại gỡ ít nhất 1 đá lỗi.',
    conditionLabel: 'Gỡ ≥ 1 đá sau khi thua 1 lượt 60s',
    accentColor: '#DC2626',
    target: 1,
  },
  // Huy hiệu ẩn (không lộ điều kiện cho tới khi mở)
  {
    id: 'hidden_midnight',
    name: 'Học xuyên nửa đêm',
    description: 'Bắt gặp bạn vẫn đang chăm chỉ ôn bài đúng khung 0h00 – 0h59!',
    conditionLabel: 'Huy hiệu ẩn — khám phá khi học nhé',
    accentColor: '#4338CA',
    target: 1,
    hidden: true,
  },
  {
    id: 'hidden_combo_15',
    name: 'Bất bại 15 chuỗi',
    description: 'Đạt chuỗi combo 15 câu đúng liên tiếp không trượt phát nào!',
    conditionLabel: 'Huy hiệu ẩn — khám phá khi chơi nhé',
    accentColor: '#B45309',
    target: 15,
    hidden: true,
  },
  {
    id: 'hidden_jar_100',
    name: 'Hũ sao trọn vẹn',
    description: 'Biến 100% viên đá trong Hũ nỗ lực thành sao vàng (tối thiểu 5 câu).',
    conditionLabel: 'Huy hiệu ẩn — khám phá khi gỡ lỗi nhé',
    accentColor: '#CA8A04',
    target: 5,
    hidden: true,
  },
];

export const BADGE_MAP: Record<BadgeId, BadgeMeta> = BADGE_LIST.reduce(
  (acc, badge) => {
    acc[badge.id] = badge;
    return acc;
  },
  {} as Record<BadgeId, BadgeMeta>
);

export const COSMETIC_ITEMS: CosmeticItem[] = [
  // Danh hiệu (Titles)
  {
    id: 'title_mam_moi',
    category: 'title',
    name: 'Mầm tri thức',
    description: 'Danh hiệu mặc định cho người mới bắt đầu.',
    previewValue: 'Mầm tri thức',
    unlockSource: 'default',
  },
  {
    id: 'title_tho_san',
    category: 'title',
    name: 'Thợ săn bẫy',
    description: 'Mở khi đạt Cấp 2 hoặc nhặt từ Rương thưởng.',
    previewValue: 'Thợ săn bẫy',
    unlockStage: 2,
    unlockSource: 'stage',
  },
  {
    id: 'title_tien_si_nhi',
    category: 'title',
    name: 'Chiến binh lớp 10',
    description: 'Mở khi đạt Cấp 3 — Tán lá xanh.',
    previewValue: 'Chiến binh lớp 10',
    unlockStage: 3,
    unlockSource: 'stage',
  },
  {
    id: 'title_boss_slayer',
    category: 'title',
    name: 'Kẻ diệt Boss',
    description: 'Phần thưởng khi vượt qua Boss cuối tuần.',
    previewValue: 'Kẻ diệt Boss',
    unlockSource: 'boss',
  },
  {
    id: 'title_dai_thu',
    category: 'title',
    name: 'Đại thụ tri thức',
    description: 'Danh hiệu cao quý ở Cấp 5.',
    previewValue: 'Đại thụ tri thức',
    unlockStage: 5,
    unlockSource: 'stage',
  },

  // Khung avatar (Badge Frames)
  {
    id: 'frame_default',
    category: 'badgeFrame',
    name: 'Viền cơ bản',
    description: 'Gọn gàng và thanh lịch.',
    previewValue: 'ring-2 ring-[#4F46E5]/30',
    unlockSource: 'default',
  },
  {
    id: 'frame_emerald',
    category: 'badgeFrame',
    name: 'Viền xanh ngọc',
    description: 'Mở khi lên Cấp 3 — Tán lá xanh.',
    previewValue: 'ring-2 ring-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.45)]',
    unlockStage: 3,
    unlockSource: 'stage',
  },
  {
    id: 'frame_sakura',
    category: 'badgeFrame',
    name: 'Viền hoa đào',
    description: 'Mở khi lên Cấp 4 — Cây ra hoa.',
    previewValue: 'ring-2 ring-pink-400 shadow-[0_0_12px_rgba(244,114,182,0.45)]',
    unlockStage: 4,
    unlockSource: 'stage',
  },
  {
    id: 'frame_gold',
    category: 'badgeFrame',
    name: 'Viền vàng Đại thụ',
    description: 'Mở ở Cấp 5 — Đại thụ tri thức.',
    previewValue: 'ring-[3px] ring-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.55)]',
    unlockStage: 5,
    unlockSource: 'stage',
  },

  // Theme thẻ game (Card Themes)
  {
    id: 'theme_default',
    category: 'cardTheme',
    name: 'Sáng dịu',
    description: 'Giao diện thẻ mặc định.',
    previewValue: 'default',
    unlockSource: 'default',
  },
  {
    id: 'theme_slate',
    category: 'cardTheme',
    name: 'Đêm yên tĩnh',
    description: 'Theme tối nhẹ dễ tập trung (mở ở Cấp 4 hoặc từ rương).',
    previewValue: 'slate',
    unlockStage: 4,
    unlockSource: 'stage',
  },
  {
    id: 'theme_aurora',
    category: 'cardTheme',
    name: 'Cực quang xanh',
    description: 'Nhặt từ Rương thưởng hoặc vượt Boss cuối tuần.',
    previewValue: 'aurora',
    unlockSource: 'chest',
  },

  // Tem dán (Stickers)
  {
    id: 'sticker_none',
    category: 'sticker',
    name: 'Không dán',
    description: 'Để thẻ ghi nhớ thật tối giản.',
    previewValue: '',
    unlockSource: 'default',
  },
  {
    id: 'sticker_spark',
    category: 'sticker',
    name: 'Tia sao',
    description: 'Tem dán sáng lấp lánh trên thẻ nhớ và ảnh thành tích.',
    previewValue: '✨',
    unlockStage: 2,
    unlockSource: 'stage',
  },
  {
    id: 'sticker_leaf',
    category: 'sticker',
    name: 'Lá xanh',
    description: 'Tem dán tượng trưng cho sự bền bỉ.',
    previewValue: '🌿',
    unlockSource: 'chest',
  },
  {
    id: 'sticker_crown',
    category: 'sticker',
    name: 'Vương miện',
    description: 'Tem dán dành cho nhà vô địch.',
    previewValue: '👑',
    unlockStage: 5,
    unlockSource: 'stage',
  },
];

export const DEFAULT_COSMETICS: CosmeticsState = {
  unlockedIds: ['title_mam_moi', 'frame_default', 'theme_default', 'sticker_none'],
  equippedTitle: 'title_mam_moi',
  equippedFrame: 'frame_default',
  equippedCardTheme: 'theme_default',
  equippedSticker: 'sticker_none',
};

export const SECRET_TRAP_QUOTES: string[] = [
  'Bẫy siêu dị: Căn bậc hai $\\sqrt{A^2} = |A|$, quên trị tuyệt đối là mất ngay nửa điểm!',
  'Bẫy siêu dị: Trong câu ước quá khứ, luôn lùi thêm 1 thì (Past Perfect) chứ không dừng ở V2.',
  'Bẫy siêu dị: Mạch mắc song song giữ nguyên hiệu điện thế $U$, còn dòng điện $I$ mới cộng lại.',
  'Bẫy siêu dị: Biệt thức $\\Delta > 0$ có 2 nghiệm phân biệt; đừng quên kiểm tra điều kiện hệ số $a \\neq 0$!',
  'Bẫy siêu dị: Phân biệt ẩn dụ (tương đồng) và hoán dụ (gần gũi) — luôn xét quan hệ thực tế của hai hình ảnh.',
  'Bẫy siêu dị: Kim loại phản ứng với $H_2SO_4$ loãng không giải phóng $H_2$ nếu đứng sau Hidro trong dãy hoạt động.',
];

export const DAILY_MIX_MISSIONS: Array<{
  key: DailyMissionKey;
  title: string;
  actionLabel: string;
  route: string;
}> = [
  {
    key: 'flashcard',
    title: 'Thuộc 1 thẻ ghi nhớ',
    actionLabel: 'Mở thẻ nhớ',
    route: '/flashcards',
  },
  {
    key: 'trap',
    title: 'Chơi 1 thẻ Đúng hay Bẫy',
    actionLabel: 'Săn bẫy',
    route: '/games?tab=trap',
  },
  {
    key: 'speed',
    title: 'Hoàn thành 1 lượt 60s',
    actionLabel: 'Chơi 60s',
    route: '/games?tab=speed',
  },
];

export const DAILY_TRAP_CHEERS = [
  'Bắt trúng bẫy này rồi thì vào phòng thi yên tâm nhé!',
  'Nhớ kỹ lỗi này, thêm một bước chắc chắn tiến gần lớp 10.',
  'Cẩn thận một giây trong bài, tiết kiệm trọn vẹn điểm số!',
  'Mỗi bẫy nhận ra hôm nay là một câu ăn điểm ngày mai.',
  'Giỏi lắm! Đã lật tẩy thêm một lỗi sai kinh điển.',
];

export function getISOWeekKey(date = new Date()): string {
  const target = new Date(date.getTime());
  target.setHours(0, 0, 0, 0);
  const dayNum = (target.getDay() + 6) % 7;
  target.setDate(target.getDate() - dayNum + 3);
  const firstThursday = new Date(target.getFullYear(), 0, 4);
  const firstDayNum = (firstThursday.getDay() + 6) % 7;
  firstThursday.setDate(firstThursday.getDate() - firstDayNum + 3);
  const week = 1 + Math.round((target.getTime() - firstThursday.getTime()) / (7 * 86400000));
  return `${target.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

export function isWeekendDay(date = new Date()): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}

export function buildDefaultExtras(todayISO: string): GamificationExtras {
  return {
    schemaVersion: GAMIFICATION_SCHEMA_VERSION,
    cosmetics: { ...DEFAULT_COSMETICS, unlockedIds: [...DEFAULT_COSMETICS.unlockedIds] },
    openedChests: [],
    streakShield: {
      count: 0,
      maxCount: MAX_STREAK_SHIELDS,
      lastProtectedDate: '',
    },
    boss: {
      clearedWeeks: [],
      bestScore: 0,
      lastPlayedWeek: '',
    },
    dailyMix: {
      date: todayISO,
      completedKeys: [],
      claimed: false,
      totalCompletedDays: 0,
      lastCompletedDate: '',
    },
    lostSpeedCount: 0,
    recoveredAfterLoss: 0,
    secretTraps: [],
  };
}

export interface DerivedBadgeStatus {
  meta: BadgeMeta;
  unlocked: boolean;
  progress: number;
  target: number;
}

export interface DerivedGamificationStats {
  treeLevel: TreeLevelInfo;
  points: number;
  stoneCount: number;
  starCount: number;
  jarPercent: number;
  unlockedStageLevels: TreeStageLevel[];
  readyChestIds: string[];
  dailyMixDoneCount: number;
  dailyMixChestReady: boolean;
  bossWeekKey: string;
  bossOpenNow: boolean;
  bossClearedThisWeek: boolean;
  badgeStatuses: DerivedBadgeStatus[];
  breakthrough45Unlocked: boolean;
  equippedTitleMeta: CosmeticItem;
  equippedFrameMeta: CosmeticItem;
  equippedCardThemeMeta: CosmeticItem;
  equippedStickerMeta: CosmeticItem;
}

export function deriveStats(input: {
  treePoints: number;
  streak: StreakState;
  masteredFlashcardIds: string[];
  effortJar: EffortJarItem[];
  gameHighScores: GameHighScores;
  unlockedBadges: BadgeId[];
  extras: GamificationExtras;
}): DerivedGamificationStats {
  const treeLevel = computeTreeLevel(input.treePoints);
  const stoneCount = input.effortJar.filter((i) => i.status === 'stone').length;
  const starCount = input.effortJar.filter((i) => i.status === 'star').length;
  const totalJar = stoneCount + starCount;
  const jarPercent = totalJar > 0 ? Math.round((starCount / totalJar) * 100) : 0;

  const unlockedStageLevels = TREE_STAGES.filter((s) => input.treePoints >= s.minPoints).map(
    (s) => s.level
  );
  const openedSet = new Set(input.extras.openedChests.map((c) => c.chestId));
  const readyChestIds = TREE_STAGES.filter(
    (s) => input.treePoints >= s.minPoints && !openedSet.has(s.chestId)
  ).map((s) => s.chestId);

  const dailyMixChestReady =
    input.extras.dailyMix.totalCompletedDays >= 3 && !openedSet.has('chest_daily_mix_3');

  const bossWeekKey = getISOWeekKey();
  const bossOpenNow = isWeekendDay();
  const bossClearedThisWeek = input.extras.boss.clearedWeeks.includes(bossWeekKey);

  const badgeSet = new Set<BadgeId>(input.unlockedBadges);
  const wordleSubjectsCount = input.gameHighScores.wordleSubjects?.length ?? 0;
  const maxCombo = input.gameHighScores.speedMaxCombo ?? 0;

  const progressFor = (id: BadgeId): number => {
    switch (id) {
      case 'tho_san_bay_de':
        return Math.min(5, input.gameHighScores.trapHunterBest);
      case 'chien_than_7_ngay':
        return Math.min(7, input.streak.current);
      case 'bac_thay_the_ghi_nho':
        return Math.min(20, input.masteredFlashcardIds.length);
      case 'nguoi_go_loi':
        return Math.min(5, starCount);
      case 'phan_xa_thep':
        return Math.min(10, maxCombo);
      case 'chuyen_gia_go_bay':
        return Math.min(10, starCount);
      case 'tu_dien_song':
        return Math.min(3, wordleSubjectsCount);
      case 'tia_chop_ghep_cap':
        return typeof input.gameHighScores.matchBestSec === 'number' &&
          input.gameHighScores.matchBestSec > 0 &&
          input.gameHighScores.matchBestSec < 25
          ? 1
          : 0;
      case 'daily_mix_3_ngay':
        return Math.min(3, input.extras.dailyMix.totalCompletedDays);
      case 'cu_sang_som':
      case 'cu_dem_cham_chi':
      case 'hidden_midnight':
        return badgeSet.has(id) ? 1 : 0;
      case 'khong_bo_cuoc':
        return input.extras.recoveredAfterLoss >= 1 ? 1 : 0;
      case 'hidden_combo_15':
        return Math.min(15, maxCombo);
      case 'hidden_jar_100':
        return totalJar >= 5 && stoneCount === 0 ? 5 : Math.min(4, starCount);
    }
  };

  const badgeStatuses: DerivedBadgeStatus[] = BADGE_LIST.map((meta) => {
    const target = meta.target ?? 1;
    const unlocked = badgeSet.has(meta.id);
    const rawProgress = progressFor(meta.id);
    return {
      meta,
      unlocked,
      progress: unlocked ? target : Math.min(target, rawProgress),
      target,
    };
  });

  const findCosmetic = (id: string, fallbackId: string): CosmeticItem =>
    COSMETIC_ITEMS.find((c) => c.id === id) ??
    COSMETIC_ITEMS.find((c) => c.id === fallbackId) ??
    COSMETIC_ITEMS[0];

  return {
    treeLevel,
    points: input.treePoints,
    stoneCount,
    starCount,
    jarPercent,
    unlockedStageLevels,
    readyChestIds,
    dailyMixDoneCount: input.extras.dailyMix.completedKeys.length,
    dailyMixChestReady,
    bossWeekKey,
    bossOpenNow,
    bossClearedThisWeek,
    badgeStatuses,
    breakthrough45Unlocked: treeLevel.level >= 4,
    equippedTitleMeta: findCosmetic(input.extras.cosmetics.equippedTitle, 'title_mam_moi'),
    equippedFrameMeta: findCosmetic(input.extras.cosmetics.equippedFrame, 'frame_default'),
    equippedCardThemeMeta: findCosmetic(input.extras.cosmetics.equippedCardTheme, 'theme_default'),
    equippedStickerMeta: findCosmetic(input.extras.cosmetics.equippedSticker, 'sticker_none'),
  };
}
