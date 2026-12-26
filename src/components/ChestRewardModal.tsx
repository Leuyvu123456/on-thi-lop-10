import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Crown,
  Palette,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Star,
  X,
} from 'lucide-react';
import { COSMETIC_ITEMS } from '../data/gamification';
import { ChestRewardRecord, CosmeticItem } from '../types/knowledge';
import { MathMarkdown } from './MathMarkdown';

interface ChestRewardModalProps {
  reward: ChestRewardRecord | null;
  fallbackTrapQuote?: string;
  onClose: () => void;
}

function resolveCosmeticFromReward(reward: ChestRewardRecord): CosmeticItem | undefined {
  if (reward.cosmeticId) {
    return COSMETIC_ITEMS.find((c) => c.id === reward.cosmeticId);
  }
  const cleaned = reward.rewardLabel.replace(/^Mở vật phẩm:\s*/i, '').trim().toLowerCase();
  return COSMETIC_ITEMS.find((c) => c.name.toLowerCase() === cleaned);
}

function TreasureChestIcon({ opening }: { opening: boolean }) {
  return (
    <svg
      viewBox="0 0 120 100"
      className="w-28 h-24 drop-shadow-[0_10px_24px_rgba(245,158,11,0.45)]"
      aria-hidden="true"
    >
      {/* Thân rương */}
      <rect x="16" y="42" width="88" height="46" rx="10" fill="#B45309" stroke="#FCD34D" strokeWidth="4" />
      <rect x="22" y="48" width="76" height="34" rx="6" fill="#92400E" />
      {/* Đai vàng dọc */}
      <rect x="34" y="42" width="10" height="46" fill="#FBBF24" />
      <rect x="76" y="42" width="10" height="46" fill="#FBBF24" />
      {/* Nắp rương */}
      <g
        style={{
          transformOrigin: '60px 42px',
          transform: opening ? 'translateY(-10px) rotate(-8deg)' : 'translateY(0) rotate(0)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <path
          d="M14 42 C14 20, 32 10, 60 10 C88 10, 106 20, 106 42 Z"
          fill="#D97706"
          stroke="#FDE68A"
          strokeWidth="4"
        />
        <path d="M34 14 L44 12 L44 42 L34 42 Z" fill="#FBBF24" />
        <path d="M76 12 L86 14 L86 42 L76 42 Z" fill="#FBBF24" />
        <ellipse cx="48" cy="23" rx="12" ry="4" fill="rgba(255,255,255,0.28)" />
      </g>
      {/* Ổ khóa */}
      <rect x="51" y="44" width="18" height="22" rx="5" fill="#FDE047" stroke="#92400E" strokeWidth="2.5" />
      <circle cx="60" cy="53" r="3.2" fill="#78350F" />
      <rect x="58.5" y="55" width="3" height="5" rx="1" fill="#78350F" />
    </svg>
  );
}

function RewardItemVisual({
  reward,
  cosmetic,
}: {
  reward: ChestRewardRecord;
  cosmetic?: CosmeticItem;
}) {
  if (reward.rewardType === 'points') {
    return (
      <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 via-teal-500 to-amber-400 shadow-[0_12px_32px_rgba(16,185,129,0.4)] flex items-center justify-center text-white">
          <Sprout className="w-11 h-11 drop-shadow" />
        </div>
        <span className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full bg-amber-400 text-[#451A03] font-mono font-extrabold text-xs shadow-md flex items-center gap-0.5">
          <Star className="w-3 h-3 fill-current" />
          +15
        </span>
      </div>
    );
  }

  if (reward.rewardType === 'shield') {
    return (
      <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 shadow-[0_12px_32px_rgba(14,165,233,0.45)] flex items-center justify-center text-white">
          <ShieldCheck className="w-11 h-11 drop-shadow" />
        </div>
        <span className="absolute -top-1 -right-1 px-2 py-0.5 rounded-full bg-white text-sky-700 font-mono font-extrabold text-xs shadow-md">
          +1
        </span>
      </div>
    );
  }

  if (reward.rewardType === 'cosmetic') {
    if (cosmetic?.category === 'sticker' && cosmetic.previewValue) {
      return (
        <div className="w-22 h-22 mx-auto rounded-3xl bg-gradient-to-br from-amber-300 via-orange-400 to-pink-500 shadow-[0_12px_32px_rgba(245,158,11,0.4)] flex items-center justify-center">
          <span className="text-5xl leading-none drop-shadow">{cosmetic.previewValue}</span>
        </div>
      );
    }
    if (cosmetic?.category === 'cardTheme') {
      const swatch =
        cosmetic.previewValue === 'aurora'
          ? 'from-[#4F46E5] via-[#06B6D4] to-[#14B8A6]'
          : cosmetic.previewValue === 'slate'
          ? 'from-slate-700 via-slate-800 to-slate-950'
          : 'from-indigo-400 to-sky-400';
      return (
        <div
          className={`w-22 h-22 mx-auto rounded-3xl bg-gradient-to-br ${swatch} border-2 border-white/60 shadow-[0_12px_32px_rgba(79,70,229,0.45)] flex items-center justify-center text-white`}
        >
          <Palette className="w-10 h-10 drop-shadow" />
        </div>
      );
    }
    if (cosmetic?.category === 'badgeFrame') {
      return (
        <div className="w-22 h-22 mx-auto rounded-3xl bg-slate-900 flex items-center justify-center shadow-xl">
          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] flex items-center justify-center text-white font-bold text-xl ${cosmetic.previewValue}`}
          >
            ★
          </div>
        </div>
      );
    }
    return (
      <div className="w-22 h-22 mx-auto rounded-3xl bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-500 shadow-[0_12px_32px_rgba(139,92,246,0.45)] flex items-center justify-center text-white">
        <Crown className="w-11 h-11 drop-shadow" />
      </div>
    );
  }

  return (
    <div className="w-22 h-22 mx-auto rounded-3xl bg-gradient-to-br from-rose-500 via-orange-500 to-amber-500 shadow-[0_12px_32px_rgba(244,63,94,0.42)] flex items-center justify-center text-white">
      <ShieldAlert className="w-11 h-11 drop-shadow" />
    </div>
  );
}

const SPARKLE_PARTICLES = [
  { x: -82, y: -56, delay: 0.02, color: '#FDE047', size: 10 },
  { x: 86, y: -48, delay: 0.06, color: '#38BDF8', size: 9 },
  { x: -96, y: 8, delay: 0.08, color: '#F472B6', size: 8 },
  { x: 96, y: 14, delay: 0.04, color: '#34D399', size: 10 },
  { x: -58, y: -86, delay: 0.1, color: '#FBBF24', size: 7 },
  { x: 60, y: -82, delay: 0.05, color: '#A78BFA', size: 8 },
  { x: -64, y: 58, delay: 0.07, color: '#60A5FA', size: 7 },
  { x: 68, y: 54, delay: 0.09, color: '#FDE68A', size: 9 },
];

export function ChestRewardModal({
  reward,
  fallbackTrapQuote,
  onClose,
}: ChestRewardModalProps) {
  const [phase, setPhase] = useState<'opening' | 'revealed'>('opening');

  const cosmetic = useMemo(
    () => (reward ? resolveCosmeticFromReward(reward) : undefined),
    [reward]
  );

  const trapQuote = reward?.trapQuote ?? fallbackTrapQuote;

  useEffect(() => {
    if (!reward) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      setPhase('revealed');
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    setPhase('opening');
    const timer = window.setTimeout(() => {
      setPhase('revealed');
      confetti({
        particleCount: 95,
        spread: 85,
        origin: { y: 0.52 },
        zIndex: 130,
      });
    }, 950);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [reward]);

  useEffect(() => {
    if (!reward) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reward, onClose]);

  if (typeof document === 'undefined') return null;

  const badgeText =
    reward?.rewardType === 'points'
      ? 'Điểm Cây tri thức'
      : reward?.rewardType === 'shield'
      ? 'Khiên giữ chuỗi'
      : reward?.rewardType === 'cosmetic'
      ? 'Vật phẩm mới'
      : 'Câu bẫy siêu dị';

  const helperText =
    reward?.rewardType === 'points'
      ? 'Đã cộng thẳng vào Cây tri thức của bạn!'
      : reward?.rewardType === 'shield'
      ? 'Tự động bảo vệ chuỗi học nếu lỡ nghỉ 1 ngày.'
      : reward?.rewardType === 'cosmetic'
      ? cosmetic?.description || 'Đã thêm vào Tủ đồ cá nhân hóa.'
      : 'Đã lưu vào bộ sưu tập câu bẫy bên dưới.';

  return createPortal(
    <AnimatePresence>
      {reward && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Mở rương thưởng"
        >
          {/* Lớp nền mờ phủ kín 100% màn hình (ngoài containing block của main) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            onClick={() => {
              if (phase === 'revealed') onClose();
              else setPhase('revealed');
            }}
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-md"
          />

          {/* Tia sáng quay phía sau */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: phase === 'opening' ? 0.55 : 0.72,
              scale: phase === 'opening' ? 1 : 1.15,
              rotate: 360,
            }}
            transition={{
              opacity: { duration: 0.35 },
              scale: { duration: 0.45 },
              rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
            }}
            className="pointer-events-none fixed w-[460px] h-[460px] sm:w-[560px] sm:h-[560px] rounded-full opacity-60"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(251,191,36,0.34) 20deg, transparent 42deg, transparent 90deg, rgba(56,189,248,0.28) 112deg, transparent 134deg, transparent 180deg, rgba(251,191,36,0.34) 202deg, transparent 224deg, transparent 270deg, rgba(244,114,182,0.26) 292deg, transparent 314deg)',
            }}
          />

          {phase === 'opening' ? (
            /* PHA 1: Rương rung lắc lấy đà mở nắp */
            <motion.button
              key="opening"
              type="button"
              onClick={() => setPhase('revealed')}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.25 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 flex flex-col items-center gap-4 text-center cursor-pointer focus:outline-none"
            >
              <motion.div
                animate={{
                  rotate: [0, -8, 8, -12, 12, -10, 10, 0],
                  y: [0, -4, 0, -10, 0, -14, -6],
                  scale: [1, 1.04, 1.02, 1.09, 1.06, 1.15, 1.18],
                }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              >
                <TreasureChestIcon opening />
              </motion.div>
              <div className="space-y-1">
                <p className="text-lg font-extrabold text-amber-200 tracking-wide drop-shadow">
                  Đang mở rương thưởng...
                </p>
                <p className="text-xs text-white/75">Chạm để mở nhanh</p>
              </div>
            </motion.button>
          ) : (
            /* PHA 2: Bùng sáng & hiện thẻ phần thưởng kèm icon vật phẩm */
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.72, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 22 }}
              className="relative z-10 w-full max-w-sm rounded-3xl bg-white dark:bg-[#131A2A] border border-amber-300/80 dark:border-amber-400/50 p-6 text-center space-y-4 shadow-[0_24px_80px_rgba(0,0,0,0.45)] overflow-visible"
            >
              {/* Vòng sóng ánh sáng bùng ra */}
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0.85, scale: 0.45 }}
                animate={{ opacity: 0, scale: 2.1 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                className="pointer-events-none absolute left-1/2 top-14 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full border-4 border-amber-300"
              />

              {/* Hạt lấp lánh bay xung quanh icon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-14 -translate-x-1/2 -translate-y-1/2"
              >
                {SPARKLE_PARTICLES.map((p, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ x: 0, y: 0, opacity: 1, scale: 0.4 }}
                    animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.15 }}
                    transition={{ duration: 0.75, delay: p.delay, ease: 'easeOut' }}
                    className="absolute rounded-full"
                    style={{
                      width: p.size,
                      height: p.size,
                      backgroundColor: p.color,
                      marginLeft: -p.size / 2,
                      marginTop: -p.size / 2,
                    }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng"
                className="absolute right-3 top-3 p-1.5 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <motion.div
                initial={{ scale: 0.5, rotate: -14 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.04 }}
                className="pt-1"
              >
                <RewardItemVisual reward={reward} cosmetic={cosmetic} />
              </motion.div>

              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-[11px] font-bold uppercase tracking-wide">
                  <Sparkles className="w-3 h-3" />
                  <span>{badgeText}</span>
                </span>
                <h3 className="text-xl font-extrabold text-[#111827] dark:text-white leading-snug">
                  {reward.rewardLabel}
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{helperText}</p>
              </div>

              {reward.rewardType === 'trap' && trapQuote && (
                <div className="rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 p-3 text-xs text-left text-[#1F2937] dark:text-[#FDE68A]">
                  <MathMarkdown content={trapQuote} />
                </div>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={onClose}
                className="w-full min-h-[46px] rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#0D9488] hover:brightness-110 text-white text-sm font-bold shadow-md cursor-pointer transition"
              >
                Nhận thưởng
              </motion.button>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
