import { memo, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MathMarkdownProps {
  content: string;
  className?: string;
  isStreaming?: boolean;
  compact?: boolean;
}

const STREAM_MIN_INTERVAL_MS = 60;
const STREAM_FLUSH_INTERVAL_MS = 120;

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

const COMPACT_COMPONENTS = {
  p: ({ children }: { children?: ReactNode }) => <span>{children}</span>,
} as Parameters<typeof ReactMarkdown>[0]['components'];

const KNOWN_LATEX_COMMANDS =
  'frac|dfrac|tfrac|cfrac|sqrt|Delta|delta|pi|Pi|sin|cos|tan|cot|arcsin|arccos|arctan|log|ln|lim|sum|prod|int|oint|infty|cdot|times|div|pm|mp|neq|ne|leq|le|geq|ge|approx|equiv|propto|sim|simeq|cong|Rightarrow|Leftarrow|Leftrightarrow|rightarrow|leftarrow|leftrightarrow|xrightarrow|xrightleftharpoons|rightleftharpoons|to|mapsto|implies|iff|therefore|because|in|notin|subset|subseteq|supset|supseteq|setminus|cup|cap|emptyset|varnothing|forall|exists|alpha|beta|gamma|theta|lambda|mu|sigma|omega|Omega|varphi|phi|rho|tau|eps|varepsilon|circ|deg|angle|widehat|triangle|perp|parallel|mid|vec|overrightarrow|overline|underline|hat|bar|tilde|dot|ddot|frown|overset|underset|text|mathrm|mathbf|mathit|mathbb|mathcal|operatorname|left|right|big|Big|bigg|Bigg|begin|end|cases|quad|qquad|boxed|binom|choose|gcd|lcm|mod|min|max|dots|cdots|ldots|vdots|uparrow|downarrow|AA|cancel';

const DOUBLE_ESCAPED_CMD_RE = new RegExp(
  `\\\\\\\\(${KNOWN_LATEX_COMMANDS})(?![a-zA-Z])`,
  'g'
);

const BARE_LATEX_CMD_RE =
  /\\(?:frac|dfrac|tfrac|cfrac|sqrt|text|mathrm|mathbb|mathcal|operatorname|Delta|delta|pi|sin|cos|tan|cot|log|ln|lim|sum|prod|int|infty|cdot|times|div|pm|mp|neq|ne|leq|le|geq|ge|approx|equiv|propto|sim|simeq|cong|Rightarrow|Leftarrow|Leftrightarrow|rightarrow|leftarrow|leftrightarrow|xrightarrow|xrightleftharpoons|rightleftharpoons|implies|iff|therefore|because|in|notin|subset|subseteq|supset|supseteq|cup|cap|emptyset|varnothing|forall|exists|alpha|beta|gamma|theta|lambda|mu|sigma|omega|Omega|varphi|phi|circ|deg|angle|widehat|triangle|perp|parallel|vec|overrightarrow|overline|underline|overset|underset|frown|left|right|begin|end|boxed|dots|cdots|ldots|uparrow|downarrow)(?![a-zA-Z])/;

// Matches raw control chars accidentally produced when JSON strings drop a backslash
const BROKEN_CONTROL_CHAR_FIXES: Array<[RegExp, string]> = [
  [/\x0c(rac|orall|rown)/g, '\\f$1'],
  [/\x09(ext|imes|an|riangle|heta|o|frac|au|ilde|herefore)/g, '\\t$1'],
  [/\x08(eta|egin|ar|inom|oxed|ig|igg|ecause)/g, '\\b$1'],
  [/\x0d(ightleftharpoons|ightarrow|ight|ho|angle)/g, '\\r$1'],
];

const VIETNAMESE_ACCENT_RE =
  /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđÀÁẢÃẠĂẰẮẲẴẶÂẦẤẨẪẬÈÉẺẼẸÊỀẾỂỄỆÌÍỈĨỊÒÓỎÕỌÔỒỐỔỖỘƠỜỚỞỠỢÙÚỦŨỤƯỪỨỬỮỰỲÝỶỸỴĐ]/;

function stripTextCommandContents(raw: string): string {
  // Remove nested braces inside \text{...}, \operatorname{...}, \mathrm{...}, \mathbf{...}
  let out = raw;
  for (let pass = 0; pass < 3; pass += 1) {
    out = out.replace(/\\(?:text|operatorname|mathrm|mathbf|mathit)\{[^{}]*\}/g, ' ');
  }
  return out;
}

export function repairEscapedLatex(text: string): string {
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

function findUnclosedFenceStart(text: string): number {
  const fenceRe = /^(`{3,}|~{3,})[^\r\n]*/gm;
  let openChar = '';
  let openLen = 0;
  let openIndex = -1;
  let match: RegExpExecArray | null;

  while ((match = fenceRe.exec(text)) !== null) {
    const marker = match[1];
    const ch = marker[0];
    const len = marker.length;
    if (!openChar) {
      openChar = ch;
      openLen = len;
      openIndex = match.index;
    } else if (ch === openChar && len >= openLen && match[0].trim() === marker) {
      openChar = '';
      openLen = 0;
      openIndex = -1;
    }
  }
  return openIndex;
}

function findUnclosedInlineCodeStart(text: string): number {
  const positions: number[] = [];
  for (let i = 0; i < text.length; i += 1) {
    if (text[i] === '\\' && text[i + 1] === '`') {
      i += 1;
      continue;
    }
    if (text[i] === '`') {
      positions.push(i);
    }
  }
  if (positions.length % 2 === 1) {
    return positions[positions.length - 1];
  }
  return -1;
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

  // 5. Kiểm tra dấu ` inline chưa đóng
  const unclosedInlineCode = findUnclosedInlineCodeStart(text);
  if (unclosedInlineCode !== -1) {
    candidates.push(unclosedInlineCode);
  }

  if (candidates.length === 0) return -1;
  return Math.min(...candidates);
}

function isPureLatexBlock(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.includes('$')) return false;
  // Ignore Vietnamese accents inside \text{...} / \operatorname{...} so formulas like
  // \sin\alpha = \frac{\text{đối}}{\text{huyền}} or \text{Statement: } S + V are recognized
  const outsideText = stripTextCommandContents(trimmed);
  if (VIETNAMESE_ACCENT_RE.test(outsideText)) {
    return false;
  }
  if (BARE_LATEX_CMD_RE.test(trimmed)) {
    return true;
  }
  return /[\\^_=+*/<>±≠≤≥→⇒⇔·×√πΔαβθ]/.test(outsideText) && !/\b[A-Za-z]{4,}\s+[A-Za-z]{4,}\s+[A-Za-z]{4,}\b/.test(outsideText);
}

function autoWrapBareLatexLines(text: string, compact: boolean): string {
  // Only wrap whole lines that contain zero `$` delimiters and are pure LaTeX expressions
  return text
    .split('\n')
    .map((line) => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.includes('$') || trimmed.includes('`')) return line;
      if (trimmed.includes('\uE000')) return line;
      if (!BARE_LATEX_CMD_RE.test(trimmed)) return line;
      // Skip markdown bullet labels unless the whole body is LaTeX
      const strippedBullet = trimmed.replace(/^[-*]\s+/, '');
      if (isPureLatexBlock(strippedBullet)) {
        const prefix = trimmed.slice(0, trimmed.length - strippedBullet.length);
        return compact
          ? `${prefix}$${strippedBullet}$`
          : `${prefix}\n$$\n${strippedBullet}\n$$\n`;
      }
      return line;
    })
    .join('\n');
}

function splitMathForStreaming(
  raw: string,
  isStreaming: boolean,
  compact = false
): SplitMathResult {
  if (!raw) return { safeMarkdown: '', pendingText: '' };

  // 0. While streaming, isolate any trailing unclosed fenced code block (``` or ~~~) FIRST
  //    so LaTeX/math repair never corrupts partially streamed code blocks
  let workingRaw = raw;
  let unclosedFenceTail = '';
  if (isStreaming) {
    const unclosedFenceIdx = findUnclosedFenceStart(workingRaw);
    if (unclosedFenceIdx !== -1) {
      unclosedFenceTail = workingRaw.slice(unclosedFenceIdx);
      workingRaw = workingRaw.slice(0, unclosedFenceIdx);
    }
  }

  // 1. Protect completed fenced code blocks and inline code spans before touching LaTeX/math delimiters
  const codePlaceholders: string[] = [];
  const protect = (match: string): string => {
    const token = `\uE000CODE_${codePlaceholders.length}\uE001`;
    codePlaceholders.push(match);
    return token;
  };

  let text = workingRaw.replace(/```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]+`/g, protect);

  // 2. Repair escaped LaTeX commands and broken control characters from JSON / AI output
  text = repairEscapedLatex(text);

  // 3. Convert completed display math \[ ... \] (including multiline) -> $$ ... $$ (or inline in compact mode)
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, (_, inner: string) => {
    const cleaned = inner.trim();
    if (!cleaned) return '';
    return compact ? `$${cleaned.replace(/\s*\n\s*/g, ' ')}$` : `\n$$\n${cleaned}\n$$\n`;
  });

  // 4. Convert completed inline math \( ... \) -> $ ... $
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, inner: string) => {
    const cleaned = tightenInlineMathSpaces(inner);
    return cleaned ? `$${cleaned}$` : '';
  });

  // 5. Isolate completed display $$ ... $$ blocks (convert to inline $...$ in compact buttons/cards)
  const displayPlaceholders: string[] = [];
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner: string) => {
    const cleaned = inner.trim();
    if (!cleaned) return '';
    if (compact) {
      return `$${cleaned.replace(/\s*\n\s*/g, ' ')}$`;
    }
    const token = `\uE000DISP_${displayPlaceholders.length}\uE001`;
    displayPlaceholders.push(`\n$$\n${cleaned}\n$$\n`);
    return token;
  });

  // 6. While streaming, isolate any trailing unclosed math or inline-code segment ($$, $, \[, \(, `)
  //    as plain text so KaTeX and ReactMarkdown never receive half-typed delimiters
  let pendingText = '';
  if (isStreaming) {
    const unclosedStart = findUnclosedMathStart(text);
    if (unclosedStart !== -1) {
      pendingText = text.slice(unclosedStart);
      text = text.slice(0, unclosedStart);
    }
  }

  // 7. Auto-wrap bare LaTeX lines (e.g. raw formulas missing `$...$` delimiters)
  text = autoWrapBareLatexLines(text, compact);

  // 8. Fix inline $ ... $ spacing so remark-math always parses it before remark-gfm touches _ or *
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
    pendingText: `${restorePlaceholders(pendingText)}${unclosedFenceTail}`,
  };
}

export function preprocessMathMarkdown(raw: string, isStreaming = false): string {
  const { safeMarkdown, pendingText } = splitMathForStreaming(raw, isStreaming, false);
  return pendingText ? `${safeMarkdown}${pendingText}` : safeMarkdown;
}

/**
 * Truncates text safely WITHOUT slicing through `$...$`, `$$...$$`, `{...}`, `\command{...}`,
 * `**...**`, or `` `...` `` spans. Keeps formulas intact whenever possible.
 */
export function safeTruncateMathMarkdown(raw: string, maxLen: number): string {
  const clean = repairEscapedLatex(raw).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;

  // Compute safe cut points where math ($ / $$), braces ({}), bold (**), and code (`) are all balanced/closed
  let inCode = false;
  let inBold = false;
  let inInlineMath = false;
  let inDisplayMath = false;
  let braceDepth = 0;

  let lastMajorBreak = -1; // after `|`, `;`, `.`
  let lastMinorBreak = -1; // after `,` or space

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (ch === '\\' && next && !inCode) {
      i += 1;
      continue;
    }

    if (ch === '`' && !inInlineMath && !inDisplayMath) {
      inCode = !inCode;
    } else if (!inCode && ch === '*' && next === '*' && !inInlineMath && !inDisplayMath) {
      inBold = !inBold;
      i += 1;
    } else if (!inCode && ch === '$' && next === '$' && !inInlineMath) {
      inDisplayMath = !inDisplayMath;
      i += 1;
    } else if (!inCode && ch === '$' && !inDisplayMath) {
      inInlineMath = !inInlineMath;
    } else if (!inCode && (inInlineMath || inDisplayMath)) {
      if (ch === '{') braceDepth += 1;
      else if (ch === '}' && braceDepth > 0) braceDepth -= 1;
    }

    const isSafe = !inCode && !inBold && !inInlineMath && !inDisplayMath && braceDepth === 0;
    if (isSafe && i <= maxLen) {
      if (ch === '|' || ch === ';') {
        lastMajorBreak = i;
      } else if (ch === '.' && (next === ' ' || next === undefined)) {
        lastMajorBreak = i + 1;
      } else if (ch === ',' || ch === ' ') {
        lastMinorBreak = ch === ',' ? i : i;
      }
    }
  }

  // If the expression is a pure formula (no safe break found near start), keep it whole so KaTeX never breaks
  if (lastMajorBreak >= 18) {
    return `${clean.slice(0, lastMajorBreak).trim()}…`;
  }
  if (lastMinorBreak >= Math.min(36, Math.floor(maxLen * 0.5))) {
    return `${clean.slice(0, lastMinorBreak).trim()}…`;
  }

  return clean;
}

/**
 * Converts LaTeX + Markdown snippets into readable plain Unicode text for compact single-line chips.
 */
export function stripMathToPlainText(raw: string): string {
  if (!raw) return '';
  let out = repairEscapedLatex(raw);

  // Strip code fences/backticks and bold/italic markers
  out = out.replace(/```[\s\S]*?```/g, ' ').replace(/`([^`\n]+)`/g, '$1');
  out = out.replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*\n]+)\*/g, '$1');

  // Unwrap math delimiters
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, '$1').replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, '$1');
  out = out.replace(/\\\(|\\\)|\\\[|\\\]/g, '');

  // Common LaTeX commands -> Unicode / readable text
  out = out.replace(/\\(?:d|t|c)?frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1/$2)');
  out = out.replace(/\\sqrt\{([^{}]+)\}/g, '√($1)');
  out = out.replace(/\\(?:text|mathrm|mathbf|mathit|mathbb|mathcal|operatorname)\{([^{}]+)\}/g, '$1');
  out = out.replace(/\\widehat\{([^{}]+)\}/g, '∠$1');
  out = out.replace(/\\(?:overline|vec|overrightarrow)\{([^{}]+)\}/g, '$1');
  out = out.replace(/\\xrightarrow\{([^{}]+)\}/g, '→($1)');
  out = out.replace(/\\xrightleftharpoons(?:\[[^\]]*\])?\{([^{}]+)\}/g, '⇌');
  out = out
    .replace(/\\(?:cdot|times)/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\\pm/g, '±')
    .replace(/\\(?:neq|ne)/g, '≠')
    .replace(/\\(?:leq|le)/g, '≤')
    .replace(/\\(?:geq|ge)/g, '≥')
    .replace(/\\approx/g, '≈')
    .replace(/\\equiv/g, '≡')
    .replace(/\\Rightarrow|\\implies/g, '⇒')
    .replace(/\\Leftrightarrow|\\iff/g, '⇔')
    .replace(/\\rightarrow|\\to/g, '→')
    .replace(/\\rightleftharpoons/g, '⇌')
    .replace(/\\uparrow/g, '↑')
    .replace(/\\downarrow/g, '↓')
    .replace(/\\circ|\\deg/g, '°')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\pi/g, 'π')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\parallel/g, '∥')
    .replace(/\\perp/g, '⊥')
    .replace(/\\triangle/g, '△')
    .replace(/\\angle/g, '∠')
    .replace(/\\notin/g, '∉')
    .replace(/\\in\b/g, '∈')
    .replace(/\\infty/g, '∞')
    .replace(/\\(?:dots|cdots|ldots)/g, '...')
    .replace(/\\(?:quad|qquad|left|right|,|;|!)/g, ' ')
    .replace(/\\%/g, '%')
    .replace(/\\([a-zA-Z]+)/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  return out;
}

function hasCompletedBlockBoundary(prevText: string, nextText: string): boolean {
  if (nextText.length <= prevText.length) return false;
  const added = nextText.slice(prevText.length);
  return added.includes('\n\n') || added.includes('$$') || added.includes('```') || added.includes('~~~');
}

function useStreamBufferedValue(value: string, active: boolean): string {
  const [buffered, setBuffered] = useState(value);
  const lastUpdatedRef = useRef<number>(0);
  const pendingRef = useRef<number | null>(null);
  const latestRef = useRef(value);
  const shownRef = useRef(value);
  latestRef.current = value;

  useEffect(() => {
    if (!active) {
      if (pendingRef.current !== null) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
      lastUpdatedRef.current = performance.now();
      shownRef.current = value;
      setBuffered(value);
      return;
    }

    const now = performance.now();
    const elapsed = now - lastUpdatedRef.current;
    const hitBlockBoundary = hasCompletedBlockBoundary(shownRef.current, value);
    const dueNow =
      elapsed >= STREAM_FLUSH_INTERVAL_MS ||
      (hitBlockBoundary && elapsed >= STREAM_MIN_INTERVAL_MS);

    if (dueNow) {
      if (pendingRef.current !== null) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
      lastUpdatedRef.current = now;
      shownRef.current = value;
      setBuffered(value);
      return;
    }

    if (pendingRef.current === null) {
      const waitMs = Math.max(16, STREAM_FLUSH_INTERVAL_MS - elapsed);
      pendingRef.current = window.setTimeout(() => {
        pendingRef.current = null;
        lastUpdatedRef.current = performance.now();
        shownRef.current = latestRef.current;
        setBuffered(latestRef.current);
      }, waitMs);
    }
  }, [value, active]);

  useEffect(() => {
    return () => {
      if (pendingRef.current !== null) {
        window.clearTimeout(pendingRef.current);
        pendingRef.current = null;
      }
    };
  }, []);

  return active ? buffered : value;
}

export const MathMarkdown = memo(function MathMarkdown({
  content,
  className = '',
  isStreaming = false,
  compact = false,
}: MathMarkdownProps) {
  const effectiveContent = useStreamBufferedValue(content, isStreaming);

  const { safeMarkdown, pendingText } = useMemo(
    () => splitMathForStreaming(effectiveContent, isStreaming, compact),
    [effectiveContent, isStreaming, compact]
  );

  if (!safeMarkdown && !pendingText) return null;

  if (compact) {
    return (
      <span
        className={`inline break-words [&_strong]:font-bold [&_em]:italic [&_code]:font-mono [&_code]:text-[0.88em] [&_code]:px-1 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-black/5 dark:[&_code]:bg-white/10 [&_.katex]:text-[1em] [&_.katex-display]:inline! [&_.katex-display]:m-0! ${className}`}
      >
        {safeMarkdown && (
          <ReactMarkdown
            remarkPlugins={REMARK_PLUGINS}
            rehypePlugins={REHYPE_PLUGINS}
            components={COMPACT_COMPONENTS}
          >
            {safeMarkdown}
          </ReactMarkdown>
        )}
        {pendingText && (
          <span className="inline whitespace-pre-wrap opacity-80 font-mono text-[0.9em]">
            {pendingText}
          </span>
        )}
      </span>
    );
  }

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

  // Chuỗi thuần LaTeX / ký hiệu toán học (kể cả có tiếng Việt trong \text{...}) -> bọc $$...$$
  if (isPureLatexBlock(repaired)) {
    return { content: `$$\n${repaired}\n$$`, isCenteredMath: true };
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
