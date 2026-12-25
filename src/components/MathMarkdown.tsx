import { memo, useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MathMarkdownProps {
  content: string;
  className?: string;
  isStreaming?: boolean;
}

const STREAM_THROTTLE_MS = 60;

// Module-level plugin arrays so ReactMarkdown never re-initializes remark/rehype pipelines
const REMARK_PLUGINS = [
  remarkMath,
  [remarkGfm, { singleTilde: false }],
] as Parameters<typeof ReactMarkdown>[0]['remarkPlugins'];

const REHYPE_KATEX_OPTIONS = {
  strict: false,
  throwOnError: false,
  errorColor: '#6B7280',
};

const REHYPE_PLUGINS = [
  [rehypeKatex, REHYPE_KATEX_OPTIONS],
] as Parameters<typeof ReactMarkdown>[0]['rehypePlugins'];

const KNOWN_LATEX_COMMANDS =
  'frac|dfrac|tfrac|cfrac|sqrt|Delta|delta|pi|Pi|sin|cos|tan|cot|arcsin|arccos|arctan|log|ln|lim|sum|prod|int|oint|infty|cdot|times|div|pm|mp|neq|ne|leq|le|geq|ge|approx|equiv|propto|Rightarrow|Leftarrow|Leftrightarrow|rightarrow|leftarrow|leftrightarrow|to|mapsto|in|notin|subset|subseteq|supset|supseteq|cup|cap|emptyset|forall|exists|alpha|beta|gamma|theta|lambda|mu|sigma|omega|Omega|varphi|phi|rho|tau|eps|varepsilon|circ|deg|angle|widehat|triangle|perp|parallel|vec|overrightarrow|overline|underline|hat|bar|tilde|dot|ddot|text|mathrm|mathbf|mathit|mathbb|left|right|big|Big|bigg|Bigg|begin|end|cases|quad|qquad|boxed|binom|choose|gcd|lcm|mod';

const DOUBLE_ESCAPED_CMD_RE = new RegExp(
  `\\\\\\\\(${KNOWN_LATEX_COMMANDS})(?![a-zA-Z])`,
  'g'
);

// Matches raw control chars accidentally produced when JSON strings drop a backslash
const BROKEN_CONTROL_CHAR_FIXES: Array<[RegExp, string]> = [
  [/\x0c(rac|orall)/g, '\\f$1'],
  [/\x09(ext|imes|an|riangle|heta|o|frac|au)/g, '\\t$1'],
  [/\x08(eta|egin|ar|inom|oxed|ig|igg)/g, '\\b$1'],
  [/\x0d(ight|ho|angle)/g, '\\r$1'],
];

const VIETNAMESE_ACCENT_RE =
  /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/;

function repairEscapedLatex(text: string): string {
  let out = text;

  // Recover control characters produced by single-escaped JSON sequences (\frac -> \x0crac, etc.)
  for (const [pattern, replacement] of BROKEN_CONTROL_CHAR_FIXES) {
    out = out.replace(pattern, replacement);
  }

  // Collapse double-escaped delimiters \\(, \\), \\[, \\]
  out = out
    .replace(/\\\\\(/g, '\\(')
    .replace(/\\\\\)/g, '\\)')
    .replace(/\\\\\[/g, '\\[')
    .replace(/\\\\\]/g, '\\]');

  // Collapse double-escaped known LaTeX commands (leaves row breaks like \\ before whitespace/newline intact)
  out = out.replace(DOUBLE_ESCAPED_CMD_RE, '\\$1');

  // Fix stray literal `\n` only when clearly escaped between prose (avoid touching `\neq`, `\notin`, `\nu`)
  out = out.replace(/\\n(?![a-zA-Z])/g, '\n');

  return out;
}

function tightenInlineMathSpaces(math: string): string {
  // remark-math fails to recognize $ x + 1 $ when spaces touch the $ delimiter
  return math.trim();
}

interface SplitMathResult {
  safeMarkdown: string;
  pendingText: string;
}

function findUnclosedMathStart(text: string): number {
  const candidates: number[] = [];

  // 1. Kiểm tra cặp $$ đang mở dở (chưa đóng)
  const doubleDollarMatches: number[] = [];
  for (let i = 0; i < text.length - 1; i += 1) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 1;
      continue;
    }
    if (text[i] === '$' && text[i + 1] === '$') {
      doubleDollarMatches.push(i);
      i += 1;
    }
  }
  if (doubleDollarMatches.length % 2 === 1) {
    candidates.push(doubleDollarMatches[doubleDollarMatches.length - 1]);
  }

  // 2. Kiểm tra \[ chưa có \] đóng lại
  const lastOpenBracket = text.lastIndexOf('\\[');
  if (lastOpenBracket !== -1 && text.indexOf('\\]', lastOpenBracket + 2) === -1) {
    candidates.push(lastOpenBracket);
  }

  // 3. Kiểm tra \( chưa có \) đóng lại
  const lastOpenParen = text.lastIndexOf('\\(');
  if (lastOpenParen !== -1 && text.indexOf('\\)', lastOpenParen + 2) === -1) {
    candidates.push(lastOpenParen);
  }

  // 4. Kiểm tra dấu $ đơn lẻ (bỏ qua \$ và $$)
  const singleDollarPositions: number[] = [];
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 1;
      continue;
    }
    if (text[i] === '$' && text[i + 1] === '$') {
      i += 1;
      continue;
    }
    if (text[i] === '$') {
      singleDollarPositions.push(i);
    }
  }
  if (singleDollarPositions.length % 2 === 1) {
    candidates.push(singleDollarPositions[singleDollarPositions.length - 1]);
  }

  if (candidates.length === 0) return -1;
  return Math.min(...candidates);
}

function splitMathForStreaming(raw: string, isStreaming: boolean): SplitMathResult {
  if (!raw) return { safeMarkdown: '', pendingText: '' };

  // 1. Protect fenced code blocks and inline code spans before touching LaTeX/math delimiters
  const codePlaceholders: string[] = [];
  const protect = (match: string): string => {
    const token = `\uE000CODE_${codePlaceholders.length}\uE001`;
    codePlaceholders.push(match);
    return token;
  };

  let text = raw.replace(/```[\s\S]*?```|`[^`\n]+`/g, protect);

  // 2. Repair escaped LaTeX commands and broken control characters from JSON / AI output
  text = repairEscapedLatex(text);

  // 3. Convert completed display math \[ ... \] (including multiline) -> $$ ... $$
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner: string) => {
    const cleaned = inner.trim();
    return cleaned ? `\n$$\n${cleaned}\n$$\n` : '';
  });

  // 4. Convert completed inline math \( ... \) -> $ ... $
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, inner: string) => {
    const cleaned = tightenInlineMathSpaces(inner);
    return cleaned ? `$${cleaned}$` : '';
  });

  // 5. Isolate completed display $$ ... $$ blocks so we never split inside them
  const displayPlaceholders: string[] = [];
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner: string) => {
    const cleaned = inner.trim();
    const token = `\uE000DISP_${displayPlaceholders.length}\uE001`;
    displayPlaceholders.push(`\n$$\n${cleaned}\n$$\n`);
    return token;
  });

  // 6. While streaming, isolate any trailing unclosed math segment ($$, $, \[, \() as plain text
  //    so KaTeX never receives half-typed LaTeX that could freeze Chrome
  let pendingText = '';
  if (isStreaming) {
    const unclosedStart = findUnclosedMathStart(text);
    if (unclosedStart !== -1) {
      pendingText = text.slice(unclosedStart);
      text = text.slice(0, unclosedStart);
    }
  }

  // 7. Fix inline $ ... $ spacing so remark-math always parses it before remark-gfm touches _ or *
  text = text.replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (full, inner: string) => {
    // Preserve clear currency like "$50 and $100" when there are no math tokens
    if (/^\d+(?:[.,]\d+)?\s+(?:and|or|đến|và|đồng|USD)\b/i.test(inner)) {
      return full;
    }
    const cleaned = tightenInlineMathSpaces(inner);
    if (!cleaned) return full;
    return `$${cleaned}$`;
  });

  const restorePlaceholders = (input: string): string => {
    let restored = input.replace(/\uE000DISP_(\d+)\uE001/g, (_, idx: string) => {
      return displayPlaceholders[Number(idx)] ?? '';
    });
    restored = restored.replace(/\uE000CODE_(\d+)\uE001/g, (_, idx: string) => {
      return codePlaceholders[Number(idx)] ?? '';
    });
    return restored;
  };

  return {
    safeMarkdown: restorePlaceholders(text),
    pendingText: restorePlaceholders(pendingText),
  };
}

export function preprocessMathMarkdown(raw: string, isStreaming = false): string {
  const { safeMarkdown, pendingText } = splitMathForStreaming(raw, isStreaming);
  return pendingText ? `${safeMarkdown}${pendingText}` : safeMarkdown;
}

function useThrottledValue<T>(value: T, active: boolean, intervalMs: number): T {
  const [throttled, setThrottled] = useState(value);
  const lastUpdatedRef = useRef<number>(0);
  const pendingRef = useRef<number | null>(null);
  const latestRef = useRef(value);
  latestRef.current = value;

  useEffect(() => {
    if (!active) {
      if (pendingRef.current !== null) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
      lastUpdatedRef.current = performance.now();
      setThrottled(value);
      return;
    }

    const now = performance.now();
    const elapsed = now - lastUpdatedRef.current;

    if (elapsed >= intervalMs) {
      if (pendingRef.current !== null) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
      lastUpdatedRef.current = now;
      setThrottled(value);
      return;
    }

    if (pendingRef.current === null) {
      pendingRef.current = window.setTimeout(() => {
        pendingRef.current = null;
        lastUpdatedRef.current = performance.now();
        setThrottled(latestRef.current);
      }, intervalMs - elapsed);
    }
  }, [value, active, intervalMs]);

  useEffect(() => {
    return () => {
      if (pendingRef.current !== null) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
    };
  }, []);

  return throttled;
}

export const MathMarkdown = memo(function MathMarkdown({
  content,
  className = '',
  isStreaming = false,
}: MathMarkdownProps) {
  const effectiveContent = useThrottledValue(content, isStreaming, STREAM_THROTTLE_MS);

  const { safeMarkdown, pendingText } = useMemo(
    () => splitMathForStreaming(effectiveContent, isStreaming),
    [effectiveContent, isStreaming]
  );

  if (!safeMarkdown && !pendingText) return null;

  return (
    <div
      className={`text-sm sm:text-[15px] leading-relaxed text-[#1F2937] dark:text-[#E2E8F0] space-y-2.5 break-words [&_strong]:font-semibold [&_strong]:text-[#111827] dark:[&_strong]:text-white [&_em]:italic [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_code]:font-mono [&_code]:text-[0.88em] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded-md [&_code]:bg-[#F1F5F9] dark:[&_code]:bg-white/10 [&_code]:text-[#0F172A] dark:[&_code]:text-[#E2E8F0] [&_pre]:overflow-x-auto [&_pre]:p-3 [&_pre]:rounded-xl [&_pre]:bg-[#F1F5F9] dark:[&_pre]:bg-[#0B0F19] [&_table]:w-full [&_table]:border-collapse [&_th]:text-left [&_th]:font-semibold [&_th]:p-2 [&_th]:border [&_th]:border-[#E5E7EB] dark:[&_th]:border-white/10 [&_td]:p-2 [&_td]:border [&_td]:border-[#E5E7EB] dark:[&_td]:border-white/10 [&_h1]:text-lg [&_h1]:font-bold [&_h2]:text-base [&_h2]:font-bold [&_h3]:text-sm [&_h3]:font-semibold [&_.katex-display]:overflow-x-auto [&_.katex-display]:overflow-y-hidden [&_.katex-display]:max-w-full [&_.katex-display]:py-1 ${className}`}
    >
      {safeMarkdown && (
        <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={REHYPE_PLUGINS}>
          {safeMarkdown}
        </ReactMarkdown>
      )}
      {pendingText && (
        <span className="inline whitespace-pre-wrap text-[#4B5563] dark:text-[#94A3B8] font-mono text-[0.9em]">
          {pendingText}
        </span>
      )}
    </div>
  );
});

function isPureLatexBlock(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.includes('$')) return false;
  if (VIETNAMESE_ACCENT_RE.test(trimmed)) {
    return false;
  }
  return /[\\^_=+*/<>±≠≤≥→⇒⇔·×√πΔαβθ]/.test(trimmed);
}

export function normalizeFormulaLatex(raw: string): { content: string; isCenteredMath: boolean } {
  const repaired = repairEscapedLatex(raw).trim();
  if (!repaired) return { content: '', isCenteredMath: false };

  // Đã có cặp \[...\]
  if (repaired.startsWith('\\[') && repaired.endsWith('\\]')) {
    return { content: `$$\n${repaired.slice(2, -2).trim()}\n$$`, isCenteredMath: true };
  }

  // Đã có cặp \(...\)
  if (repaired.startsWith('\\(') && repaired.endsWith('\\)')) {
    return { content: `$$\n${repaired.slice(2, -2).trim()}\n$$`, isCenteredMath: true };
  }

  // Đã có cặp $$...$$ ở 2 đầu và không chứa $ lẻ ở giữa
  if (repaired.startsWith('$$') && repaired.endsWith('$$') && !repaired.slice(2, -2).includes('$')) {
    return { content: repaired, isCenteredMath: true };
  }

  // Đã có cặp $...$ đơn ở 2 đầu
  if (repaired.startsWith('$') && repaired.endsWith('$') && !repaired.slice(1, -1).includes('$')) {
    return { content: `$$${repaired.slice(1, -1).trim()}$$`, isCenteredMath: true };
  }

  // Chuỗi đã chứa $...$ xen lẫn tiếng Việt -> giữ nguyên
  if (repaired.includes('$')) {
    return { content: repaired, isCenteredMath: false };
  }

  // Chuỗi thuần LaTeX / ký hiệu toán học -> bọc $$...$$
  if (isPureLatexBlock(repaired)) {
    return { content: `$$${repaired}$$`, isCenteredMath: true };
  }

  return { content: repaired, isCenteredMath: false };
}

export const FormulaBlock = memo(function FormulaBlock({ formula }: { formula: string }) {
  const normalized = useMemo(() => {
    if (!formula?.trim()) return null;
    return normalizeFormulaLatex(formula);
  }, [formula]);

  if (!normalized) return null;

  return (
    <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 px-4 py-3 overflow-x-auto">
      <MathMarkdown
        content={normalized.content}
        className={normalized.isCenteredMath ? 'text-center [&_.katex-display]:my-1!' : 'text-left'}
      />
    </div>
  );
});
