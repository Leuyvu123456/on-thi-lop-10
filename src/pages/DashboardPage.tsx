import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  Gamepad2,
  Layers,
  MessageSquareText,
  NotebookPen,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS, getExamFocusTopics, getTopicById } from '../data';
import { DAILY_MIX_MISSIONS, DAILY_TRAP_CHEERS } from '../data/gamification';
import { useApp } from '../context/AppContext';
import { getDefaultExamDate, getTodayISO } from '../utils/storage';
import { KnowledgeTree } from '../components/KnowledgeTree';

/**
 * Số nhảy tăng dần nhẹ nhàng 60fps bằng requestAnimationFrame (tôn trọng reduced-motion).
 */
function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    prevRef.current = end;

    if (start === end) {
      setDisplay(end);
      return;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(end);
      return;
    }

    const duration = 420;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (end - start) * eased));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [value]);

  return <>{display}</>;
}

function computeExamCountdown(examDateISO: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [y, m, d] = examDateISO.split('-').map(Number);
  const target = new Date(y, (m || 6) - 1, d || 5);
  target.setHours(0, 0, 0, 0);

  const diffMs = target.getTime() - today.getTime();
  const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const labelDate = target.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return { daysLeft, labelDate };
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function DashboardPage() {
  const {
    topics,
    stats,
    masteredIds,
    streak,
    wrongNotes,
    examHistory,
    settings,
    treePoints,
    treeLevel,
    dailyTrap,
    claimDailyTrap,
    effortJar,
    extras,
    derived,
  } = useApp();

  const totalCount = stats.total || 1;
  const masteredCount = topics.filter((t) => masteredIds.includes(t.id)).length;
  const overallPercent = Math.round((masteredCount / totalCount) * 100);
  const pendingStones = effortJar.filter((i) => i.status === 'stone').length;

  const examDate = settings.examDate || getDefaultExamDate();
  const countdown = useMemo(() => computeExamCountdown(examDate), [examDate]);

  const ringSize = 88;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - overallPercent / 100);

  const resumeTopic = useMemo(() => {
    const visited = getTopicById(topics, settings.lastStudiedTopicId);
    if (visited) return visited;
    return (
      topics.find((t) => t.grade === 9 && t.isExamFocus && !masteredIds.includes(t.id)) ??
      topics.find((t) => t.isExamFocus && !masteredIds.includes(t.id)) ??
      topics[0]
    );
  }, [topics, settings.lastStudiedTopicId, masteredIds]);

  const trapPool = useMemo(() => {
    const filtered = topics.filter(
      (t) =>
        (t.examTraps && t.examTraps.some((x) => x.trim().length > 10)) ||
        (t.commonErrors && t.commonErrors.some((x) => x.trim().length > 10))
    );
    return filtered.length > 0 ? filtered : topics;
  }, [topics]);

  const todayISO = getTodayISO();
  const initialIndex = useMemo(() => {
    if (trapPool.length === 0) return 0;
    return hashString(todayISO) % trapPool.length;
  }, [trapPool.length, todayISO]);

  const [trapOffset, setTrapOffset] = useState(0);
  const [trapFlipped, setTrapFlipped] = useState(
    () => dailyTrap.date === todayISO && dailyTrap.claimed
  );

  const activeTrapTopic = trapPool[(initialIndex + trapOffset) % Math.max(1, trapPool.length)];
  const activeTrapText =
    activeTrapTopic?.examTraps?.[0] ||
    activeTrapTopic?.commonErrors?.[0] ||
    'Luôn đọc kĩ điều kiện xác định và đơn vị đo trước khi chốt đáp án.';
  const activeCheer =
    DAILY_TRAP_CHEERS[(initialIndex + trapOffset) % DAILY_TRAP_CHEERS.length];

  const handleFlipTrap = () => {
    if (!activeTrapTopic) return;
    const nextFlipped = !trapFlipped;
    setTrapFlipped(nextFlipped);
    if (nextFlipped) {
      const awarded = claimDailyTrap(activeTrapTopic.id);
      if (awarded) {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.62 },
        });
      }
    }
  };

  const handleNextTrap = (event: React.MouseEvent) => {
    event.stopPropagation();
    setTrapFlipped(false);
    window.setTimeout(() => {
      setTrapOffset((prev) => prev + 1);
      setTrapFlipped(true);
    }, 180);
  };

  const examFocusTopics = getExamFocusTopics(topics, 8);
  const greetingName = settings.studentName ? `, ${settings.studentName}` : '';
  const latestAttempt = examHistory[0];
  const isReturningTopic = Boolean(
    settings.lastStudiedTopicId && resumeTopic?.id === settings.lastStudiedTopicId
  );

  const studentInitial = (settings.studentName?.trim()?.[0] || 'H').toUpperCase();
  const completedMixToday = useMemo(
    () =>
      new Set(
        extras.dailyMix.date === todayISO ? extras.dailyMix.completedKeys : []
      ),
    [extras.dailyMix.date, extras.dailyMix.completedKeys, todayISO]
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Lời chào gọn & thoáng + Avatar cá nhân hóa */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/path"
            aria-label="Mở Lộ trình & Huy hiệu"
            className="relative shrink-0"
          >
            <div
              className={`w-11 h-11 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] text-white font-bold text-lg flex items-center justify-center ${derived.equippedFrameMeta.previewValue}`}
            >
              {studentInitial}
            </div>
            {derived.equippedStickerMeta.previewValue && (
              <span
                className="absolute -top-1.5 -right-1.5 text-sm leading-none drop-shadow-sm"
                aria-hidden="true"
              >
                {derived.equippedStickerMeta.previewValue}
              </span>
            )}
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#111827] dark:text-white leading-tight truncate">
                Chào bạn{greetingName}
              </h1>
              <Link
                to="/path"
                className="text-[11px] font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:underline whitespace-nowrap"
              >
                {derived.equippedTitleMeta.name}
              </Link>
            </div>
            <p className="mt-0.5 text-sm text-[#4B5563] dark:text-[#94A3B8] truncate">
              {settings.examGoalSchool
                ? `Mục tiêu năm nay: ${settings.examGoalSchool}. Giữ nhịp đều đặn mỗi ngày.`
                : 'Mỗi ngày nắm chắc một chuyên đề để tự tin vào lớp 10.'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums shrink-0">
          {extras.streakShield.count > 0 && (
            <Link
              to="/path"
              className="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 hover:underline whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{extras.streakShield.count} khiên</span>
            </Link>
          )}
          <span>GDPT 2018 · {stats.total} chuyên đề</span>
        </div>
      </div>

      {/* Bento hàng 1 — Phân cấp rõ khối CHÍNH (Học tiếp) & khối PHỤ (Đếm ngược + Chuỗi học) */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
        <div className="md:col-span-2 lg:col-span-6 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4F46E5] dark:text-[#A5B4FC]">
              <span>{isReturningTopic ? 'Học tiếp chuyên đề dở dang' : 'Gợi ý học hôm nay'}</span>
              <span className="font-mono tabular-nums text-[#6B7280] dark:text-[#94A3B8]">
                <AnimatedNumber value={masteredCount} />/{stats.total} ·{' '}
                <AnimatedNumber value={overallPercent} />%
              </span>
            </div>

            {resumeTopic ? (
              <div className="space-y-1">
                <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5">
                  <span
                    className="font-semibold"
                    style={{ color: SUBJECTS[resumeTopic.subject].color }}
                  >
                    {SUBJECTS[resumeTopic.subject].shortName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Lớp {resumeTopic.grade}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{resumeTopic.subcategory}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white leading-snug">
                  {resumeTopic.name}
                </h2>
              </div>
            ) : (
              <h2 className="text-lg sm:text-xl font-bold text-[#111827] dark:text-white">
                Bắt đầu ôn tập ngay
              </h2>
            )}

            {/* Thanh tiến độ GPU-accelerated (scaleX) */}
            <div className="h-2 w-full rounded-full bg-[#EEF2FF] dark:bg-white/10 overflow-hidden">
              <div
                className="h-full w-full origin-left rounded-full bg-[#4F46E5] dark:bg-[#6366F1] transition-transform duration-500 ease-out will-change-transform"
                style={{ transform: `scaleX(${overallPercent / 100})` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5">
            <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                to={resumeTopic ? `/bai/${encodeURIComponent(resumeTopic.id)}` : '/knowledge'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <span>Học tiếp ngay</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>
            </motion.div>
            <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                to="/practice"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 text-sm font-medium transition-colors whitespace-nowrap"
              >
                <ClipboardCheck className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8] shrink-0" />
                <span>Luyện đề</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Đếm ngược ngày thi */}
        <div className="lg:col-span-3 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 flex items-center justify-between gap-3">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              <CalendarClock className="w-3.5 h-3.5 text-[#4F46E5] dark:text-[#818CF8] shrink-0" />
              <span className="truncate">Đếm ngược</span>
            </div>

            <div className="flex items-baseline gap-1">
              <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
                <AnimatedNumber value={countdown.daysLeft > 0 ? countdown.daysLeft : 0} />
              </span>
              <span className="text-xs text-[#4B5563] dark:text-[#94A3B8]">ngày</span>
            </div>

            <div className="text-[11px] text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
              {countdown.labelDate}
            </div>

            <Link
              to="/settings"
              className="inline-block text-[11px] font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline"
            >
              Đổi ngày thi
            </Link>
          </div>

          <div className="relative shrink-0" style={{ width: ringSize, height: ringSize }}>
            <svg width={ringSize} height={ringSize} className="-rotate-90" aria-hidden="true">
              <circle
                cx={ringSize / 2}
                cy={ringSize / 2}
                r={radius}
                fill="none"
                strokeWidth={strokeWidth}
                className="stroke-[#EEF2FF] dark:stroke-white/10"
              />
              {overallPercent > 0 && (
                <circle
                  cx={ringSize / 2}
                  cy={ringSize / 2}
                  r={radius}
                  fill="none"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="stroke-[#4F46E5] dark:stroke-[#818CF8]"
                />
              )}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono tabular-nums text-sm font-bold text-[#111827] dark:text-white">
                <AnimatedNumber value={overallPercent} />%
              </span>
              <span className="text-[10px] text-[#6B7280] dark:text-[#94A3B8]">đã thuộc</span>
            </div>
          </div>
        </div>

        {/* Chuỗi ngày học & Thống kê nhanh */}
        <div className="lg:col-span-3 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 flex flex-col justify-between gap-3">
          <div className="flex items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                <Flame className="w-3.5 h-3.5 text-[#D97706]" />
                <span>Chuỗi học</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#111827] dark:text-white">
                  <AnimatedNumber value={streak.current} />
                </span>
                <span className="text-xs text-[#4B5563] dark:text-[#94A3B8]">ngày</span>
              </div>
            </div>
            <span className="text-[11px] text-[#6B7280] dark:text-[#94A3B8] tabular-nums pt-0.5">
              Kỷ lục: <AnimatedNumber value={streak.best} />
            </span>
          </div>

          <div className="pt-2.5 border-t border-[#E5E7EB] dark:border-white/10 grid grid-cols-2 gap-2 text-xs">
            <Link
              to="/settings"
              className="flex flex-col text-[#6B7280] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-white"
            >
              <span className="inline-flex items-center gap-1">
                <NotebookPen className="w-3 h-3" />
                <span>Sổ lỗi</span>
              </span>
              <span className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-[#111827] dark:text-white">
                <AnimatedNumber value={wrongNotes.length} /> câu
              </span>
            </Link>
            <Link
              to="/practice"
              className="flex flex-col text-[#6B7280] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-white"
            >
              <span>Đề gần nhất</span>
              <span className="mt-0.5 font-mono tabular-nums text-sm font-semibold text-[#111827] dark:text-white">
                {latestAttempt ? `${latestAttempt.score}/${latestAttempt.total}` : 'Chưa làm'}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Bento hàng 2: Bẫy đề hôm nay (3D Flip GPU) + Cây tri thức & Lối tắt chính */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
        <div className="lg:col-span-6 perspective-1000 min-h-[208px]">
          <div className="relative h-full p-[2px] rounded-2xl overflow-hidden">
            <div
              className="moving-border-rotator pointer-events-none absolute -inset-[60%]"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, #4F46E5 60deg, #06B6D4 120deg, transparent 180deg, #E11D48 260deg, transparent 320deg)',
              }}
              aria-hidden="true"
            />

            <motion.div
              role="button"
              tabIndex={0}
              onClick={handleFlipTrap}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleFlipTrap();
                }
              }}
              animate={{ rotateY: trapFlipped ? 180 : 0 }}
              transition={{ type: 'spring', stiffness: 240, damping: 26 }}
              className="relative w-full h-full min-h-[204px] preserve-3d cursor-pointer rounded-[14px] will-change-transform"
            >
              {/* Mặt úp */}
              <div className="absolute inset-0 backface-hidden rounded-[14px] bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#0F172A] text-white p-5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/15">
                    <ShieldAlert className="w-3.5 h-3.5 text-amber-300" />
                    <span>Bẫy đề hôm nay</span>
                  </span>
                  <span className="text-xs text-indigo-200 font-medium">+15 điểm</span>
                </div>

                <div className="space-y-1 my-2">
                  <h2 className="text-lg sm:text-xl font-bold leading-snug">
                    Bấm để mở lỗi sai kinh điển hôm nay
                  </h2>
                  <p className="text-xs text-indigo-200">
                    Mỗi ngày lật 1 thẻ để né bẫy đề thi vào lớp 10 và nuôi Cây tri thức.
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Chạm để mở</span>
                </div>
              </div>

              {/* Mặt sau */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-[14px] bg-white dark:bg-[#131A2A] p-5 flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E11D48] dark:text-rose-400 min-w-0">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {activeTrapTopic
                        ? `${SUBJECTS[activeTrapTopic.subject].shortName} · Lớp ${activeTrapTopic.grade}`
                        : 'Cẩn thận bẫy đề'}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={handleNextTrap}
                    className="inline-flex items-center gap-1 min-h-[32px] text-xs font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Bẫy khác</span>
                  </button>
                </div>

                <div className="space-y-1">
                  {activeTrapTopic && (
                    <h3 className="text-sm font-bold text-[#111827] dark:text-white line-clamp-1">
                      {activeTrapTopic.name}
                    </h3>
                  )}
                  <p className="text-xs sm:text-sm text-[#374151] dark:text-[#E2E8F0] leading-relaxed line-clamp-3">
                    {activeTrapText}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E5E7EB] dark:border-white/10">
                  <span className="text-[11px] font-medium text-[#0D9488] dark:text-teal-400 truncate">
                    {activeCheer}
                  </span>
                  {activeTrapTopic && (
                    <Link
                      to={`/bai/${encodeURIComponent(activeTrapTopic.id)}`}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8] whitespace-nowrap hover:underline"
                    >
                      Mở bài →
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Cây tri thức & 3 lối tắt chính */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <KnowledgeTree levelInfo={treeLevel} points={treePoints} showPathLink />

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 flex-1">
            <motion.div whileTap={{ scale: 0.97 }} className="h-full">
              <Link
                to="/flashcards"
                className="h-full min-h-[78px] rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#0D9488]/50 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2 sm:gap-3 transition-colors text-center sm:text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                  <Layers className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#111827] dark:text-white truncate">
                    Flashcard
                  </p>
                  <p className="hidden sm:block text-[11px] text-[#6B7280] dark:text-[#94A3B8] truncate">
                    Thẻ lật nhanh
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div whileTap={{ scale: 0.97 }} className="h-full">
              <Link
                to="/games"
                className="h-full min-h-[78px] rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#D97706]/50 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2 sm:gap-3 transition-colors text-center sm:text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                  <Gamepad2 className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#111827] dark:text-white truncate">
                    Chơi học
                  </p>
                  <p className="hidden sm:block text-[11px] text-[#6B7280] dark:text-[#94A3B8] truncate">
                    {pendingStones > 0 ? `${pendingStones} câu trong hũ` : 'Đổi gió nhớ lâu'}
                  </p>
                </div>
              </Link>
            </motion.div>

            <motion.div whileTap={{ scale: 0.97 }} className="h-full">
              <Link
                to="/tutor"
                className="h-full min-h-[78px] rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-center sm:justify-start gap-2 sm:gap-3 transition-colors text-center sm:text-left"
              >
                <div className="w-9 h-9 rounded-xl bg-[#4F46E5]/10 text-[#4F46E5] dark:text-[#818CF8] flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                  <MessageSquareText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-[#111827] dark:text-white truncate">
                    Gia sư AI
                  </p>
                  <p className="hidden sm:block text-[11px] text-[#6B7280] dark:text-[#94A3B8] truncate">
                    Hỏi từng bước
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Daily Mix 3 phút */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
            <h2 className="text-sm sm:text-base font-bold text-[#111827] dark:text-white">
              Daily Mix hôm nay ({completedMixToday.size}/3)
            </h2>
            <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Hoàn thành nhận +20 điểm &amp; giữ chuỗi
            </span>
          </div>
          {derived.dailyMixChestReady && (
            <Link
              to="/path"
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline whitespace-nowrap"
            >
              Mở rương 3 ngày →
            </Link>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {DAILY_MIX_MISSIONS.map((mission) => {
            const done = completedMixToday.has(mission.key);
            return (
              <Link
                key={mission.key}
                to={mission.route}
                className={`rounded-xl border px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors ${
                  done
                    ? 'bg-emerald-50/70 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                    : 'bg-[#F9FAFB] dark:bg-[#0B0F19] border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 text-[#111827] dark:text-white'
                }`}
              >
                <span className="inline-flex items-center gap-2 min-w-0 text-xs sm:text-sm font-medium">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      done ? 'text-emerald-500' : 'text-[#9CA3AF]'
                    }`}
                  />
                  <span className="truncate">{mission.title}</span>
                </span>
                {!done && (
                  <span className="text-[11px] font-semibold text-[#4F46E5] dark:text-[#A5B4FC] shrink-0">
                    {mission.actionLabel}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </section>

      {/* Bento hàng 3: 4 thẻ tiến độ môn học (GPU scaleX bar) */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold text-[#111827] dark:text-white">
            Tiến độ 4 môn học
          </h2>
          <Link
            to="/knowledge"
            className="text-xs sm:text-sm font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline whitespace-nowrap"
          >
            Xem tất cả
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
          {SUBJECT_LIST.map((sid) => {
            const meta = SUBJECTS[sid];
            const subjectTopics = topics.filter((t) => t.subject === sid);
            const done = subjectTopics.filter((t) => masteredIds.includes(t.id)).length;
            const total = subjectTopics.length;
            const percent = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <motion.div
                key={sid}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.14 }}
                className="h-full"
              >
                <Link
                  to={`/knowledge?subject=${sid}`}
                  className="group h-full rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/40 dark:hover:border-white/25 p-4 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-semibold truncate" style={{ color: meta.color }}>
                        {meta.shortName}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-[#6B7280] dark:text-[#94A3B8]">
                        <AnimatedNumber value={percent} />%
                      </span>
                    </div>
                    <p className="hidden sm:block text-xs text-[#4B5563] dark:text-[#94A3B8] line-clamp-2 leading-relaxed">
                      {meta.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full w-full origin-left rounded-full transition-transform duration-500 ease-out will-change-transform"
                        style={{
                          transform: `scaleX(${percent / 100})`,
                          backgroundColor: meta.color,
                        }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] sm:text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
                      <span>
                        {done}/{total} bài
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Bento hàng 4: Trọng tâm thi 10 */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-semibold text-[#111827] dark:text-white flex items-center gap-2">
            <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-[#4F46E5] dark:text-[#818CF8]" />
            <span>Trọng tâm thi 10</span>
          </h2>
          <Link
            to="/knowledge?focus=1"
            className="text-xs sm:text-sm font-medium text-[#4F46E5] dark:text-[#818CF8] hover:underline whitespace-nowrap"
          >
            Xem bài trọng tâm
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {examFocusTopics.map((topic) => {
            const meta = SUBJECTS[topic.subject];
            const done = masteredIds.includes(topic.id);

            return (
              <motion.div
                key={topic.id}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.14 }}
              >
                <Link
                  to={`/bai/${encodeURIComponent(topic.id)}`}
                  className="h-full min-h-[96px] rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/40 dark:hover:border-white/25 p-4 flex flex-col gap-1.5 transition-colors"
                >
                  <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5">
                    <span className="font-semibold" style={{ color: meta.color }}>
                      {meta.shortName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Lớp {topic.grade}</span>
                    {done && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-700 dark:text-emerald-400">Đã thuộc</span>
                      </>
                    )}
                  </div>

                  <h3 className="text-sm font-semibold text-[#111827] dark:text-white leading-snug line-clamp-2">
                    {topic.name}
                  </h3>

                  <div className="mt-auto pt-1 text-xs text-[#6B7280] dark:text-[#94A3B8] truncate">
                    {topic.subcategory}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
