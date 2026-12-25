import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MathMarkdownProps {
  content: string;
  className?: string;
}

export function MathMarkdown({ content, className = '' }: MathMarkdownProps) {
  if (!content) return null;

  return (
    <div
      className={`text-sm sm:text-[15px] leading-relaxed text-[#1F2937] dark:text-[#E2E8F0] space-y-2.5 [&_strong]:font-semibold [&_strong]:text-[#111827] dark:[&_strong]:text-white [&_em]:italic [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_code]:font-mono [&_code]:text-[0.88em] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:bg-[#F1F5F9] dark:[&_code]:bg-white/10 [&_code]:text-[#0F172A] dark:[&_code]:text-[#E2E8F0] [&_pre]:overflow-x-auto [&_pre]:p-3 [&_pre]:rounded-xl [&_pre]:bg-[#F1F5F9] dark:[&_pre]:bg-[#0B0F19] [&_table]:w-full [&_table]:border-collapse [&_th]:text-left [&_th]:font-semibold [&_th]:p-2 [&_th]:border [&_th]:border-[#E5E7EB] dark:[&_th]:border-white/10 [&_td]:p-2 [&_td]:border [&_td]:border-[#E5E7EB] dark:[&_td]:border-white/10 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:text-base [&_h2]:font-bold [&_h3]:text-sm [&_h3]:font-semibold ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}

const VIETNAMESE_ACCENT_RE =
  /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/;

function isPureLatexBlock(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.includes('$')) return false;
  // Nếu chứa tiếng Việt có dấu và không phải chuỗi bắt đầu bằng lệnh LaTeX thuần (\frac, \begin...)
  if (VIETNAMESE_ACCENT_RE.test(trimmed)) {
    return false;
  }
  // Chỉ bọc $$ nếu thực sự là biểu thức/công thức toán-lý-hóa
  return /[\\^_=+*/<>±≠≤≥→⇒⇔·×√πΔαβθ]/.test(trimmed);
}

export function normalizeFormulaLatex(raw: string): { content: string; isCenteredMath: boolean } {
  const trimmed = raw.trim();
  if (!trimmed) return { content: '', isCenteredMath: false };

  // Đã có cặp $$...$$ ở 2 đầu và không chứa $ lẻ ở giữa
  if (trimmed.startsWith('$$') && trimmed.endsWith('$$') && !trimmed.slice(2, -2).includes('$')) {
    return { content: trimmed, isCenteredMath: true };
  }

  // Đã có cặp $...$ đơn ở 2 đầu
  if (trimmed.startsWith('$') && trimmed.endsWith('$') && !trimmed.slice(1, -1).includes('$')) {
    return { content: `$$${trimmed.slice(1, -1)}$$`, isCenteredMath: true };
  }

  // Chuỗi đã chứa $...$ xen lẫn tiếng Việt -> giữ nguyên, không bọc $$ lần 2
  if (trimmed.includes('$')) {
    return { content: trimmed, isCenteredMath: false };
  }

  // Chuỗi thuần LaTeX / ký hiệu toán học -> bọc $$...$$
  if (isPureLatexBlock(trimmed)) {
    return { content: `$$${trimmed}$$`, isCenteredMath: true };
  }

  // Văn bản tiếng Việt thuần (quy tắc, phương pháp, phân loại...) -> hiển thị chữ bình thường
  return { content: trimmed, isCenteredMath: false };
}

export function FormulaBlock({ formula }: { formula: string }) {
  if (!formula?.trim()) return null;
  const { content, isCenteredMath } = normalizeFormulaLatex(formula);

  return (
    <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 px-4 py-3 overflow-x-auto">
      <MathMarkdown
        content={content}
        className={isCenteredMath ? 'text-center [&_.katex-display]:my-1!' : 'text-left'}
      />
    </div>
  );
}
