import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  ImagePlus,
  KeyRound,
  Layers,
  MessageSquareText,
  Settings,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';

const STEPS_GET_KEY = [
  {
    title: 'Bước 1: Mở Google AI Studio',
    desc: (
      <>
        Truy cập{' '}
        <a
          href="https://aistudio.google.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
        >
          aistudio.google.com
        </a>{' '}
        và đăng nhập bằng tài khoản Google cá nhân của bạn.
      </>
    ),
  },
  {
    title: 'Bước 2: Tạo API Key miễn phí',
    desc: (
      <>
        Mở trang{' '}
        <a
          href="https://aistudio.google.com/apikey"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
        >
          aistudio.google.com/apikey
        </a>
        , chọn Create API key rồi sao chép chuỗi khóa vừa tạo.
      </>
    ),
  },
  {
    title: 'Bước 3: Dán vào ô nhập key trong ứng dụng',
    desc: 'Mở tab Tiến độ & Cài đặt, dán khóa vào ô Gemini API Key cá nhân, bấm "Lưu khóa" rồi bấm "Kiểm tra khóa".',
  },
] as const;

const MAIN_FEATURES = [
  {
    to: '/knowledge',
    title: 'Ôn kiến thức',
    desc: 'Hệ thống chuyên đề Toán, Ngữ văn, Tiếng Anh và KHTN lớp 6–9 kèm công thức KaTeX.',
    icon: BookOpen,
  },
  {
    to: '/flashcards',
    title: 'Thẻ ghi nhớ',
    desc: 'Lật thẻ nhớ nhanh lý thuyết, từ vựng và tạo thêm bộ thẻ mới bằng AI.',
    icon: Layers,
  },
  {
    to: '/practice',
    title: 'Luyện đề',
    desc: 'Tự luyện đề thi thử bám sát cấu trúc tuyển sinh vào lớp 10 và xem giải thích từng câu.',
    icon: ClipboardCheck,
  },
  {
    to: '/tutor',
    title: 'Gia sư AI & Hỏi AI',
    desc: 'Hỏi bài nhanh 3 bước hoặc gửi ảnh chụp đề, bài làm để chấm và sửa trình bày.',
    icon: MessageSquareText,
  },
] as const;

export function GuidePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
          Hướng dẫn sử dụng
        </h1>
        <p className="mt-1 text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Cách lấy API Key miễn phí, dán ảnh chấm nháp bài làm và xử lý nhanh khi gặp lỗi mạng hoặc giới hạn lượt gọi.
        </p>
      </div>

      {/* 1. Lấy và dùng API Key miễn phí (BYOK) */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] dark:bg-[#4F46E5]/15 text-[#4F46E5] dark:text-[#A5B4FC] shrink-0">
            <KeyRound className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Cách lấy Gemini API Key miễn phí &amp; cấu hình
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
              Ứng dụng chạy trực tiếp từ trình duyệt của bạn (BYOK). Bạn không cần tài khoản chung hay proxy trung gian.
            </p>
          </div>
        </div>

        <ol className="space-y-3">
          {STEPS_GET_KEY.map((step) => (
            <li
              key={step.title}
              className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-1"
            >
              <div className="text-sm font-semibold text-[#111827] dark:text-white">{step.title}</div>
              <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/settings"
            state={{ focusApiKey: true }}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors"
          >
            <Settings className="w-4 h-4" />
            <span>Mở ô nhập key trong Cài đặt</span>
          </Link>
        </div>

        <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-500/10 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm text-emerald-900 dark:text-emerald-100">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
          <p className="leading-relaxed">
            Khóa chỉ lưu cục bộ trong <strong>localStorage</strong> trên thiết bị này. Không chia sẻ ảnh chụp hoặc gửi khóa cá nhân của bạn cho người khác. Nếu dùng máy công cộng, hãy bấm &quot;Xóa khóa&quot; sau khi học xong.
          </p>
        </div>
      </section>

      {/* 2. Chấm & sửa nháp ảnh */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFEFF] dark:bg-cyan-500/15 text-[#0891B2] dark:text-cyan-300 shrink-0">
            <ImagePlus className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Cách dán ảnh &amp; chấm nháp bài làm
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
              Dùng được ở cả trang <strong>Gia sư AI</strong> và nút nổi <strong>Hỏi AI</strong> ở góc dưới phải.
            </p>
          </div>
        </div>

        <ul className="space-y-2.5 text-sm text-[#374151] dark:text-[#CBD5E1] list-disc pl-5 leading-relaxed">
          <li>
            <strong>Dán nhanh từ clipboard:</strong> chụp màn hình hoặc copy ảnh rồi nhấn{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-[#F3F4F6] dark:bg-white/10 font-mono text-xs">
              Ctrl+V
            </kbd>{' '}
            (Windows) hoặc{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-[#F3F4F6] dark:bg-white/10 font-mono text-xs">
              Cmd+V
            </kbd>{' '}
            (macOS) ngay trong ô nhập câu hỏi.
          </li>
          <li>
            <strong>Chọn ảnh từ máy hoặc điện thoại:</strong> nhấn biểu tượng thêm ảnh cạnh ô nhập (tối đa 3 ảnh/lần).
          </li>
          <li>
            <strong>Tự động nén nhẹ trước khi gửi:</strong> ảnh được thu gọn ngay trên trình duyệt để gửi nhanh và tiết kiệm dung lượng mạng.
          </li>
          <li>
            <strong>Mẹo chụp rõ để chấm chuẩn:</strong> đặt thẳng giấy dưới ánh sáng đều, chụp trọn một câu hỏi/bài làm và ghi thêm yêu cầu ngắn nếu cần (ví dụ: &quot;chấm câu b giúp mình&quot;).
          </li>
        </ul>

        <Link
          to="/tutor"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline"
        >
          <span>Mở Gia sư AI để thử ngay</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      {/* 3. Các tính năng chính */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF3C7] dark:bg-amber-500/15 text-[#D97706] dark:text-amber-300 shrink-0">
            <Sparkles className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Các tính năng chính
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
              Không có API Key bạn vẫn xem bài học, dùng Flashcard sẵn, máy tính khoa học và làm đề bình thường.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MAIN_FEATURES.map(({ to, title, desc, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 p-4 space-y-1.5 transition-colors"
            >
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827] dark:text-white">
                <Icon className="w-4 h-4 text-[#4F46E5] dark:text-[#A5B4FC]" />
                <span>{title}</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Xử lý lỗi 429 & mạng yếu */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Xử lý khi gặp lỗi 429 hoặc mạng yếu
            </h2>
            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
              Ứng dụng tự động chuyển sang model dự phòng theo thứ tự ưu tiên tốc độ khi có lỗi tạm thời.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-1.5">
            <div className="font-semibold text-[#111827] dark:text-white">
              Lỗi 429 (chạm giới hạn lượt miễn phí)
            </div>
            <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
              Chờ 20–60 giây rồi gửi lại; hạn chế bấm gửi liên tục trong lúc AI đang trả lời. Khi cần tạo đề dài, nên chọn số câu ít hơn (5–10 câu/lần).
            </p>
          </div>

          <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-semibold text-[#111827] dark:text-white">
              <WifiOff className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8]" />
              <span>Mạng yếu hoặc ngắt giữa chừng</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
              Bấm nút <strong>&quot;Tiếp tục trả lời&quot;</strong> ngay dưới tin nhắn bị dừng để AI viết nối tiếp mà không mất phần đã tạo. Nếu gửi ảnh, thử gửi 1 ảnh/lần.
            </p>
          </div>

          <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-1.5 md:col-span-2">
            <div className="font-semibold text-[#111827] dark:text-white">
              Lỗi khóa không hợp lệ (400 / 401 / 403)
            </div>
            <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
              Mở lại <strong>Tiến độ &amp; Cài đặt</strong>, kiểm tra không dán thừa khoảng trắng, tạo khóa mới tại Google AI Studio nếu khóa cũ đã bị thu hồi rồi bấm &quot;Kiểm tra khóa&quot;.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
