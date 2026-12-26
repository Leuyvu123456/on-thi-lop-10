import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Award,
  Check,
  CheckCircle2,
  Crown,
  Flame,
  Gift,
  Lock,
  Map as MapIcon,
  Palette,
  ScrollText,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Shirt,
  Sparkles,
  Sprout,
  Swords,
  Trash2,
  Trophy,
} from 'lucide-react';
import { SUBJECTS } from '../data';
import {
  COSMETIC_ITEMS,
  STREAK_SHIELD_COST_POINTS,
  TREE_STAGES,
} from '../data/gamification';
import { useApp } from '../context/AppContext';
import { ChestRewardRecord, CosmeticCategory } from '../types/knowledge';
import { MathMarkdown } from '../components/MathMarkdown';
import { ChestRewardModal } from '../components/ChestRewardModal';

type BadgeFilter = 'all' | 'unlocked' | 'upcoming' | 'hidden';

const CATEGORY_LABELS: Record<CosmeticCategory, string> = {
  title: 'Danh hiệu',
  badgeFrame: 'Khung avatar',
  cardTheme: 'Theme thẻ trò chơi',
  sticker: 'Tem dán',
};

function formatDateTimeShort(iso: string): string {
  try {
    return new Date(iso).toLocaleString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
    });
  } catch {
    return '';
  }
}

export function PathPage() {
  const {
    settings,
    streak,
    treePoints,
    extras,
    derived,
    openChest,
    buyStreakShield,
    equipCosmetic,
    trapLogs,
    clearTrapLogs,
    openShareCard,
  } = useApp();

  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>('all');
  const [rewardModal, setRewardModal] = useState<ChestRewardRecord | null>(null);
  const [confirmClearLog, setConfirmClearLog] = useState(false);

  const openedChestMap = useMemo(() => {
    const map = new Map<string, ChestRewardRecord>();
    for (const c of extras.openedChests) {
      map.set(c.chestId, c);
    }
    return map;
  }, [extras.openedChests]);

  const unlockedCosmeticSet = useMemo(
    () => new Set(extras.cosmetics.unlockedIds),
    [extras.cosmetics.unlockedIds]
  );

  const filteredBadges = useMemo(() => {
    return derived.badgeStatuses.filter((item) => {
      if (badgeFilter === 'unlocked') return item.unlocked;
      if (badgeFilter === 'upcoming') return !item.unlocked && !item.meta.hidden;
      if (badgeFilter === 'hidden') return Boolean(item.meta.hidden);
      return true;
    });
  }, [derived.badgeStatuses, badgeFilter]);

  const unlockedBadgeCount = derived.badgeStatuses.filter((b) => b.unlocked).length;
  const studentInitial = (settings.studentName?.trim()?.[0] || 'H').toUpperCase();
  const dailyMixProgress = Math.min(3, extras.dailyMix.totalCompletedDays);
  const dailyMixChestOpened = openedChestMap.has('chest_daily_mix_3');

  const handleOpenChest = (chestId: string) => {
    const reward = openChest(chestId);
    if (reward) {
      setRewardModal(reward);
    }
  };

  const renderOpenedChestIcon = (record: ChestRewardRecord) => {
    if (record.rewardType === 'points') {
      return <Sprout className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
    }
    if (record.rewardType === 'shield') {
      return <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />;
    }
    if (record.rewardType === 'trap') {
      return <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />;
    }
    const item =
      (record.cosmeticId && COSMETIC_ITEMS.find((c) => c.id === record.cosmeticId)) ||
      COSMETIC_ITEMS.find(
        (c) =>
          c.name.toLowerCase() ===
          record.rewardLabel.replace(/^Mở vật phẩm:\s*/i, '').trim().toLowerCase()
      );
    if (item?.category === 'sticker' && item.previewValue) {
      return (
        <span className="text-base leading-none shrink-0" aria-hidden="true">
          {item.previewValue}
        </span>
      );
    }
    if (item?.category === 'cardTheme') {
      return <Palette className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />;
    }
    return <Crown className="w-4 h-4 text-amber-500 shrink-0" />;
  };

  const handleShareLevelCard = () => {
    const latestBadge = derived.badgeStatuses.find((b) => b.unlocked)?.meta.name;
    openShareCard({
      headline: `Cấp ${derived.treeLevel.level} — ${derived.treeLevel.name}`,
      subtitle: `${unlockedBadgeCount}/${derived.badgeStatuses.length} huy hiệu đã mở`,
      studentName: settings.studentName || 'Học viên Ôn Thi 10',
      titleLabel: derived.equippedTitleMeta.name,
      scoreLabel: 'Điểm tích lũy',
      scoreValue: `${treePoints}đ`,
      treeLevel: derived.treeLevel.level,
      treeName: derived.treeLevel.name,
      treePoints,
      streakDays: streak.current,
      highlightBadge: latestBadge,
      stickerEmoji: derived.equippedStickerMeta.previewValue || undefined,
      isDark: settings.theme === 'dark',
    });
  };

  const getEquippedId = (cat: CosmeticCategory) => {
    if (cat === 'title') return extras.cosmetics.equippedTitle;
    if (cat === 'badgeFrame') return extras.cosmetics.equippedFrame;
    if (cat === 'cardTheme') return extras.cosmetics.equippedCardTheme;
    return extras.cosmetics.equippedSticker;
  };

  return (
    <div className="space-y-6">
      {/* Header + Hồ sơ + Khiên giữ chuỗi */}
      <section className="rounded-3xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div className="relative shrink-0">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] text-white font-bold text-2xl flex items-center justify-center ${derived.equippedFrameMeta.previewValue}`}
              >
                {studentInitial}
              </div>
              {derived.equippedStickerMeta.previewValue && (
                <span
                  className="absolute -top-2 -right-2 text-lg leading-none drop-shadow-sm"
                  aria-hidden="true"
                >
                  {derived.equippedStickerMeta.previewValue}
                </span>
              )}
            </div>

            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827] dark:text-white flex items-center gap-2">
                  <MapIcon className="w-5 h-5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
                  <span>Lộ trình &amp; Huy hiệu</span>
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8]">
                <span className="font-semibold text-[#111827] dark:text-white">
                  {settings.studentName || 'Bạn học'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
                  {derived.equippedTitleMeta.name}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums font-semibold text-[#0D9488] dark:text-teal-400">
                  Cấp {derived.treeLevel.level} ({treePoints}đ)
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280] dark:text-[#94A3B8] pt-0.5">
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Flame className="w-3.5 h-3.5 text-[#D97706]" />
                  <span>Chuỗi {streak.current} ngày</span>
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Award className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8]" />
                  <span>
                    {unlockedBadgeCount}/{derived.badgeStatuses.length} huy hiệu
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Cụm Khiên giữ chuỗi + Xuất ảnh thành tích */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <div className="rounded-2xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 px-4 py-2.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-sky-500 shrink-0" />
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#111827] dark:text-white">
                    Khiên giữ chuỗi
                  </p>
                  <p className="text-[11px] text-[#6B7280] dark:text-[#94A3B8] font-mono tabular-nums">
                    {extras.streakShield.count}/{extras.streakShield.maxCount} khiên
                  </p>
                </div>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                disabled={
                  extras.streakShield.count >= extras.streakShield.maxCount ||
                  treePoints < STREAK_SHIELD_COST_POINTS
                }
                onClick={buyStreakShield}
                className="min-h-[36px] px-3 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                {extras.streakShield.count >= extras.streakShield.maxCount
                  ? 'Đã đầy'
                  : `Mua (${STREAK_SHIELD_COST_POINTS}đ)`}
              </motion.button>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleShareLevelCard}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-2xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>Xuất ảnh thành tích</span>
            </motion.button>
          </div>
        </div>
      </section>

      {/* Rương Daily Mix 3 ngày */}
      <section className="rounded-2xl bg-gradient-to-r from-[#EEF2FF] via-white to-[#F0FDFA] dark:from-[#1E293B] dark:via-[#131A2A] dark:to-[#0F172A] border border-[#C7D2FE] dark:border-indigo-500/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
            <Gift className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h2 className="text-sm sm:text-base font-bold text-[#111827] dark:text-white">
              Rương chăm chỉ Daily Mix ({dailyMixProgress}/3 ngày)
            </h2>
            <p className="text-xs text-[#4B5563] dark:text-[#94A3B8]">
              Hoàn thành đủ 3 nhiệm vụ ngắn mỗi ngày trong 3 ngày để mở thưởng ngẫu nhiên.
            </p>
          </div>
        </div>

        {dailyMixChestOpened ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
            <CheckCircle2 className="w-4 h-4" />
            <span>Đã mở rương</span>
          </span>
        ) : derived.dailyMixChestReady ? (
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => handleOpenChest('chest_daily_mix_3')}
            className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            <Gift className="w-4 h-4" />
            <span>Mở rương ngay</span>
          </motion.button>
        ) : (
          <Link
            to="/"
            className="inline-flex items-center justify-center min-h-[38px] px-3.5 rounded-xl border border-[#C7D2FE] dark:border-white/15 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:bg-white/60 dark:hover:bg-white/5 whitespace-nowrap shrink-0"
          >
            Xem Daily Mix →
          </Link>
        )}
      </section>

      {/* TRỤC DỌC 5 CHẶNG (Duolingo Path Style, gọn gàng không zic-zac dài) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white">
            Trục hành trình 5 chặng
          </h2>
          <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            Chặng hiện tại: Cấp {derived.treeLevel.level}/5
          </span>
        </div>

        <div className="relative space-y-4 pl-10 sm:pl-14">
          {/* Đường trục dọc kết nối 5 chặng */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] sm:left-[26px] top-6 bottom-6 w-[3px] rounded-full bg-[#E5E7EB] dark:bg-white/10"
          />

          {TREE_STAGES.map((stage) => {
            const unlocked = treePoints >= stage.minPoints;
            const isCurrent = derived.treeLevel.level === stage.level;
            const chestRecord = openedChestMap.get(stage.chestId);
            const chestReady = unlocked && !chestRecord;
            const showBossNode = stage.level === 3 || stage.level === 5;
            const trapRoute =
              stage.trapSubject === 'all'
                ? '/games?tab=trap'
                : `/games?tab=trap&subject=${stage.trapSubject}`;

            return (
              <div key={stage.level} className="relative">
                {/* Node tròn trên trục dọc */}
                <div
                  className={`absolute -left-10 sm:-left-14 top-5 w-9 h-9 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center font-mono font-bold text-sm sm:text-base border-2 transition-transform ${
                    unlocked
                      ? 'text-white border-white dark:border-[#0B0F19] shadow-md'
                      : 'bg-[#F3F4F6] dark:bg-[#1E293B] text-[#9CA3AF] border-[#E5E7EB] dark:border-white/10'
                  } ${isCurrent ? 'scale-105 ring-4 ring-[#4F46E5]/20' : ''}`}
                  style={unlocked ? { backgroundColor: stage.accentColor } : undefined}
                >
                  {unlocked ? stage.level : <Lock className="w-4 h-4" />}
                </div>

                {/* Thẻ nội dung chặng */}
                <div
                  className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition-colors ${
                    isCurrent
                      ? 'bg-white dark:bg-[#131A2A] border-[#4F46E5]/60 shadow-sm'
                      : unlocked
                      ? 'bg-white dark:bg-[#131A2A] border-[#E5E7EB] dark:border-white/10'
                      : 'bg-[#F9FAFB] dark:bg-[#0F1523] border-[#E5E7EB] dark:border-white/10 opacity-85'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-xs font-bold"
                          style={{ color: unlocked ? stage.accentColor : '#6B7280' }}
                        >
                          Cấp {stage.level} · {stage.minPoints} điểm
                        </span>
                        {isCurrent && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-lg bg-[#EEF2FF] dark:bg-[#4F46E5]/20 text-[#4F46E5] dark:text-[#A5B4FC]">
                            Mốc hiện tại
                          </span>
                        )}
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white">
                        {stage.name}
                      </h3>
                      <p className="text-xs text-[#4B5563] dark:text-[#94A3B8]">
                        {stage.perkLabel}
                      </p>
                    </div>
                  </div>

                  {/* Các node tương tác trong chặng */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                    {/* Node Gói bẫy theo môn */}
                    <Link
                      to={trapRoute}
                      className="rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F9FAFB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 p-3 flex items-center justify-between gap-2 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                          Gói bẫy
                        </p>
                        <p className="text-xs font-semibold text-[#111827] dark:text-white truncate">
                          {stage.trapLabel}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] shrink-0">
                        Mở →
                      </span>
                    </Link>

                    {/* Node Rương thưởng */}
                    <button
                      type="button"
                      disabled={!chestReady}
                      onClick={() => handleOpenChest(stage.chestId)}
                      className={`rounded-xl border p-3 flex items-center justify-between gap-2 text-left transition-colors ${
                        chestReady
                          ? 'bg-amber-50 dark:bg-amber-500/15 border-amber-300 dark:border-amber-400/50 hover:bg-amber-100/70 dark:hover:bg-amber-500/20 cursor-pointer'
                          : chestRecord
                          ? 'bg-emerald-50/60 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 cursor-default'
                          : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10 opacity-70 cursor-not-allowed'
                      }`}
                    >
                      <div className="min-w-0 flex items-center gap-2">
                        {chestRecord ? (
                          renderOpenedChestIcon(chestRecord)
                        ) : (
                          <Gift
                            className={`w-4 h-4 shrink-0 ${
                              chestReady
                                ? 'text-amber-600 dark:text-amber-300 animate-bounce'
                                : 'text-[#9CA3AF]'
                            }`}
                          />
                        )}
                        <div className="min-w-0">
                          <p className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                            Rương thưởng
                          </p>
                          <p className="text-xs font-semibold text-[#111827] dark:text-white truncate">
                            {chestRecord
                              ? chestRecord.rewardLabel
                              : chestReady
                              ? 'Chạm để mở thưởng!'
                              : `Cần ${stage.minPoints} điểm`}
                          </p>
                        </div>
                      </div>
                      {chestRecord && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                    </button>

                    {/* Node Boss cuối tuần */}
                    {showBossNode && (
                      <Link
                        to="/games?tab=boss"
                        className={`rounded-xl border p-3 flex items-center justify-between gap-2 transition-colors ${
                          derived.bossClearedThisWeek
                            ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/30'
                            : derived.bossOpenNow
                            ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-300 dark:border-rose-500/40 hover:border-rose-500'
                            : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10'
                        }`}
                      >
                        <div className="min-w-0 flex items-center gap-2">
                          <Swords
                            className={`w-4 h-4 shrink-0 ${
                              derived.bossClearedThisWeek
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : derived.bossOpenNow
                                ? 'text-rose-600 dark:text-rose-400'
                                : 'text-[#6B7280]'
                            }`}
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                              Boss cuối tuần
                            </p>
                            <p className="text-xs font-semibold text-[#111827] dark:text-white truncate">
                              {derived.bossClearedThisWeek
                                ? `Đã vượt (${extras.boss.bestScore}/10)`
                                : derived.bossOpenNow
                                ? 'Đang mở — 10 câu bẫy'
                                : 'Mở Thứ 7 & Chủ nhật'}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-rose-600 dark:text-rose-400 shrink-0">
                          {derived.bossOpenNow ? 'Chiến →' : 'Xem →'}
                        </span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* TỦ HUY HIỆU */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>Tủ huy hiệu</span>
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
              Đã mở {unlockedBadgeCount}/{derived.badgeStatuses.length} huy hiệu (gồm 3 huy hiệu ẩn).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19]">
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'unlocked', label: 'Đã mở' },
                { id: 'upcoming', label: 'Sắp mở' },
                { id: 'hidden', label: 'Huy hiệu ẩn' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setBadgeFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  badgeFilter === tab.id
                    ? 'bg-white dark:bg-[#1E293B] text-[#111827] dark:text-white shadow-sm'
                    : 'text-[#6B7280] dark:text-[#94A3B8]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredBadges.map(({ meta, unlocked, progress, target }) => {
            const isSecretLocked = Boolean(meta.hidden && !unlocked);
            const pct = target > 0 ? Math.min(100, Math.round((progress / target) * 100)) : 0;

            return (
              <div
                key={meta.id}
                className={`rounded-2xl border p-4 flex flex-col gap-3 ${
                  unlocked
                    ? 'bg-[#EEF2FF]/60 dark:bg-indigo-500/10 border-[#4F46E5]/30'
                    : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-white"
                    style={{ backgroundColor: unlocked ? meta.accentColor : '#9CA3AF' }}
                  >
                    {unlocked ? <Sparkles className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0 space-y-0.5 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#111827] dark:text-white truncate">
                        {isSecretLocked ? '???' : meta.name}
                      </p>
                      {unlocked && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#4B5563] dark:text-[#94A3B8] leading-snug">
                      {isSecretLocked
                        ? 'Huy hiệu bí mật — tiếp tục học và chơi để khám phá!'
                        : unlocked
                        ? meta.description
                        : meta.conditionLabel}
                    </p>
                  </div>
                </div>

                {!isSecretLocked && (
                  <div className="space-y-1 mt-auto">
                    <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#6B7280] dark:text-[#94A3B8]">
                      <span>{unlocked ? 'Hoàn thành' : 'Tiến độ'}</span>
                      <span>
                        {progress}/{target}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#E5E7EB] dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: unlocked ? meta.accentColor : '#6366F1',
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          {filteredBadges.length === 0 && (
            <p className="col-span-full py-6 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
              Chưa có huy hiệu nào trong mục này.
            </p>
          )}
        </div>
      </section>

      {/* TỦ ĐỒ CÁ NHÂN HÓA (COSMETICS LOCKER) */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#111827] dark:text-white flex items-center gap-2">
            <Shirt className="w-5 h-5 text-[#0D9488]" />
            <span>Tủ đồ cá nhân hóa</span>
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            Chọn danh hiệu, khung avatar, theme thẻ trò chơi và tem dán đã mở khóa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['title', 'badgeFrame', 'cardTheme', 'sticker'] as CosmeticCategory[]).map((cat) => {
            const items = COSMETIC_ITEMS.filter((i) => i.category === cat);
            const activeId = getEquippedId(cat);
            return (
              <div
                key={cat}
                className="rounded-2xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-3"
              >
                <h3 className="text-xs font-bold uppercase tracking-wide text-[#4B5563] dark:text-[#94A3B8]">
                  {CATEGORY_LABELS[cat]}
                </h3>
                <div className="space-y-2">
                  {items.map((item) => {
                    const isUnlocked = unlockedCosmeticSet.has(item.id);
                    const isActive = activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={!isUnlocked}
                        onClick={() => equipCosmetic(cat, item.id)}
                        className={`w-full rounded-xl border p-3 text-left flex items-center justify-between gap-3 transition-colors ${
                          isActive
                            ? 'bg-white dark:bg-[#131A2A] border-[#4F46E5] ring-2 ring-[#4F46E5]/15 cursor-pointer'
                            : isUnlocked
                            ? 'bg-white dark:bg-[#131A2A] border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/40 cursor-pointer'
                            : 'bg-transparent border-dashed border-[#D1D5DB] dark:border-white/15 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          {cat === 'title' && (
                            <span className="w-8 h-8 rounded-lg bg-violet-100 dark:bg-violet-500/20 text-violet-600 dark:text-violet-300 flex items-center justify-center shrink-0">
                              <Crown className="w-4 h-4" />
                            </span>
                          )}
                          {cat === 'cardTheme' && (
                            <span
                              className={`w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center text-white shrink-0 ${
                                item.previewValue === 'aurora'
                                  ? 'from-[#4F46E5] via-[#06B6D4] to-[#14B8A6]'
                                  : item.previewValue === 'slate'
                                  ? 'from-slate-700 to-slate-950'
                                  : 'from-indigo-100 to-sky-100 !text-[#4F46E5] border border-[#E5E7EB]'
                              }`}
                            >
                              <Palette className="w-4 h-4" />
                            </span>
                          )}
                          {cat === 'sticker' && (
                            <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] dark:bg-white/10 flex items-center justify-center text-lg shrink-0">
                              {item.previewValue || '—'}
                            </span>
                          )}
                          {cat === 'badgeFrame' && (
                            <span
                              className={`w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] shrink-0 ${item.previewValue}`}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-semibold text-[#111827] dark:text-white truncate">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#6B7280] dark:text-[#94A3B8] truncate">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 text-xs font-semibold">
                          {isActive ? (
                            <span className="text-[#4F46E5] dark:text-[#A5B4FC]">Đang dùng</span>
                          ) : isUnlocked ? (
                            <span className="text-[#6B7280] dark:text-[#94A3B8]">Chọn</span>
                          ) : (
                            <Lock className="w-4 h-4 text-[#9CA3AF]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* NHẬT KÝ "PHA BẪY" & BẪY SIÊU DỊ */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
                <ScrollText className="w-4 h-4 text-[#E11D48]" />
                <span>Nhật ký pha bẫy ({trapLogs.length})</span>
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                Ghi lại những cú sập bẫy vui nhộn để lần sau không dính lại nữa.
              </p>
            </div>
            {trapLogs.length > 0 &&
              (!confirmClearLog ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearLog(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Xóa</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 text-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      clearTrapLogs();
                      setConfirmClearLog(false);
                    }}
                    className="font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
                  >
                    Xác nhận
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearLog(false)}
                    className="text-[#6B7280] dark:text-[#94A3B8] cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              ))}
          </div>

          {trapLogs.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
              Chưa có pha sập bẫy nào. Chơi Đúng hay Bẫy hoặc Thử thách 60s để nhật ký tự động ghi lại nhé!
            </p>
          ) : (
            <div className="divide-y divide-[#E5E7EB] dark:divide-white/10 max-h-[340px] overflow-y-auto pr-1">
              {trapLogs.slice(0, 30).map((log) => (
                <div key={log.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                    <span
                      className="font-semibold truncate"
                      style={{ color: SUBJECTS[log.subject].color }}
                    >
                      {SUBJECTS[log.subject].shortName} · {log.topicName}
                    </span>
                    <span className="tabular-nums shrink-0">
                      {formatDateTimeShort(log.createdAt)}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-[#1F2937] dark:text-[#E2E8F0]">
                    <MathMarkdown content={log.quote} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-3">
          <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Câu bẫy siêu dị đã mở ({extras.secretTraps.length})</span>
          </h2>
          {extras.secretTraps.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
              Mở các Rương thưởng trên trục 5 chặng để sưu tầm các câu bẫy siêu dị nhé!
            </p>
          ) : (
            <div className="space-y-2.5">
              {extras.secretTraps.map((quote, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-amber-50/70 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 p-3 text-xs sm:text-sm text-[#1F2937] dark:text-[#FDE68A]"
                >
                  <MathMarkdown content={quote} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modal animation mở rương thưởng (portal toàn màn hình) */}
      <ChestRewardModal
        reward={rewardModal}
        fallbackTrapQuote={extras.secretTraps[0]}
        onClose={() => setRewardModal(null)}
      />
    </div>
  );
}
