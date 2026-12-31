import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Loader2,
  Moon,
  RefreshCw,
  ShieldCheck,
  Sun,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS } from '../data';
import { useApp } from '../context/AppContext';
import { GradeLevel, SubjectId } from '../types/knowledge';
import { GeminiClientError, testGeminiConnection } from '../utils/gemini';
import { getDefaultExamDate } from '../utils/storage';
import { MathMarkdown } from '../components/MathMarkdown';

const GRADE_COLS: GradeLevel[] = [6, 7, 8, 9];

export function SettingsPage() {
  const {
    topics,
    stats,
    reloadKnowledge,
    masteredIds,
    wrongNotes,
    removeWrongNote,
    clearWrongNotes,
    examHistory,
    streak,
    settings,
    updateSettings,
    toggleTheme,
    toggleSfx,
    extras,
    exportBackup,
    importBackup,
    resetProgress,
    showToast,
  } = useApp();

  const [noteFilter, setNoteFilter] = useState<SubjectId | 'all'>('all');
  const [confirmClearNotes, setConfirmClearNotes] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const [apiKeyDraft, setApiKeyDraft] = useState(settings.geminiApiKey);
  const [showKey, setShowKey] = useState(false);
  const [testingKey, setTestingKey] = useState(false);
  const [keyStatus, setKeyStatus] = useState<{ ok: boolean; message: string } | null>(null);

  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const apiKeySectionRef = useRef<HTMLElement>(null);
  const apiKeyInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const state = location.state as { focusApiKey?: boolean } | null;
    if (!state?.focusApiKey) return;

    const timer = window.setTimeout(() => {
      apiKeySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      apiKeyInputRef.current?.focus({ preventScroll: true });
      navigate(location.pathname, { replace: true, state: null });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.state, navigate]);

  const masteredCount = topics.filter((t) => masteredIds.includes(t.id)).length;
  const filteredNotes =
    noteFilter === 'all' ? wrongNotes : wrongNotes.filter((n) => n.subject === noteFilter);

  const handleSaveKey = () => {
    const trimmed = apiKeyDraft.trim();
    updateSettings({ geminiApiKey: trimmed });
    setKeyStatus(null);
    showToast(trimmed ? 'Đã lưu Gemini API Key trên máy này.' : 'Đã xóa API Key.', 'success');
  };

  const handleTestKey = async () => {
    const candidate = apiKeyDraft.trim();
    if (!candidate) {
      setKeyStatus({ ok: false, message: 'Vui lòng dán API Key trước khi kiểm tra.' });
      return;
    }
    setTestingKey(true);
    setKeyStatus(null);
    try {
      const res = await testGeminiConnection(candidate);
      updateSettings({ geminiApiKey: candidate });
      setKeyStatus({
        ok: true,
        message: `Kết nối thành công (${res.modelUsed}) và đã lưu khóa.`,
      });
    } catch (err) {
      const msg =
        err instanceof GeminiClientError
          ? err.message
          : 'Không thể kiểm tra khóa lúc này. Vui lòng thử lại.';
      setKeyStatus({ ok: false, message: msg });
    } finally {
      setTestingKey(false);
    }
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      importBackup(text);
    };
    reader.readAsText(file, 'utf-8');
    event.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
          Tiến độ &amp; Cài đặt
        </h1>
        <p className="mt-0.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Theo dõi kết quả học tập, quản lý sổ tay lỗi sai, dán API Key cá nhân và sao lưu dữ liệu.
        </p>
      </div>

      {/* 1. Thống kê tiến độ */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5">
          <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Đã thuộc bài</div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#111827] dark:text-white">
            {masteredCount}/{stats.total}
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5">
          <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Chuỗi ngày học</div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#D97706]">
            {streak.current} ngày
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5">
          <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Đề đã làm</div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#111827] dark:text-white">
            {examHistory.length}
          </div>
        </div>
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5">
          <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Câu trong sổ lỗi</div>
          <div className="mt-1.5 font-mono tabular-nums text-2xl font-bold text-[#E11D48]">
            {wrongNotes.length}
          </div>
        </div>
      </section>

      {/* Tiến độ theo 4 môn */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#111827] dark:text-white">
          Tiến độ theo từng môn
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SUBJECT_LIST.map((sid) => {
            const meta = SUBJECTS[sid];
            const subTopics = topics.filter((t) => t.subject === sid);
            const done = subTopics.filter((t) => masteredIds.includes(t.id)).length;
            const total = subTopics.length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <div key={sid} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium" style={{ color: meta.color }}>
                    {meta.name}
                  </span>
                  <span className="font-mono tabular-nums text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    {done}/{total} · {pct}%
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: meta.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bảng thống kê số bài theo môn × lớp */}
        <div className="pt-4 border-t border-[#E5E7EB] dark:border-white/10 space-y-2">
          <h3 className="text-sm font-semibold text-[#111827] dark:text-white">
            Phân bổ chuyên đề theo môn &amp; lớp
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[440px] text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E5E7EB] dark:border-white/10 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                  <th className="py-2 pr-3 text-left font-medium">Môn học</th>
                  {GRADE_COLS.map((g) => (
                    <th key={g} className="py-2 px-2 text-center font-medium tabular-nums">
                      Lớp {g}
                    </th>
                  ))}
                  <th className="py-2 pl-2 text-right font-medium">Tổng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] dark:divide-white/10 tabular-nums">
                {SUBJECT_LIST.map((sid) => {
                  const meta = SUBJECTS[sid];
                  return (
                    <tr key={sid}>
                      <td className="py-2.5 pr-3 font-medium" style={{ color: meta.color }}>
                        {meta.shortName}
                      </td>
                      {GRADE_COLS.map((g) => (
                        <td
                          key={g}
                          className="py-2.5 px-2 text-center font-mono text-[#374151] dark:text-[#CBD5E1]"
                        >
                          {stats.bySubjectGrade[sid][g]}
                        </td>
                      ))}
                      <td className="py-2.5 pl-2 text-right font-mono font-semibold text-[#111827] dark:text-white">
                        {stats.bySubject[sid]}
                      </td>
                    </tr>
                  );
                })}
                <tr className="bg-[#F6F7FB] dark:bg-[#0B0F19] font-semibold">
                  <td className="py-2.5 pr-3 pl-2 rounded-l-lg text-[#111827] dark:text-white">
                    Tổng cộng
                  </td>
                  {GRADE_COLS.map((g) => (
                    <td
                      key={g}
                      className="py-2.5 px-2 text-center font-mono text-[#111827] dark:text-white"
                    >
                      {stats.byGrade[g]}
                    </td>
                  ))}
                  <td className="py-2.5 pl-2 pr-2 rounded-r-lg text-right font-mono text-[#4F46E5] dark:text-[#818CF8]">
                    {stats.total}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2. Cài đặt Gemini API Key & Hồ sơ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        <section
          ref={apiKeySectionRef}
          id="gemini-api-key"
          className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4"
        >
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Gemini API Key cá nhân
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] leading-relaxed">
              Khóa được lưu riêng trong localStorage trên trình duyệt này và gọi thẳng Gemini API (BYOK) để dùng Thi thử AI, Gia sư AI, chấm ảnh và tạo thẻ ghi nhớ.{' '}
              <Link to="/guide" className="font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline">
                Xem hướng dẫn lấy key miễn phí
              </Link>
              .
            </p>
          </div>

          <div className="relative">
            <input
              ref={apiKeyInputRef}
              type={showKey ? 'text' : 'password'}
              value={apiKeyDraft}
              onChange={(e) => setApiKeyDraft(e.target.value)}
              placeholder="Dán khóa API Gemini của bạn..."
              autoComplete="off"
              className="w-full h-10 pl-3.5 pr-10 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm font-mono text-[#111827] dark:text-white placeholder:text-[#9CA3AF] placeholder:font-sans focus:outline-none focus:border-[#4F46E5]"
            />
            <button
              type="button"
              onClick={() => setShowKey((prev) => !prev)}
              aria-label={showKey ? 'Ẩn khóa API' : 'Hiện khóa API'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white cursor-pointer"
            >
              {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {keyStatus && (
            <div
              className={`text-xs flex items-center gap-1.5 ${
                keyStatus.ok
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {keyStatus.ok && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
              <span>{keyStatus.message}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSaveKey}
              className="px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Lưu khóa
            </button>
            <button
              type="button"
              onClick={handleTestKey}
              disabled={testingKey}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {testingKey && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>Kiểm tra khóa</span>
            </button>
            {settings.geminiApiKey && (
              <button
                type="button"
                onClick={() => {
                  setApiKeyDraft('');
                  updateSettings({ geminiApiKey: '' });
                  setKeyStatus(null);
                  showToast('Đã xóa API Key khỏi máy này.', 'info');
                }}
                className="px-3.5 py-2 rounded-xl text-sm font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer whitespace-nowrap"
              >
                Xóa khóa
              </button>
            )}
          </div>
        </section>

        {/* Hồ sơ & Giao diện */}
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#111827] dark:text-white">
            Hồ sơ &amp; Giao diện
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              <span>Tên của bạn</span>
              <input
                type="text"
                value={settings.studentName}
                onChange={(e) => updateSettings({ studentName: e.target.value })}
                placeholder="Ví dụ: Minh Anh"
                className="w-full h-10 px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm font-normal text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </label>

            <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              <span>Trường mục tiêu</span>
              <input
                type="text"
                value={settings.examGoalSchool}
                onChange={(e) => updateSettings({ examGoalSchool: e.target.value })}
                placeholder="Ví dụ: THPT Chu Văn An"
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm font-normal text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </label>

            <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8] sm:col-span-2">
              <span>Ngày thi tuyển sinh lớp 10 (dự kiến)</span>
              <input
                type="date"
                value={settings.examDate || getDefaultExamDate()}
                onChange={(e) => {
                  if (e.target.value) updateSettings({ examDate: e.target.value });
                }}
                className="w-full min-h-[44px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm font-normal text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </label>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-[#111827] dark:text-white">
                Chế độ màu nền
              </div>
              <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                {settings.theme === 'dark' ? 'Đang dùng chế độ tối dịu mắt' : 'Đang dùng chế độ sáng'}
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 cursor-pointer whitespace-nowrap"
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span>{settings.theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối'}</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 flex items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-[#111827] dark:text-white">
                Âm thanh hiệu ứng
              </div>
              <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                {settings.sfxEnabled !== false
                  ? 'Đang bật tiếng nhỏ khi trả lời, mở rương và lập kỷ lục'
                  : 'Đang tắt âm thanh trong trò chơi'}
              </div>
            </div>
            <button
              type="button"
              onClick={toggleSfx}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 cursor-pointer whitespace-nowrap"
            >
              {settings.sfxEnabled !== false ? (
                <Volume2 className="w-4 h-4 text-[#0D9488]" />
              ) : (
                <VolumeX className="w-4 h-4 text-[#6B7280]" />
              )}
              <span>{settings.sfxEnabled !== false ? 'Đang bật' : 'Đang tắt'}</span>
            </button>
          </div>

          <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 min-w-0">
              <ShieldCheck className="w-5 h-5 text-sky-500 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-medium text-[#111827] dark:text-white">
                  Khiên giữ chuỗi ({extras.streakShield.count}/{extras.streakShield.maxCount})
                </div>
                <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] truncate">
                  Tự bảo vệ chuỗi học nếu lỡ nghỉ 1 ngày
                </div>
              </div>
            </div>
            <Link
              to="/path"
              className="inline-flex items-center px-3.5 py-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-xs font-semibold text-[#4F46E5] dark:text-[#A5B4FC] hover:border-[#4F46E5]/50 whitespace-nowrap shrink-0"
            >
              Quản lý →
            </Link>
          </div>
        </section>
      </div>

      {/* 3. Sao lưu dữ liệu & Kho bài học */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Sao lưu &amp; Kho bài học
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums leading-relaxed">
              Đang có <strong>{stats.total}</strong> chuyên đề ({stats.examFocusCount} bài trọng tâm thi vào lớp 10).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={exportBackup}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4" />
            <span>Tải bản sao lưu</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-4 h-4" />
            <span>Khôi phục dữ liệu</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />

          <button
            type="button"
            onClick={reloadKnowledge}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Làm mới dữ liệu</span>
          </button>

          {!confirmResetAll ? (
            <button
              type="button"
              onClick={() => setConfirmResetAll(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" />
              <span>Đặt lại tiến độ</span>
            </button>
          ) : (
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  resetProgress();
                  setConfirmResetAll(false);
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-medium cursor-pointer whitespace-nowrap"
              >
                Xác nhận xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmResetAll(false)}
                className="px-3 py-2 rounded-xl text-xs font-medium text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] cursor-pointer"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 4. Sổ tay lỗi sai */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-[#111827] dark:text-white">
            Sổ tay lỗi sai ({filteredNotes.length})
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19]">
              <button
                type="button"
                onClick={() => setNoteFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  noteFilter === 'all'
                    ? 'bg-white dark:bg-[#1E293B] text-[#111827] dark:text-white shadow-sm'
                    : 'text-[#6B7280] dark:text-[#94A3B8]'
                }`}
              >
                Tất cả
              </button>
              {SUBJECT_LIST.map((sid) => (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setNoteFilter(sid)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                    noteFilter === sid
                      ? 'text-white'
                      : 'text-[#6B7280] dark:text-[#94A3B8]'
                  }`}
                  style={noteFilter === sid ? { backgroundColor: SUBJECTS[sid].color } : undefined}
                >
                  {SUBJECTS[sid].shortName}
                </button>
              ))}
            </div>

            {wrongNotes.length > 0 &&
              (!confirmClearNotes ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearNotes(true)}
                  className="text-xs font-medium text-rose-700 dark:text-rose-400 hover:underline cursor-pointer whitespace-nowrap"
                >
                  Xóa hết
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      clearWrongNotes();
                      setConfirmClearNotes(false);
                    }}
                    className="font-semibold text-rose-600 dark:text-rose-400 cursor-pointer"
                  >
                    Đồng ý xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearNotes(false)}
                    className="text-[#6B7280] dark:text-[#94A3B8] cursor-pointer"
                  >
                    Hủy
                  </button>
                </div>
              ))}
          </div>
        </div>

        {filteredNotes.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
            Chưa có câu hỏi nào trong sổ tay lỗi sai. Các câu làm sai khi luyện đề hoặc lưu thủ
            công sẽ xuất hiện tại đây.
          </p>
        ) : (
          <div className="divide-y divide-[#E5E7EB] dark:divide-white/10">
            {filteredNotes.map((note) => {
              const meta = SUBJECTS[note.subject];
              return (
                <article key={note.id} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5">
                      <span className="font-semibold" style={{ color: meta.color }}>
                        {meta.shortName}
                      </span>
                      {note.grade && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Lớp {note.grade}</span>
                        </>
                      )}
                      {note.correctAnswer && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Đáp án đúng: {note.correctAnswer}</span>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeWrongNote(note.id)}
                      className="min-h-[36px] px-2.5 rounded-lg text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Đã khắc phục
                    </button>
                  </div>

                  <MathMarkdown content={note.question} className="font-medium" />
                  <MathMarkdown
                    content={note.explanation}
                    className="text-sm text-[#4B5563] dark:text-[#CBD5E1]"
                  />
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
