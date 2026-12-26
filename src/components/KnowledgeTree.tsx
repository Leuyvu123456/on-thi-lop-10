import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { TreeLevelInfo } from '../types/knowledge';

interface KnowledgeTreeProps {
  levelInfo: TreeLevelInfo;
  points: number;
  compact?: boolean;
  showPathLink?: boolean;
}

export function KnowledgeTree({
  levelInfo,
  points,
  compact = false,
  showPathLink = false,
}: KnowledgeTreeProps) {
  const { level, name, description, nextPoints, progressPercent } = levelInfo;

  return (
    <div
      className={`rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 ${
        compact ? 'p-4' : 'p-6'
      } flex items-center gap-4`}
    >
      <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#EEF2FF] dark:bg-white/5 flex items-center justify-center overflow-hidden">
        <motion.svg
          viewBox="0 0 100 100"
          className="w-16 h-16 sm:w-20 sm:h-20 origin-bottom"
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          {/* Mặt đất */}
          <ellipse cx="50" cy="86" rx="28" ry="6" fill="#D1FAE5" className="dark:fill-emerald-950/80" />
          <path d="M26 86 Q50 80 74 86" fill="#A7F3D0" className="dark:fill-emerald-900/80" />

          {/* Cấp 1: Hạt mầm */}
          {level === 1 && (
            <g>
              <ellipse cx="50" cy="80" rx="8" ry="5" fill="#92400E" />
              <path d="M50 78 Q50 66 50 60" stroke="#16A34A" strokeWidth="3.5" strokeLinecap="round" fill="none" />
              <path d="M50 64 Q40 58 42 50 Q50 54 50 64Z" fill="#22C55E" />
              <path d="M50 62 Q60 56 58 48 Q50 52 50 62Z" fill="#4ADE80" />
            </g>
          )}

          {/* Cấp 2: Cây non */}
          {level === 2 && (
            <g>
              <path d="M50 84 Q49 62 50 48" stroke="#78350F" strokeWidth="5" strokeLinecap="round" fill="none" />
              <path d="M50 62 Q34 54 32 42 Q46 46 50 60Z" fill="#22C55E" />
              <path d="M50 56 Q66 48 68 36 Q54 40 50 54Z" fill="#16A34A" />
              <circle cx="50" cy="40" r="14" fill="#4ADE80" />
            </g>
          )}

          {/* Cấp 3: Cây xanh */}
          {level === 3 && (
            <g>
              <path d="M50 85 L48 52 L52 52 L54 85 Z" fill="#78350F" />
              <path d="M50 60 L38 48" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
              <path d="M50 58 L62 46" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
              <circle cx="50" cy="36" r="20" fill="#16A34A" />
              <circle cx="34" cy="45" r="13" fill="#22C55E" />
              <circle cx="66" cy="45" r="13" fill="#22C55E" />
              <circle cx="50" cy="28" r="11" fill="#4ADE80" />
            </g>
          )}

          {/* Cấp 4: Ra hoa */}
          {level === 4 && (
            <g>
              <path d="M46 85 L48 50 L52 50 L55 85 Z" fill="#78350F" />
              <path d="M50 58 L36 46" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M50 56 L64 44" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
              <circle cx="50" cy="34" r="22" fill="#15803D" />
              <circle cx="32" cy="44" r="14" fill="#22C55E" />
              <circle cx="68" cy="44" r="14" fill="#22C55E" />
              <circle cx="50" cy="24" r="12" fill="#4ADE80" />
              {/* Nụ hoa hồng */}
              <circle cx="38" cy="32" r="3.8" fill="#FB7185" />
              <circle cx="61" cy="29" r="3.8" fill="#FDA4AF" />
              <circle cx="51" cy="42" r="3.5" fill="#FDE047" />
              <circle cx="29" cy="45" r="3.2" fill="#FDA4AF" />
              <circle cx="69" cy="42" r="3.2" fill="#FB7185" />
            </g>
          )}

          {/* Cấp 5: Cây cổ thụ */}
          {level === 5 && (
            <g>
              <path d="M41 86 Q45 64 46 46 L54 46 Q56 64 60 86 Z" fill="#78350F" />
              <path d="M48 54 L28 40" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
              <path d="M52 52 L72 38" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
              <circle cx="50" cy="30" r="24" fill="#15803D" />
              <circle cx="27" cy="41" r="16" fill="#16A34A" />
              <circle cx="73" cy="41" r="16" fill="#16A34A" />
              <circle cx="38" cy="22" r="13" fill="#22C55E" />
              <circle cx="62" cy="22" r="13" fill="#22C55E" />
              <circle cx="50" cy="20" r="11" fill="#4ADE80" />
              {/* Quả vàng & hoa sáng */}
              <circle cx="33" cy="38" r="4" fill="#FBBF24" />
              <circle cx="66" cy="36" r="4" fill="#FBBF24" />
              <circle cx="50" cy="31" r="4.2" fill="#F59E0B" />
              <circle cx="42" cy="21" r="3" fill="#FB7185" />
              <circle cx="60" cy="20" r="3" fill="#FDA4AF" />
            </g>
          )}
        </motion.svg>
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#0D9488] dark:text-teal-400">
              Cây tri thức · Cấp {level}/5
            </p>
            <h3 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white truncate">
              {name}
            </h3>
          </div>
          <span className="font-mono tabular-nums text-xs sm:text-sm font-semibold px-2.5 py-1 rounded-lg bg-[#F3F4F6] dark:bg-white/10 text-[#111827] dark:text-white shrink-0">
            {points} điểm
          </span>
        </div>

        {!compact && (
          <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
            {description}
          </p>
        )}

        <div className="space-y-1">
          <div className="h-2 w-full rounded-full bg-[#ECFDF5] dark:bg-white/10 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-[#10B981]"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
            <span>{progressPercent}% chặng này</span>
            <span>{nextPoints !== null ? `Cần ${nextPoints} điểm lên cấp` : 'Đạt cấp tối đa'}</span>
          </div>
        </div>

        {showPathLink && (
          <Link
            to="/path"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8] hover:underline pt-0.5"
          >
            <span>Lộ trình &amp; Huy hiệu</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
