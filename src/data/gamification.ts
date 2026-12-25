import { BadgeId, BadgeMeta, TreeLevelInfo } from '../types/knowledge';

export const TREE_STAGES: Array<{
  level: 1 | 2 | 3 | 4 | 5;
  name: string;
  description: string;
  minPoints: number;
}> = [
  {
    level: 1,
    name: 'Hạt mầm',
    description: 'Khởi đầu hành trình, gieo từng kiến thức nhỏ mỗi ngày.',
    minPoints: 0,
  },
  {
    level: 2,
    name: 'Cây non',
    description: 'Đã bắt nhịp tốt, chồi kiến thức đang vươn lên.',
    minPoints: 60,
  },
  {
    level: 3,
    name: 'Cây xanh',
    description: 'Tán lá xum xuê, nền tảng lớp 6–9 ngày càng vững.',
    minPoints: 180,
  },
  {
    level: 4,
    name: 'Ra hoa',
    description: 'Kiến thức kết nụ rực rỡ, sẵn sàng chinh phục đề thi.',
    minPoints: 360,
  },
  {
    level: 5,
    name: 'Cây cổ thụ',
    description: 'Vững vàng trước mọi dạng đề thi tuyển sinh vào lớp 10.',
    minPoints: 650,
  },
];

export function computeTreeLevel(points: number): TreeLevelInfo {
  const safePts = Math.max(0, Math.floor(points));
  let currentStage = TREE_STAGES[0];
  let nextStage: (typeof TREE_STAGES)[number] | null = TREE_STAGES[1];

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
    id: 'cu_dem_cham_chi',
    name: 'Cú đêm chăm chỉ',
    description: 'Kiên trì ôn bài sau 21 giờ hoặc trước 5 giờ sáng.',
    conditionLabel: 'Học bài khung 21h – 5h',
    accentColor: '#6366F1',
  },
  {
    id: 'tho_san_bay_de',
    name: 'Thợ săn bẫy đề',
    description: 'Nhận diện chính xác các bẫy đề thường gặp trong bài thi.',
    conditionLabel: 'Đạt ≥ 5 điểm Đúng hay Bẫy hoặc mở Bẫy hôm nay',
    accentColor: '#E11D48',
  },
  {
    id: 'chien_than_7_ngay',
    name: 'Chiến thần 7 ngày',
    description: 'Duy trì nhịp học liên tiếp không đứt quãng suốt 1 tuần.',
    conditionLabel: 'Chuỗi học đạt 7 ngày',
    accentColor: '#D97706',
  },
  {
    id: 'bac_thay_the_ghi_nho',
    name: 'Bậc thầy Thẻ ghi nhớ',
    description: 'Thuộc làu các thẻ công thức, quy tắc và mẹo nhớ nhanh.',
    conditionLabel: 'Thuộc từ 20 thẻ ghi nhớ trở lên',
    accentColor: '#0D9488',
  },
  {
    id: 'nguoi_go_loi',
    name: 'Người gỡ lỗi',
    description: 'Biến các viên đá lỗi sai trong hũ thành ngôi sao sáng.',
    conditionLabel: 'Gỡ đúng 5 câu trong Hũ nỗ lực',
    accentColor: '#2563EB',
  },
];

export const BADGE_MAP: Record<BadgeId, BadgeMeta> = BADGE_LIST.reduce(
  (acc, badge) => {
    acc[badge.id] = badge;
    return acc;
  },
  {} as Record<BadgeId, BadgeMeta>
);

export const DAILY_TRAP_CHEERS = [
  'Bắt trúng bẫy này rồi thì vào phòng thi yên tâm nhé!',
  'Nhớ kỹ lỗi này, thêm một bước chắc chắn tiến gần lớp 10.',
  'Cẩn thận một giây trong bài, tiết kiệm trọn vẹn điểm số!',
  'Mỗi bẫy nhận ra hôm nay là một câu ăn điểm ngày mai.',
  'Giỏi lắm! Đã lật tẩy thêm một lỗi sai kinh điển.',
];
