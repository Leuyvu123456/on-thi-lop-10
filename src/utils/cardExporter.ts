import { TreeStageLevel } from '../types/knowledge';

export interface AchievementCardPayload {
  headline: string;
  subtitle?: string;
  studentName?: string;
  titleLabel?: string;
  scoreLabel: string;
  scoreValue: string;
  treeLevel: TreeStageLevel;
  treeName: string;
  treePoints: number;
  streakDays: number;
  highlightBadge?: string;
  stickerEmoji?: string;
  isDark?: boolean;
}

const STAGE_PALETTES: Record<
  TreeStageLevel,
  { from: string; to: string; accent: string; frame: string; watermark: string }
> = {
  1: { from: '#1E293B', to: '#0F172A', accent: '#38BDF8', frame: '#64748B', watermark: 'MẦM NHỎ' },
  2: { from: '#1E1B4B', to: '#0F172A', accent: '#818CF8', frame: '#6366F1', watermark: 'CÂY NON' },
  3: { from: '#064E3B', to: '#0F172A', accent: '#2DD4BF', frame: '#14B8A6', watermark: 'TÁN XANH' },
  4: { from: '#3B0764', to: '#0F172A', accent: '#F472B6', frame: '#EC4899', watermark: 'RA HOA' },
  5: { from: '#451A03', to: '#0F172A', accent: '#FBBF24', frame: '#F59E0B', watermark: 'ĐẠI THỤ TRI THỨC' },
};

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function renderAchievementCardDataUrl(payload: AchievementCardPayload): string {
  const width = 960;
  const height = 540;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const palette = STAGE_PALETTES[payload.treeLevel];

  // Nền gradient theo cấp Cây tri thức
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, palette.from);
  bgGrad.addColorStop(1, palette.to);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Vòng sáng trang trí
  const glow = ctx.createRadialGradient(width - 170, 120, 20, width - 170, 120, 320);
  glow.addColorStop(0, `${palette.accent}44`);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Watermark đặc biệt theo cấp cây (nổi bật nhất ở Cấp 5)
  ctx.save();
  ctx.translate(width / 2, height / 2 + 20);
  ctx.rotate(-0.18);
  ctx.font = '800 72px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = payload.treeLevel === 5 ? 'rgba(251,191,36,0.09)' : 'rgba(255,255,255,0.045)';
  ctx.fillText(palette.watermark, 0, 0);
  ctx.restore();

  // Viền khung thẻ theo cấp cây
  drawRoundRect(ctx, 26, 26, width - 52, height - 52, 28);
  ctx.strokeStyle = payload.treeLevel === 5 ? '#FBBF24' : `${palette.frame}99`;
  ctx.lineWidth = payload.treeLevel === 5 ? 4 : 2.5;
  ctx.stroke();

  // Logo & tên ứng dụng
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Ôn Thi 10', 64, 84);

  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = '500 18px "Be Vietnam Pro", system-ui, sans-serif';
  const dateText = new Date().toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  ctx.textAlign = 'right';
  ctx.fillText(dateText, width - 64, 82);

  // Tiêu đề thành tích
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = '700 20px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(payload.headline.toUpperCase(), 64, 150);

  // Tên học sinh + danh hiệu
  const nameLine = payload.studentName?.trim() || 'Học viên Ôn Thi 10';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 40px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(
    payload.stickerEmoji ? `${nameLine} ${payload.stickerEmoji}` : nameLine,
    64,
    205
  );

  if (payload.titleLabel) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '600 20px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(`Danh hiệu: ${payload.titleLabel}`, 64, 244);
  } else if (payload.subtitle) {
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.font = '500 20px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(payload.subtitle, 64, 244);
  }

  // Khối điểm nổi bật bên phải
  drawRoundRect(ctx, width - 300, 140, 236, 148, 22);
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  ctx.fill();
  ctx.strokeStyle = `${palette.accent}AA`;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = '600 17px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(payload.scoreLabel, width - 182, 186);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 54px "JetBrains Mono", monospace';
  ctx.fillText(payload.scoreValue, width - 182, 250);

  // 3 ô chỉ số dưới cùng
  const stats = [
    { label: 'CÂY TRI THỨC', value: `Cấp ${payload.treeLevel} · ${payload.treeName}` },
    { label: 'ĐIỂM TÍCH LŨY', value: `${payload.treePoints} điểm` },
    { label: 'CHUỖI HỌC', value: `${payload.streakDays} ngày` },
  ];

  const boxGap = 20;
  const boxW = (width - 128 - boxGap * 2) / 3;
  const boxY = 330;
  stats.forEach((item, idx) => {
    const x = 64 + idx * (boxW + boxGap);
    drawRoundRect(ctx, x, boxY, boxW, 92, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.font = '600 14px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(item.label, x + 20, boxY + 34);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 22px "Be Vietnam Pro", system-ui, sans-serif';
    ctx.fillText(item.value, x + 20, boxY + 68);
  });

  // Huy hiệu nổi bật ở dòng chân trang
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.accent;
  ctx.font = '600 19px "Be Vietnam Pro", system-ui, sans-serif';
  if (payload.highlightBadge) {
    ctx.fillText(`★ Huy hiệu nổi bật: ${payload.highlightBadge}`, 64, 472);
  } else {
    ctx.fillText('★ Kiên trì mỗi ngày, tự tin bước vào lớp 10!', 64, 472);
  }

  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.font = '500 16px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('Cấp độ càng cao, khung thẻ càng rực rỡ', width - 64, 472);

  return canvas.toDataURL('image/png');
}

export function downloadDataUrlPng(dataUrl: string, filename: string): void {
  if (!dataUrl) return;
  const anchor = document.createElement('a');
  anchor.href = dataUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
