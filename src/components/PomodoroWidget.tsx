import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { useApp } from '../context/AppContext';

function formatClock(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PomodoroWidget() {
  const { pomodoro, startPausePomodoro, resetPomodoro, switchPomodoroPhase } = useApp();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const timeLabel = formatClock(pomodoro.secondsLeft);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Đồng hồ tập trung Pomodoro"
        className={`inline-flex items-center gap-2 h-9 px-3 rounded-xl border text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          pomodoro.running
            ? 'border-[#4F46E5] bg-[#4F46E5]/10 text-[#4F46E5] dark:text-[#A5B4FC] dark:border-[#6366F1]'
            : 'border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#0B0F19] text-[#374151] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50'
        }`}
      >
        <Timer className="w-4 h-4 shrink-0" />
        <span className="font-mono tabular-nums">{timeLabel}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Bộ đếm tập trung 25 phút"
          className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 shadow-lg p-4 z-40 space-y-4"
        >
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19]">
            <button
              type="button"
              onClick={() => switchPomodoroPhase('focus')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                pomodoro.phase === 'focus'
                  ? 'bg-white dark:bg-[#1E293B] text-[#111827] dark:text-white shadow-sm'
                  : 'text-[#4B5563] dark:text-[#94A3B8]'
              }`}
            >
              Tập trung 25p
            </button>
            <button
              type="button"
              onClick={() => switchPomodoroPhase('break')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                pomodoro.phase === 'break'
                  ? 'bg-white dark:bg-[#1E293B] text-[#111827] dark:text-white shadow-sm'
                  : 'text-[#4B5563] dark:text-[#94A3B8]'
              }`}
            >
              Nghỉ ngắn 5p
            </button>
          </div>

          <div className="text-center py-2">
            <div className="font-mono tabular-nums text-4xl font-semibold tracking-tight text-[#111827] dark:text-white">
              {timeLabel}
            </div>
            <p className="mt-1 text-xs text-[#4B5563] dark:text-[#94A3B8]">
              {pomodoro.phase === 'focus'
                ? 'Tập trung làm trọn một chuyên đề'
                : 'Đứng dậy uống nước, thư giãn mắt'}
              {pomodoro.completedSessions > 0 && ` · Đã xong ${pomodoro.completedSessions} phiên`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={startPausePomodoro}
              className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {pomodoro.running ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Bắt đầu</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={resetPomodoro}
              aria-label="Đặt lại đồng hồ"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#CBD5E1] hover:text-[#111827] dark:hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
