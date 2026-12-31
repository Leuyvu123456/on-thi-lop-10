import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Calculator,
  ClipboardCheck,
  Flame,
  Gamepad2,
  HelpCircle,
  Layers,
  LayoutGrid,
  Map,
  Menu,
  MessageSquareText,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppLogo } from './common/AppLogo';
import { AISidebar } from './AISidebar';
import { PomodoroWidget } from './PomodoroWidget';
import { QuickSearchModal } from './QuickSearchModal';
import { ScientificCalculator } from './ScientificCalculator';
import { ToastStack } from './ToastStack';

const NAV_ITEMS = [
  { to: '/', label: 'Tổng quan', mobileLabel: 'Tổng quan', icon: LayoutGrid, end: true },
  { to: '/knowledge', label: 'Ôn kiến thức', mobileLabel: 'Kiến thức', icon: BookOpen, end: false },
  { to: '/flashcards', label: 'Thẻ ghi nhớ', mobileLabel: 'Thẻ nhớ', icon: Layers, end: false },
  { to: '/games', label: 'Vừa học vừa chơi', mobileLabel: 'Chơi học', icon: Gamepad2, end: false },
  { to: '/path', label: 'Lộ trình & Huy hiệu', mobileLabel: 'Lộ trình', icon: Map, end: false },
  { to: '/practice', label: 'Luyện đề', mobileLabel: 'Luyện đề', icon: ClipboardCheck, end: false },
  { to: '/tools', label: 'Công cụ & Tra cứu', mobileLabel: 'Công cụ', icon: Wrench, end: false },
  { to: '/tutor', label: 'Gia sư AI', mobileLabel: 'Gia sư', icon: MessageSquareText, end: false },
  { to: '/guide', label: 'Hướng dẫn', mobileLabel: 'Hướng dẫn', icon: HelpCircle, end: false },
  { to: '/settings', label: 'Tiến độ & Cài đặt', mobileLabel: 'Cài đặt', icon: Settings, end: false },
] as const;

const MOBILE_BOTTOM_ITEMS = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[2],
  NAV_ITEMS[3],
  NAV_ITEMS[4],
] as const;

export function AppShell({
  children,
  calcOpen,
  onToggleCalc,
  onCloseCalc,
}: {
  children: ReactNode;
  calcOpen: boolean;
  onToggleCalc: () => void;
  onCloseCalc: () => void;
}) {
  const {
    settings,
    toggleTheme,
    setSearchOpen,
    openAISidebar,
    streak,
    wrongNotes,
    effortJar,
    treePoints,
    extras,
    derived,
    flushStateNow,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const stoneCount = effortJar.filter((item) => item.status === 'stone').length;
  const readyChestCount = derived.readyChestIds.length + (derived.dailyMixChestReady ? 1 : 0);

  // Global Alt + C shortcut for Floating Scientific Calculator
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        onToggleCalc();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onToggleCalc]);

  // Cuộn về đầu trang & batch flush state khi đổi route
  useEffect(() => {
    flushStateNow();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, flushStateNow]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F6F7FB] text-[#111827] dark:bg-[#0B0F19] dark:text-[#F1F5F9] transition-colors duration-200 flex">
      {/* Thanh điều hướng bên trái (máy tính) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen bg-white dark:bg-[#131A2A] border-r border-[#E5E7EB] dark:border-white/10">
        <div className="h-16 px-5 flex items-center border-b border-[#E5E7EB] dark:border-white/10">
          <NavLink to="/" aria-label="Ôn Thi 10 - Trang chủ" className="inline-flex items-center">
            <AppLogo size="md" />
          </NavLink>
        </div>

        <nav aria-label="Điều hướng chính" className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center justify-between gap-3 px-3.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#4F46E5] text-white'
                    : 'text-[#4B5563] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/5 hover:text-[#111827] dark:hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              {to === '/games' && stoneCount > 0 && (
                <span className="font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300">
                  {stoneCount}
                </span>
              )}
              {to === '/path' && readyChestCount > 0 && (
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" aria-label="Có rương thưởng" />
              )}
              {to === '/settings' && wrongNotes.length > 0 && (
                <span className="font-mono tabular-nums text-xs opacity-80">
                  {wrongNotes.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-[#E5E7EB] dark:border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="inline-flex items-center gap-1.5 text-[#4B5563] dark:text-[#94A3B8]">
              <Flame className="w-4 h-4 text-[#D97706]" />
              <span>Chuỗi học</span>
            </span>
            <span className="font-mono tabular-nums font-semibold text-[#111827] dark:text-white">
              {streak.current} ngày
            </span>
          </div>
          <div className="flex items-center justify-between text-xs text-[#6B7280] dark:text-[#94A3B8]">
            <span>Điểm Cây tri thức</span>
            <span className="font-mono tabular-nums font-semibold text-[#0D9488] dark:text-teal-400">
              {treePoints} điểm
            </span>
          </div>
          {extras.streakShield.count > 0 && (
            <div className="flex items-center justify-between text-xs text-sky-600 dark:text-sky-400">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Khiên giữ chuỗi</span>
              </span>
              <span className="font-mono tabular-nums font-semibold">
                {extras.streakShield.count}/{extras.streakShield.maxCount}
              </span>
            </div>
          )}
          {settings.examGoalSchool && (
            <p className="pt-1 text-xs text-[#6B7280] dark:text-[#94A3B8] truncate">
              Mục tiêu: {settings.examGoalSchool}
            </p>
          )}
        </div>
      </aside>

      {/* Ngăn kéo menu trên điện thoại & máy tính bảng */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/45"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="relative w-72 max-w-[82vw] h-full bg-white dark:bg-[#131A2A] border-r border-[#E5E7EB] dark:border-white/10 flex flex-col z-10 shadow-xl will-change-transform"
            >
              <div className="h-14 px-4 flex items-center justify-between border-b border-[#E5E7EB] dark:border-white/10">
                <NavLink
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center min-w-0"
                >
                  <AppLogo size="sm" />
                </NavLink>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Đóng menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#4B5563] dark:text-[#CBD5E1] hover:bg-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3 border-b border-[#E5E7EB] dark:border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSearchOpen(true);
                  }}
                  className="w-full min-h-[44px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-2 text-sm cursor-pointer"
                >
                  <Search className="w-4 h-4 shrink-0" />
                  <span>Tìm nhanh bài học...</span>
                </button>
              </div>

              <nav aria-label="Menu di động" className="flex-1 p-3 space-y-1 overflow-y-auto">
                {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between gap-3 px-3.5 min-h-[44px] rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#4F46E5] text-white'
                          : 'text-[#4B5563] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/5'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{label}</span>
                    </span>
                    {to === '/games' && stoneCount > 0 && (
                      <span className="font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300">
                        {stoneCount}
                      </span>
                    )}
                    {to === '/path' && readyChestCount > 0 && (
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0" />
                    )}
                    {to === '/settings' && wrongNotes.length > 0 && (
                      <span className="font-mono tabular-nums text-xs opacity-80">
                        {wrongNotes.length}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>

              <div className="p-4 border-t border-[#E5E7EB] dark:border-white/10 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#4B5563] dark:text-[#94A3B8]">
                  <Flame className="w-4 h-4 text-[#D97706]" />
                  <span>{streak.current} ngày liên tiếp</span>
                </span>
                <span className="font-mono tabular-nums font-semibold text-[#0D9488] dark:text-teal-400">
                  {treePoints} điểm
                </span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Cột nội dung chính */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Thanh tiêu đề trên cùng — nền đặc mờ nhẹ tối ưu 60fps trên điện thoại */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 dark:bg-[#131A2A]/95 border-b border-[#E5E7EB] dark:border-white/10 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo + Tên ứng dụng luôn hiển thị rõ trên cả Mobile (< md) và Desktop */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#0B0F19] text-[#111827] dark:text-[#F1F5F9] shrink-0 cursor-pointer active:scale-95 transition-transform"
            >
              <Menu className="w-5 h-5" />
            </button>

            <NavLink
              to="/"
              aria-label="Ôn Thi 10 - Trang chủ"
              className="lg:hidden inline-flex items-center min-w-0 shrink-0"
            >
              <AppLogo size="sm" />
            </NavLink>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex flex-1 max-w-md min-w-0 min-h-[42px] px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-[#6B7280] dark:text-[#94A3B8] items-center justify-between gap-2 text-sm transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <Search className="w-4 h-4 shrink-0" />
                <span className="truncate">Tìm nhanh bài học...</span>
              </span>
              <span className="font-mono text-[11px] shrink-0 opacity-80">Ctrl K</span>
            </button>
          </div>

          {/* Cụm tiện ích bên phải */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm nhanh bài học"
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#0B0F19] text-[#374151] dark:text-[#CBD5E1] shrink-0 cursor-pointer active:scale-95 transition-transform"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleCalc}
              aria-label="Mở máy tính khoa học ONTHI-10 (Alt+C)"
              aria-pressed={calcOpen}
              title="Máy tính khoa học (Alt+C)"
              className={`inline-flex items-center justify-center gap-1.5 h-11 sm:h-9 px-3 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                calcOpen
                  ? 'border-[#4F46E5] bg-[#4F46E5]/10 text-[#4F46E5] dark:text-[#A5B4FC] dark:border-[#6366F1]'
                  : 'border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#0B0F19] text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50'
              }`}
            >
              <Calculator className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Máy tính</span>
            </button>

            <div className="hidden sm:block">
              <PomodoroWidget />
            </div>

            <NavLink
              to="/guide"
              aria-label="Hướng dẫn sử dụng"
              title="Hướng dẫn sử dụng"
              className={({ isActive }) =>
                `inline-flex items-center justify-center gap-1.5 w-11 sm:w-auto h-11 sm:h-9 sm:px-3 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer active:scale-95 ${
                  isActive
                    ? 'border-[#4F46E5] bg-[#4F46E5]/10 text-[#4F46E5] dark:text-[#A5B4FC] dark:border-[#6366F1]'
                    : 'border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#0B0F19] text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50'
                }`
              }
            >
              <HelpCircle className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Hướng dẫn</span>
            </NavLink>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                settings.theme === 'dark' ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'
              }
              className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#0B0F19] text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50 transition-colors shrink-0 cursor-pointer active:scale-95"
            >
              {settings.theme === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </header>

        {/* Nội dung chính — KHÔNG dùng AnimatePresence mode="wait" để loại bỏ triệt để lỗi trắng trang khi chuyển tab nhanh */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-28 lg:pb-12">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="will-change-[transform,opacity]"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Nút nổi Hỏi AI — chỉ animate transform */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => openAISidebar()}
        aria-label="Mở khung Hỏi AI"
        className="fixed bottom-20 lg:bottom-6 right-4 z-30 inline-flex items-center gap-2 min-h-[46px] px-4 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white text-sm font-semibold shadow-md cursor-pointer whitespace-nowrap"
      >
        <Sparkles className="w-4 h-4 shrink-0" />
        <span>Hỏi AI</span>
      </motion.button>

      {/* Thanh điều hướng dưới cùng trên điện thoại */}
      <nav
        aria-label="Điều hướng di động"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-[#131A2A] border-t border-[#E5E7EB] dark:border-white/10 grid grid-cols-5 pb-[env(safe-area-inset-bottom)]"
      >
        {MOBILE_BOTTOM_ITEMS.map(({ to, mobileLabel, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center min-h-[58px] gap-1 text-[11px] font-medium transition-colors whitespace-nowrap active:opacity-80 ${
                isActive
                  ? 'text-[#4F46E5] dark:text-[#818CF8]'
                  : 'text-[#6B7280] dark:text-[#94A3B8]'
              }`
            }
          >
            <Icon className="w-4 h-4 shrink-0" />
            <span>{mobileLabel}</span>
          </NavLink>
        ))}
      </nav>

      <AISidebar />
      <QuickSearchModal />
      <ScientificCalculator open={calcOpen} onClose={onCloseCalc} />
      <ToastStack />
    </div>
  );
}
