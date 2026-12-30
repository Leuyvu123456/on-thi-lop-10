import {
  AIEnrichedTopicContent,
  GradeLevel,
  NormalizedTopic,
  OptionKey,
  SubjectId,
} from '../types/knowledge';
import { SUBJECTS } from '../data/subjects';

/**
 * Chuỗi model Gemini 3.x & Gemma 4 khóa cứng, ưu tiên tốc độ & khả năng chịu tải.
 * TUYỆT ĐỐI không sử dụng model đời 2.x hoặc 1.5.
 */
export const MODEL_FALLBACK_CHAIN = [
  'gemini-3.5-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
  'gemma-4-31b-it',
  'gemma-4-26b-a4b-it',
] as const;


export const LOCKED_MODEL_FALLBACK_CHAIN = MODEL_FALLBACK_CHAIN;

export type SupportedModelId = (typeof MODEL_FALLBACK_CHAIN)[number];
export type ThinkingLevel = 'minimal' | 'low' | 'medium' | 'high';

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const AI_PROXY_URL = (import.meta.env.VITE_AI_PROXY_URL ?? '').trim().replace(/\/+$/, '');

// Timeout tách riêng: chờ chunk đầu (TTFB) vs watchdog giữa các chunk đang stream
const DIRECT_REQUEST_TIMEOUT_MS = 12_000;
const PROXY_REQUEST_TIMEOUT_MS = 16_000;
const DIRECT_TTFB_TIMEOUT_MS = 12_000;
const PROXY_TTFB_TIMEOUT_MS = 18_000;
const DIRECT_STREAM_WATCHDOG_MS = 5_000;
const PROXY_STREAM_WATCHDOG_MS = 8_000;

// Nhịp gom chunk SSE: luồng proxy flush sớm (~16ms) để chữ hiện dần, tránh gom cục
const DIRECT_SSE_COALESCE_MS = 40;
const PROXY_SSE_COALESCE_MS = 16;

// Độ dài output mặc định: ngắn gọn khi chạy proxy chưa có BYOK (vẫn hỗ trợ "Tiếp tục trả lời")
const DEFAULT_CHAT_MAX_OUTPUT_TOKENS = 8192;
const PROXY_CHAT_MAX_OUTPUT_TOKENS = 1536;
const PROXY_CONTINUE_MAX_OUTPUT_TOKENS = 2048;
const PROXY_QUICK_EXPLAIN_MAX_OUTPUT_TOKENS = 512;

const MAX_CHAT_HISTORY_MESSAGES = 6;
const FALLBACK_STATUS_CODES = new Set([400, 404, 429, 500, 502, 503, 504]);
const PROXY_RATE_LIMIT_DEFAULT_MS = 8_000;
const PROXY_RATE_LIMIT_MIN_MS = 3_000;
const PROXY_RATE_LIMIT_MAX_MS = 30_000;

export function isProxyConfigured(): boolean {
  return AI_PROXY_URL.length > 0;
}

export function isProxyOnlyMode(apiKey: string): boolean {
  return isProxyConfigured() && apiKey.trim().length === 0;
}

// Fast-fail cooldown cho proxy khi vừa dính 429 để tránh bấm dồn gây cộng dồn chờ đợi
let proxyRateLimitUntil = 0;

function parseRetryAfterMs(headerVal: string | null): number {
  const trimmed = headerVal?.trim();
  if (!trimmed) return PROXY_RATE_LIMIT_DEFAULT_MS;
  const secs = Number(trimmed);
  if (Number.isFinite(secs) && secs >= 0) {
    return Math.min(PROXY_RATE_LIMIT_MAX_MS, Math.max(PROXY_RATE_LIMIT_MIN_MS, secs * 1000));
  }
  const targetMs = Date.parse(trimmed);
  if (Number.isFinite(targetMs)) {
    return Math.min(
      PROXY_RATE_LIMIT_MAX_MS,
      Math.max(PROXY_RATE_LIMIT_MIN_MS, targetMs - Date.now())
    );
  }
  return PROXY_RATE_LIMIT_DEFAULT_MS;
}

function recordProxyRateLimit(headerVal: string | null): number {
  const ms = parseRetryAfterMs(headerVal);
  proxyRateLimitUntil = Math.max(proxyRateLimitUntil, Date.now() + ms);
  return Math.max(1, Math.ceil(ms / 1000));
}

function assertProxyNotRateLimited(): void {
  const remainingMs = proxyRateLimitUntil - Date.now();
  if (remainingMs > 0) {
    const sec = Math.max(1, Math.ceil(remainingMs / 1000));
    throw new GeminiClientError(
      `Hệ thống đang bận, vui lòng thử lại sau ${sec}s.`,
      429,
      'RATE_LIMITED'
    );
  }
}

function raceWithAbortSignal<T>(promise: Promise<T>, signal?: AbortSignal): Promise<T> {
  if (!signal) return promise;
  if (signal.aborted) {
    return Promise.reject(new GeminiClientError('Đã hủy yêu cầu AI.'));
  }
  return new Promise<T>((resolve, reject) => {
    const onAbort = () => reject(new GeminiClientError('Đã hủy yêu cầu AI.'));
    signal.addEventListener('abort', onAbort, { once: true });
    promise.then(
      (val) => {
        signal.removeEventListener('abort', onAbort);
        resolve(val);
      },
      (err) => {
        signal.removeEventListener('abort', onAbort);
        reject(err);
      }
    );
  });
}

function buildCompactSignature(parts: Array<string | number | boolean | undefined>): string {
  return parts.map((p) => (p === undefined ? '' : String(p))).join('|');
}

// Chặn gửi trùng khi người dùng bấm nhanh (dedupe promise đang chạy + guard stream đang mở)
const inFlightJsonTasks = new Map<string, Promise<unknown>>();
const activeProxyStreamKeys = new Set<string>();

// Hàng đợi kiểm soát đồng thời (concurrency = 1) để tránh bắn song song gây lỗi 429
let generationChain: Promise<unknown> = Promise.resolve();

function runSerialized<T>(
  task: () => Promise<T>,
  signal?: AbortSignal,
  dedupeKey?: string
): Promise<T> {
  if (signal?.aborted) {
    return Promise.reject(new GeminiClientError('Đã hủy yêu cầu AI.'));
  }

  if (dedupeKey) {
    const existing = inFlightJsonTasks.get(dedupeKey) as Promise<T> | undefined;
    if (existing) {
      return raceWithAbortSignal(existing, signal);
    }
  }

  const next = generationChain.then(
    () => {
      if (signal?.aborted) {
        throw new GeminiClientError('Đã hủy yêu cầu AI.');
      }
      return task();
    },
    () => {
      if (signal?.aborted) {
        throw new GeminiClientError('Đã hủy yêu cầu AI.');
      }
      return task();
    }
  );

  if (dedupeKey) {
    inFlightJsonTasks.set(dedupeKey, next);
    const releaseDedupe = () => {
      if (inFlightJsonTasks.get(dedupeKey) === next) {
        inFlightJsonTasks.delete(dedupeKey);
      }
    };
    // Dùng .then(cb, cb) thay vì void .finally() để tránh UnhandledPromiseRejection khi request lỗi/abort
    next.then(releaseDedupe, releaseDedupe);
  }

  generationChain = next.catch(() => undefined);
  return next;
}

export interface ExamBlueprintMeta {
  id: SubjectId;
  badge: string;
  title: string;
  durationNote: string;
  summary: string;
  sections: string[];
  systemGuide: string;
}

export const EXAM_BLUEPRINTS: Record<SubjectId, ExamBlueprintMeta> = {
  toan: {
    id: 'toan',
    badge: 'Cấu trúc thi vào 10',
    title: 'Đề thi tuyển sinh Toán 9 → 10 (120 phút / rút gọn)',
    durationNote: 'Chuẩn phân bổ 6 mạch trọng tâm thi tuyển sinh vào lớp 10',
    summary: 'Phân bổ đều các dạng toán hay gặp nhất trong đề thi công lập & chuyên nhẹ.',
    sections: [
      'Rút gọn biểu thức chứa căn bậc hai & tìm x',
      'Hàm số bậc nhất / Parabol y = ax² & tương giao',
      'Phương trình bậc hai & Hệ thức Vi-ét (tìm tham số m)',
      'Giải bài toán bằng cách lập phương trình / hệ phương trình',
      'Hình học thực tế (lượng giác, trụ – nón – cầu)',
      'Hình học phẳng đường tròn (tứ giác nội tiếp, tiếp tuyến)',
    ],
    systemGuide:
      'Bám sát đề thi vào 10 Toán: (1) Căn bậc hai & ĐKXĐ, (2) Hàm số/Parabol tương giao, (3) PT bậc hai & Vi-ét, (4) Giải bài toán bằng lập PT/HPT, (5) Hình thực tế lượng giác/trụ-nón-cầu, (6) Đường tròn/tứ giác nội tiếp. Công thức chuẩn LaTeX $...$. Tự kiểm tra đáp số trước khi xuất JSON.',
  },
  english: {
    id: 'english',
    badge: 'Cấu trúc thi vào 10',
    title: 'Đề thi tuyển sinh Tiếng Anh 9 → 10 (40 câu / rút gọn)',
    durationNote: 'Chuẩn ma trận 6 dạng bài trắc nghiệm tuyển sinh lớp 10',
    summary: 'Phân bổ cân đối ngữ âm, ngữ pháp, giao tiếp, sửa lỗi, đọc hiểu và viết lại câu.',
    sections: [
      'Ngữ âm (-s/-es, -ed, nguyên âm) & Trọng âm (2–3 âm tiết)',
      'Ngữ pháp & Từ vựng (thì, điều kiện, bị động, MĐQH, phrasal verbs)',
      'Giao tiếp chức năng (tình huống đời sống tự nhiên)',
      'Tìm lỗi sai cần sửa trong câu',
      'Đọc điền từ (Cloze test) & Đọc hiểu đoạn văn ngắn',
      'Viết lại câu đồng nghĩa (wish, suggest, although/despite, so...that)',
    ],
    systemGuide:
      'Bám sát đề thi vào 10 Tiếng Anh: ngữ âm/trọng âm (dùng **bold** phần gạch chân), ngữ pháp/từ vựng, giao tiếp, tìm lỗi sai ([A]..[B]..[C]..[D]..), đọc hiểu ngắn, viết lại câu. Giải thích tiếng Việt tối đa 2 câu.',
  },
  van: {
    id: 'van',
    badge: 'GDPT 2018 · Ngữ liệu ngoài SGK',
    title: 'Đề thi tuyển sinh Ngữ văn 9 → 10 (Ngữ liệu ngoài SGK)',
    durationNote: 'Gồm 2 phần: Đọc hiểu văn bản + Gợi ý viết NLXH / NLVH',
    summary: 'Kèm ngữ liệu đọc hiểu ngoài SGK và gợi ý dàn ý tự luận NLXH/NLVH.',
    sections: [
      'Phần I — Đọc hiểu (thơ, truyện ngắn hoặc nghị luận ngoài SGK)',
      'Nhận biết thể thơ, phương thức biểu đạt, biện pháp tu từ',
      'Thông hiểu nội dung, hình ảnh, ý nghĩa chi tiết & thông điệp',
      'Phần II — Đoạn văn Nghị luận xã hội (~200 chữ)',
      'Phần II — Đoạn văn Nghị luận văn học (nội dung & nghệ thuật)',
    ],
    systemGuide:
      'Bám sát GDPT 2018 Ngữ văn 9→10 dùng ngữ liệu ngoài SGK (6–10 dòng thơ hoặc đoạn ~120 từ). Trường readingPassage chứa ngữ liệu; questions hỏi đọc hiểu/kỹ năng viết; essayGuide gồm 1 đề NLXH ~200 chữ & 1 đề NLVH (mỗi đề 3 ý dàn ý ngắn).',
  },
  khtn: {
    id: 'khtn',
    badge: 'Ôn tập kiểm tra định kì',
    title: 'Ôn tập kiểm tra định kì KHTN 9 (Lý – Hóa – Sinh)',
    durationNote: 'Tổng hợp kiến thức & vận dụng bám sát SGK GDPT 2018 lớp 9',
    summary: 'Tổng hợp câu hỏi trắc nghiệm và vận dụng cả 3 phân môn Lý – Hóa – Sinh.',
    sections: [
      'Vật lí 9: Cơ học, Quang học, Điện học (định luật Ohm, công suất)',
      'Hóa học 9: Kim loại, Phi kim, Hiđrocacbon & Hợp chất hữu cơ',
      'Sinh học 9: Di truyền học Mendel, ADN – ARN – Prôtêin, Tiến hóa',
      'Câu hỏi vận dụng thực tiễn & thí nghiệm SGK',
    ],
    systemGuide:
      'Ôn tập định kì KHTN 9 GDPT 2018, phân bổ đều Vật lí (cơ/quang/điện), Hóa học (kim loại/hiđrocacbon/este), Sinh học (Mendel/ADN/nguyên-giảm phân). Công thức chuẩn KaTeX $...$.',
  },
};

export interface AIExamQuestion {
  id: string;
  section?: string;
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
  topicTag: string;
}

export interface LiteratureEssayGuide {
  nlxhPrompt: string;
  nlxhOutline: string[];
  nlvhPrompt: string;
  nlvhOutline: string[];
}

export interface GeneratedAIExamBundle {
  questions: AIExamQuestion[];
  readingPassage?: string;
  essayGuide?: LiteratureEssayGuide;
  blueprintTitle: string;
  modelUsed?: string;
}

export interface AITheoryFlashcard {
  deckName: string;
  front: string;
  back: string;
  memoryTip: string;
}

export interface TutorMessage {
  role: 'user' | 'assistant';
  content: string;
}

export type StreamTruncationReason = 'MAX_TOKENS' | 'NETWORK' | 'WATCHDOG_TIMEOUT';

export interface TutorStreamResult {
  text: string;
  modelUsed: string;
  finishReason?: string;
  truncated: boolean;
  truncationReason?: StreamTruncationReason;
  errorMessage?: string;
}

export interface WrongQuestionContext {
  question: string;
  chosenAnswer?: string;
  correctAnswer?: string;
  explanation?: string;
  subject?: SubjectId;
  grade?: GradeLevel;
}

export const TUTOR_SMART_CHIPS = [
  {
    label: 'Cho 1 bài tương tự để tự luyện',
    prompt: 'Hãy cho mình 1 bài tập tương tự (có gợi ý ngắn, chưa lộ đáp án ngay) để mình tự luyện lại.',
  },
  {
    label: 'Giải thích dễ hiểu hơn',
    prompt: 'Giải thích lại thật ngắn gọn, dễ hiểu hơn như cho bạn lớp 9 mới học lần đầu.',
  },
  {
    label: 'Chỉ ra bẫy hay mất điểm',
    prompt: 'Ở dạng này, học sinh đi thi vào 10 hay dính bẫy hoặc mất điểm oan ở bước nào nhất?',
  },
] as const;

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{ text?: string; thought?: boolean }>;
    };
    finishReason?: string;
  }>;
  error?: {
    message?: string;
    status?: string;
    code?: number;
    reason?: string;
    colo?: string;
  };
}

export class GeminiClientError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly reason?: string
  ) {
    super(message);
    this.name = 'GeminiClientError';
  }
}

function isGemmaModel(model: string): boolean {
  return /^gemma-/i.test(model);
}

function extractOutputText(data: GeminiGenerateResponse, skipThoughts = true): string {
  const parts = data.candidates?.[0]?.content?.parts;
  if (Array.isArray(parts)) {
    const joined = parts
      .filter((part) => !(skipThoughts && part.thought))
      .map((part) => (typeof part.text === 'string' ? part.text : ''))
      .join('')
      .trim();
    if (joined) return joined;
  }
  return '';
}

function extractStreamDelta(data: GeminiGenerateResponse | null | undefined): string {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) {
    const fallbackText = (data as { text?: unknown } | null | undefined)?.text;
    return typeof fallbackText === 'string' ? fallbackText : '';
  }
  let out = '';
  for (const part of parts) {
    if (part?.thought) continue;
    const chunkText = part?.text ?? '';
    if (typeof chunkText === 'string' && chunkText.length > 0) {
      out += chunkText;
    }
  }
  return out;
}

function extractFinishReason(data: GeminiGenerateResponse | null | undefined): string | undefined {
  const reason = data?.candidates?.[0]?.finishReason;
  return typeof reason === 'string' && reason.trim().length > 0 ? reason.trim() : undefined;
}

/**
 * Nối mạch văn bản khi tiếp tục trả lời (tự động failover hoặc người dùng bấm "Tiếp tục trả lời"),
 * tránh lặp lại phần đuôi, tránh mất/dư dấu cách và bảo toàn cú pháp LaTeX.
 */
export function mergeContinuationText(existing: string, continuation: string): string {
  if (!existing) return continuation;
  if (!continuation) return existing;

  // 1. Trùng khớp chính xác ở ranh giới nối (ưu tiên chuỗi dài nhất >= 12 ký tự)
  const maxExact = Math.min(160, existing.length, continuation.length);
  for (let len = maxExact; len >= 12; len -= 1) {
    if (existing.endsWith(continuation.slice(0, len))) {
      return existing + continuation.slice(len);
    }
  }

  // 2. Trùng khớp sau khi bỏ khoảng trắng thừa ở cuối đoạn cũ / đầu đoạn mới
  const existingTrimmed = existing.trimEnd();
  const contTrimmed = continuation.trimStart();
  const maxTrimmed = Math.min(160, existingTrimmed.length, contTrimmed.length);
  for (let len = maxTrimmed; len >= 4; len -= 1) {
    const overlap = contTrimmed.slice(0, len);
    if (!existingTrimmed.endsWith(overlap)) continue;
    // Với đoạn trùng ngắn (4-11 ký tự), bắt buộc nằm gọn ở ranh giới từ/dấu/LaTeX để tránh nuốt nhầm
    if (len < 12) {
      const charBefore = existingTrimmed[existingTrimmed.length - len - 1] ?? ' ';
      const charAfter = contTrimmed[len] ?? ' ';
      const beforeBoundary = /[\s\n.,;:!?()[\]{}$\\=+\-*/]/.test(charBefore);
      const afterBoundary = /[\s\n.,;:!?()[\]{}$\\=+\-*/]/.test(charAfter);
      if (!(beforeBoundary && afterBoundary)) continue;
    }
    const remainder = contTrimmed.slice(len);
    if (!remainder) return existingTrimmed;
    const needsJoinSpace =
      !/[\s\n\-/([{^_\\$]$/.test(existingTrimmed) &&
      !/^[\s\n.,;:!?)\]}^_$]/.test(remainder) &&
      !/\\[a-zA-Z]+$/.test(existingTrimmed);
    return needsJoinSpace ? `${existingTrimmed} ${remainder}` : `${existingTrimmed}${remainder}`;
  }

  // 3. Không có phần trùng -> nối thông minh, không chèn dấu cách hỏng công thức LaTeX
  const unescapedDollarMatches = existing.match(/(?<!\\)\$/g);
  const insideMath = (unescapedDollarMatches?.length ?? 0) % 2 === 1;
  const endsWithSpace = /[\s\n]$/.test(existing);
  const startsWithSpace = /^[\s\n]/.test(continuation);
  const endsWithPartialCmd = /\\[a-zA-Z]+$/.test(existing);
  const endsWithOpenOrOp = /[-/([{^_\\]$/.test(existing);
  const startsWithPunctOrClose = /^[.,;:!?)\]}^_]/.test(continuation);

  if (endsWithSpace || startsWithSpace || endsWithPartialCmd || endsWithOpenOrOp || startsWithPunctOrClose) {
    return `${existing}${continuation}`;
  }
  if (insideMath && (/^\$/.test(continuation) || /\$$/.test(existing))) {
    return `${existing}${continuation}`;
  }
  if (!insideMath && /\$$/.test(existing) && /^[^\s\n.,;:!?)\]}]/.test(continuation)) {
    return `${existing} ${continuation}`;
  }
  return `${existing} ${continuation}`;
}

function buildContinuationPrompt(originalInput: string, partialText: string): string {
  const tail = partialText.length > 2200 ? partialText.slice(-2200) : partialText;
  return `${originalInput}

[YÊU CẦU NỐI TIẾP MẠCH TRẢ LỜI]
Phần trả lời trước đã bị ngắt giữa chừng ngay sau đoạn dưới đây:
"""
${tail}
"""
Hãy tiếp tục viết CHÍNH XÁC từ ngay sau ký tự cuối cùng của đoạn trên cho đến khi hoàn tất. KHÔNG lặp lại nội dung đã viết, KHÔNG chào hỏi lại, giữ nguyên cấu trúc Markdown/KaTeX.`;
}

function isInvalidKeyError(status: number, message?: string): boolean {
  if (status === 401 || status === 403) return true;
  if (status === 400 && /api[_ ]?key/i.test(message ?? '')) return true;
  return false;
}

function isLocationNotSupportedError(response: Response, data: GeminiGenerateResponse): boolean {
  if (response.status !== 400) return false;
  if (response.headers.get('X-Error-Reason') === 'LOCATION_NOT_SUPPORTED') return true;
  if (data.error?.reason === 'LOCATION_NOT_SUPPORTED') return true;
  return /user location is not supported/i.test(data.error?.message ?? '');
}

function translateHttpError(status: number, serverMessage?: string, reason?: string): string {
  if (
    reason === 'LOCATION_NOT_SUPPORTED' ||
    (status === 400 && /user location is not supported/i.test(serverMessage ?? ''))
  ) {
    return 'Chưa thể kết nối dịch vụ AI lúc này. Vui lòng thử lại sau.';
  }
  if (status === 400 && /api[_ ]?key/i.test(serverMessage ?? '')) {
    return 'API Key chưa đúng định dạng. Vui lòng kiểm tra trong mục Cài đặt.';
  }
  if (status === 401 || status === 403) {
    return 'API Key không hợp lệ hoặc đã hết hiệu lực.';
  }
  if (status === 429) {
    return 'Hệ thống đang bận, vui lòng thử lại sau ít giây.';
  }
  if (status === 404 || status >= 500) {
    return 'Dịch vụ AI đang tạm bận. Vui lòng thử lại sau.';
  }
  return 'Không thể xử lý yêu cầu lúc này. Vui lòng thử lại.';
}

/**
 * Chuyển JSON Schema lowercase sang chuẩn OpenAPI uppercase mà Gemini REST API chấp nhận.
 */
function normalizeGeminiSchema(schema: Record<string, unknown>): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(schema)) {
    if (key === 'type' && typeof value === 'string') {
      result[key] = value.toUpperCase();
    } else if (key === 'properties' && value && typeof value === 'object' && !Array.isArray(value)) {
      const nextProps: Record<string, unknown> = {};
      for (const [propKey, propVal] of Object.entries(value as Record<string, unknown>)) {
        nextProps[propKey] =
          propVal && typeof propVal === 'object' && !Array.isArray(propVal)
            ? normalizeGeminiSchema(propVal as Record<string, unknown>)
            : propVal;
      }
      result[key] = nextProps;
    } else if (key === 'items' && value && typeof value === 'object' && !Array.isArray(value)) {
      result[key] = normalizeGeminiSchema(value as Record<string, unknown>);
    } else {
      result[key] = value;
    }
  }
  return result;
}

function parseSafeJson<T>(raw: string, fallbackErrorMessage: string): T {
  const stripped = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const tryParse = (str: string): T | null => {
    try {
      return JSON.parse(str) as T;
    } catch {
      return null;
    }
  };

  const direct = tryParse(stripped);
  if (direct !== null) return direct;

  // Sửa trường hợp AI trả dấu gạch chéo đơn trước lệnh LaTeX trong JSON (\frac -> \\frac)
  const sanitizedBackslashes = stripped.replace(/\\(?!["\\/bfnrtu])/g, '\\\\');
  const afterFix = tryParse(sanitizedBackslashes);
  if (afterFix !== null) return afterFix;

  // Fallback: trích xuất khối JSON lớn nhất { ... } hoặc [ ... ]
  const objStart = stripped.indexOf('{');
  const objEnd = stripped.lastIndexOf('}');
  const arrStart = stripped.indexOf('[');
  const arrEnd = stripped.lastIndexOf(']');

  const trySlices: string[] = [];
  if (objStart !== -1 && objEnd > objStart) {
    trySlices.push(stripped.slice(objStart, objEnd + 1));
  }
  if (arrStart !== -1 && arrEnd > arrStart) {
    trySlices.push(stripped.slice(arrStart, arrEnd + 1));
  }
  trySlices.sort((a, b) => b.length - a.length);

  for (const candidate of trySlices) {
    const parsed =
      tryParse(candidate) ?? tryParse(candidate.replace(/\\(?!["\\/bfnrtu])/g, '\\\\'));
    if (parsed !== null) return parsed;
  }

  throw new GeminiClientError(fallbackErrorMessage);
}

/**
 * Xây dựng payload tương thích với cả Gemini 3.x và Gemma 4.
 * Với Gemma: tự động gộp systemInstruction vào đầu user prompt và bỏ responseSchema/thinkingConfig.
 */
function buildRequestBody(params: {
  model: string;
  input: string;
  systemInstruction: string;
  jsonSchema?: Record<string, unknown>;
  temperature?: number;
  maxOutputTokens?: number;
  thinkingLevel?: ThinkingLevel;
  includeThinkingConfig?: boolean;
}): Record<string, unknown> {
  const isGemma = isGemmaModel(params.model);
  const generationConfig: Record<string, unknown> = {
    temperature: params.temperature ?? (isGemma ? 0.45 : params.jsonSchema ? 0.25 : 0.45),
    topP: 0.9,
    maxOutputTokens: params.maxOutputTokens ?? DEFAULT_CHAT_MAX_OUTPUT_TOKENS,
  };

  if (isGemma) {
    const mergedParts: string[] = [];
    if (params.systemInstruction.trim()) {
      mergedParts.push(`[HƯỚNG DẪN HỆ THỐNG]\n${params.systemInstruction.trim()}`);
    }
    mergedParts.push(params.input.trim());
    if (params.jsonSchema) {
      mergedParts.push(
        `CHỈ TRẢ VỀ DUY NHẤT 1 đối tượng JSON hợp lệ khớp cấu trúc sau (không thêm lời dẫn, không bọc markdown \`\`\`):\n${JSON.stringify(params.jsonSchema)}`
      );
    }
    return {
      contents: [
        {
          role: 'user',
          parts: [{ text: mergedParts.join('\n\n') }],
        },
      ],
      generationConfig,
    };
  }

  // Gemini 3.x: hỗ trợ systemInstruction, responseSchema và thinkingConfig
  if (params.jsonSchema) {
    generationConfig.responseMimeType = 'application/json';
    generationConfig.responseSchema = normalizeGeminiSchema(params.jsonSchema);
  }

  if (params.includeThinkingConfig !== false && params.thinkingLevel) {
    // Endpoint flash-lite chấp nhận thinkingBudget: 0 cho mức minimal để rút ngắn thời gian phản hồi
    if (params.model.includes('flash-lite') && params.thinkingLevel === 'minimal') {
      generationConfig.thinkingConfig = {
        thinkingBudget: 0,
      };
    } else {
      generationConfig.thinkingConfig = {
        thinkingLevel: params.thinkingLevel,
      };
    }
  }

  return {
    systemInstruction: {
      parts: [{ text: params.systemInstruction }],
    },
    contents: [
      {
        role: 'user',
        parts: [{ text: params.input }],
      },
    ],
    generationConfig,
  };
}

function createLinkedAbort(parentSignal?: AbortSignal, timeoutMs = DIRECT_REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  let timedOut = false;

  const timer = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  const onParentAbort = () => controller.abort();
  if (parentSignal) {
    if (parentSignal.aborted) {
      window.clearTimeout(timer);
      controller.abort();
    } else {
      parentSignal.addEventListener('abort', onParentAbort, { once: true });
    }
  }

  return {
    controller,
    didTimeout: () => timedOut,
    clearTimeout: () => window.clearTimeout(timer),
    cleanup: () => {
      window.clearTimeout(timer);
      parentSignal?.removeEventListener('abort', onParentAbort);
    },
  };
}

async function requestSingleModel(params: {
  model: string;
  apiKey: string;
  input: string;
  systemInstruction: string;
  jsonSchema?: Record<string, unknown>;
  temperature?: number;
  maxOutputTokens?: number;
  thinkingLevel?: ThinkingLevel;
  includeThinkingConfig?: boolean;
  useProxy?: boolean;
  signal?: AbortSignal;
}): Promise<{ text: string; modelUsed: string }> {
  const isProxy = Boolean(params.useProxy && AI_PROXY_URL);
  const timeoutMs = isProxy ? PROXY_REQUEST_TIMEOUT_MS : DIRECT_REQUEST_TIMEOUT_MS;
  const linked = createLinkedAbort(params.signal, timeoutMs);
  if (params.signal?.aborted) {
    linked.cleanup();
    throw new GeminiClientError('Đã hủy yêu cầu AI.');
  }

  try {
    const body = buildRequestBody({
      model: params.model,
      input: params.input,
      systemInstruction: params.systemInstruction,
      jsonSchema: params.jsonSchema,
      temperature: params.temperature,
      maxOutputTokens: params.maxOutputTokens,
      thinkingLevel: params.thinkingLevel,
      includeThinkingConfig: params.includeThinkingConfig,
    });

    const trimmedKey = params.apiKey.trim();
    const endpoint = isProxy
      ? AI_PROXY_URL
      : `${GEMINI_API_BASE}/${params.model}:generateContent`;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (!isProxy && trimmedKey) {
      headers['x-goog-api-key'] = trimmedKey;
    }
    const payload = isProxy ? { ...body, model: params.model, stream: false } : body;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: linked.controller.signal,
    });

    const data = (await response.json().catch(() => ({}))) as GeminiGenerateResponse;

    if (!response.ok) {
      const serverMsg = data.error?.message;
      const errReason = response.headers.get('X-Error-Reason') || data.error?.reason;
      if (isLocationNotSupportedError(response, data)) {
        throw new GeminiClientError(
          translateHttpError(response.status, serverMsg, 'LOCATION_NOT_SUPPORTED'),
          response.status,
          'LOCATION_NOT_SUPPORTED'
        );
      }
      if (isProxy && response.status === 429) {
        const retrySec = recordProxyRateLimit(response.headers.get('Retry-After'));
        throw new GeminiClientError(
          `Hệ thống đang bận, vui lòng thử lại sau ${retrySec}s.`,
          429,
          'RATE_LIMITED'
        );
      }
      // Proxy Worker đã tự xoay model khi gặp 400; chỉ retry bỏ thinkingConfig khi gọi trực tiếp bằng BYOK
      if (
        !isProxy &&
        response.status === 400 &&
        params.includeThinkingConfig !== false &&
        !isGemmaModel(params.model) &&
        /thinking/i.test(serverMsg ?? '')
      ) {
        linked.cleanup();
        return requestSingleModel({
          ...params,
          includeThinkingConfig: false,
        });
      }
      throw new GeminiClientError(
        translateHttpError(response.status, serverMsg, errReason),
        response.status,
        errReason
      );
    }

    const text = extractOutputText(data);
    if (!text) {
      throw new GeminiClientError('Chưa nhận được nội dung phản hồi. Vui lòng thử lại.', 502);
    }
    const modelUsed = response.headers.get('X-Model-Used') || params.model;
    return { text, modelUsed };
  } catch (err) {
    if (err instanceof GeminiClientError) throw err;
    if (linked.didTimeout()) {
      throw new GeminiClientError('Phản hồi quá thời gian chờ. Vui lòng thử lại.', 504);
    }
    if (params.signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      throw new GeminiClientError('Đã hủy yêu cầu AI.');
    }
    throw new GeminiClientError('Không thể kết nối lúc này. Vui lòng thử lại.', 503);
  } finally {
    linked.cleanup();
  }
}

interface SingleStreamOutcome {
  text: string;
  modelUsed: string;
  finishReason?: string;
  truncated: boolean;
  truncationReason?: StreamTruncationReason;
}

class StreamStallError extends GeminiClientError {
  constructor(
    message: string,
    status: number,
    public readonly partialText: string,
    public readonly reason: 'WATCHDOG_TIMEOUT' | 'NETWORK'
  ) {
    super(message, status);
    this.name = 'StreamStallError';
  }
}

async function streamSingleModel(params: {
  model: string;
  apiKey: string;
  input: string;
  systemInstruction: string;
  temperature?: number;
  maxOutputTokens?: number;
  thinkingLevel?: ThinkingLevel;
  includeThinkingConfig?: boolean;
  useProxy?: boolean;
  onChunk: (delta: string, accumulated: string) => void;
  onStatus?: (phase: 'connecting' | 'streaming') => void;
  signal?: AbortSignal;
}): Promise<SingleStreamOutcome> {
  const isProxy = Boolean(params.useProxy && AI_PROXY_URL);
  const ttfbTimeoutMs = isProxy ? PROXY_TTFB_TIMEOUT_MS : DIRECT_TTFB_TIMEOUT_MS;
  const watchdogMs = isProxy ? PROXY_STREAM_WATCHDOG_MS : DIRECT_STREAM_WATCHDOG_MS;
  const coalesceMs = isProxy ? PROXY_SSE_COALESCE_MS : DIRECT_SSE_COALESCE_MS;

  const linked = createLinkedAbort(params.signal, ttfbTimeoutMs);
  if (params.signal?.aborted) {
    linked.cleanup();
    throw new GeminiClientError('Đã hủy yêu cầu AI.');
  }

  let accumulated = '';
  let pendingDelta = '';
  let flushTimer: number | null = null;
  let lastEmitAt = 0;
  let receivedFirstChunk = false;
  let finishReason: string | undefined;
  let streamDone = false;
  let watchdogTimer: number | null = null;
  let watchdogTimedOut = false;
  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  let resolvedModel = params.model;

  const clearFlushTimer = () => {
    if (flushTimer !== null) {
      window.clearTimeout(flushTimer);
      flushTimer = null;
    }
  };

  const flushChunk = () => {
    clearFlushTimer();
    if (!pendingDelta) return;
    const chunk = pendingDelta;
    pendingDelta = '';
    lastEmitAt = performance.now();
    params.onChunk(chunk, accumulated);
  };

  const scheduleFlush = (delta: string, forceImmediate = false) => {
    pendingDelta += delta;
    const now = performance.now();
    const isNaturalBoundary =
      forceImmediate ||
      delta.includes('\n') ||
      delta.includes('```') ||
      delta.includes('$$');

    if (isNaturalBoundary || now - lastEmitAt >= coalesceMs) {
      flushChunk();
      return;
    }

    if (flushTimer === null) {
      flushTimer = window.setTimeout(flushChunk, Math.max(8, coalesceMs - (now - lastEmitAt)));
    }
  };

  const clearWatchdog = () => {
    if (watchdogTimer !== null) {
      window.clearTimeout(watchdogTimer);
      watchdogTimer = null;
    }
  };

  const resetWatchdog = () => {
    clearWatchdog();
    watchdogTimer = window.setTimeout(() => {
      watchdogTimedOut = true;
      void reader?.cancel().catch(() => undefined);
      linked.controller.abort();
    }, watchdogMs);
  };

  // Đảm bảo khi hủy từ bên ngoài (đổi tab/bài/chip/bấm dừng) thì dừng timer và hủy reader ngay lập tức
  const onLinkedAbort = () => {
    clearWatchdog();
    clearFlushTimer();
    if (!streamDone && reader) {
      void reader.cancel().catch(() => undefined);
    }
  };
  linked.controller.signal.addEventListener('abort', onLinkedAbort, { once: true });

  try {
    // Mở kết nối fetch sớm nhất có thể, giữ header tối giản để không phát sinh lỗi CORS preflight
    const body = buildRequestBody({
      model: params.model,
      input: params.input,
      systemInstruction: params.systemInstruction,
      temperature: params.temperature,
      maxOutputTokens: params.maxOutputTokens ?? DEFAULT_CHAT_MAX_OUTPUT_TOKENS,
      thinkingLevel: params.thinkingLevel,
      includeThinkingConfig: params.includeThinkingConfig,
    });

    const trimmedKey = params.apiKey.trim();
    const endpoint = isProxy
      ? AI_PROXY_URL
      : `${GEMINI_API_BASE}/${params.model}:streamGenerateContent?alt=sse`;
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (!isProxy && trimmedKey) {
      headers['x-goog-api-key'] = trimmedKey;
    }
    const payload = isProxy ? { ...body, model: params.model, stream: true } : body;

    params.onStatus?.('connecting');

    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
      signal: linked.controller.signal,
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as GeminiGenerateResponse;
      const serverMsg = data.error?.message;
      const errReason = response.headers.get('X-Error-Reason') || data.error?.reason;
      if (isLocationNotSupportedError(response, data)) {
        throw new GeminiClientError(
          translateHttpError(response.status, serverMsg, 'LOCATION_NOT_SUPPORTED'),
          response.status,
          'LOCATION_NOT_SUPPORTED'
        );
      }
      if (isProxy && response.status === 429) {
        const retrySec = recordProxyRateLimit(response.headers.get('Retry-After'));
        throw new GeminiClientError(
          `Hệ thống đang bận, vui lòng thử lại sau ${retrySec}s.`,
          429,
          'RATE_LIMITED'
        );
      }
      // Proxy Worker đã tự xoay model khi gặp 400; chỉ retry bỏ thinkingConfig khi gọi trực tiếp bằng BYOK
      if (
        !isProxy &&
        response.status === 400 &&
        params.includeThinkingConfig !== false &&
        !isGemmaModel(params.model) &&
        /thinking/i.test(serverMsg ?? '')
      ) {
        linked.controller.signal.removeEventListener('abort', onLinkedAbort);
        clearWatchdog();
        linked.cleanup();
        return streamSingleModel({
          ...params,
          includeThinkingConfig: false,
        });
      }
      throw new GeminiClientError(
        translateHttpError(response.status, serverMsg, errReason),
        response.status,
        errReason
      );
    }

    resolvedModel = response.headers.get('X-Model-Used') || params.model;

    if (!response.body) {
      throw new GeminiClientError('Trình duyệt không hỗ trợ đọc luồng phản hồi.', 502);
    }

    reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let sseBuffer = '';

    const processLine = (line: string) => {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) return;
      const rawPayload = trimmed.slice(5).trim();
      if (!rawPayload || rawPayload === '[DONE]') return;
      try {
        const parsed = JSON.parse(rawPayload) as GeminiGenerateResponse & { text?: string };
        const chunkReason = extractFinishReason(parsed);
        if (chunkReason) {
          finishReason = chunkReason;
        }
        const delta = extractStreamDelta(parsed) || (parsed?.text ?? '');
        if (!delta) return;

        const isFirstChunk = !receivedFirstChunk;
        if (isFirstChunk) {
          receivedFirstChunk = true;
          // Hết giai đoạn TTFB: tắt timeout khởi tạo, bật watchdog giữa các chunk
          linked.clearTimeout();
          params.onStatus?.('streaming');
        }
        resetWatchdog();
        accumulated += delta;
        // Flush ngay lập tức (0ms) ở chunk đầu tiên để tối ưu cảm giác phản hồi tức thì
        scheduleFlush(delta, isFirstChunk);
      } catch {
        // Bỏ qua chunk SSE lỗi/chưa hoàn chỉnh để không làm đứt luồng
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        streamDone = true;
        break;
      }
      if (!value || value.byteLength === 0) continue;
      sseBuffer += decoder.decode(value, { stream: true });
      const lines = sseBuffer.split(/\r?\n/);
      sseBuffer = lines.pop() ?? '';
      for (const line of lines) {
        processLine(line);
      }
    }

    sseBuffer += decoder.decode();
    if (sseBuffer.trim()) {
      for (const line of sseBuffer.split(/\r?\n/)) {
        processLine(line);
      }
    }

    flushChunk();

    if (!accumulated.trim()) {
      throw new GeminiClientError('AI chưa trả về nội dung.', 502);
    }

    const hitMaxTokens = finishReason === 'MAX_TOKENS';
    return {
      text: accumulated,
      modelUsed: resolvedModel,
      finishReason,
      truncated: hitMaxTokens,
      truncationReason: hitMaxTokens ? 'MAX_TOKENS' : undefined,
    };
  } catch (err) {
    flushChunk();
    if (err instanceof GeminiClientError) {
      if (receivedFirstChunk && params.signal?.aborted) {
        return {
          text: accumulated,
          modelUsed: resolvedModel,
          finishReason,
          truncated: false,
        };
      }
      throw err;
    }

    if (watchdogTimedOut) {
      throw new StreamStallError(
        'Kết nối bị gián đoạn giữa chừng. Vui lòng thử lại.',
        504,
        accumulated,
        'WATCHDOG_TIMEOUT'
      );
    }

    if (linked.didTimeout()) {
      throw new GeminiClientError('Phản hồi quá thời gian chờ. Vui lòng thử lại.', 504);
    }

    if (params.signal?.aborted || (err instanceof DOMException && err.name === 'AbortError')) {
      if (receivedFirstChunk) {
        return {
          text: accumulated,
          modelUsed: resolvedModel,
          finishReason,
          truncated: false,
        };
      }
      throw new GeminiClientError('Đã hủy yêu cầu AI.');
    }

    if (receivedFirstChunk) {
      throw new StreamStallError(
        'Kết nối bị gián đoạn giữa chừng.',
        503,
        accumulated,
        'NETWORK'
      );
    }

    throw new GeminiClientError('Không thể kết nối lúc này. Vui lòng thử lại.', 503);
  } finally {
    linked.controller.signal.removeEventListener('abort', onLinkedAbort);
    clearFlushTimer();
    clearWatchdog();
    if (!streamDone && reader) {
      void reader.cancel().catch(() => undefined);
    }
    linked.cleanup();
  }
}

async function callWithFallback(params: {
  apiKey: string;
  input: string;
  systemInstruction: string;
  jsonSchema?: Record<string, unknown>;
  temperature?: number;
  maxOutputTokens?: number;
  thinkingLevel?: ThinkingLevel;
  preferDirectKey?: boolean;
  signal?: AbortSignal;
}): Promise<{ text: string; modelUsed: string }> {
  const byokKey = params.apiKey.trim();
  const useProxy = isProxyConfigured() && !params.preferDirectKey;

  if (!useProxy && !byokKey) {
    throw new GeminiClientError(
      'Chưa có Gemini API Key. Hãy dán khóa cá nhân trong mục Cài đặt để dùng tính năng AI.'
    );
  }

  let lastError: GeminiClientError | null = null;
  let quotaError: GeminiClientError | null = null;

  // 1. Ưu tiên Worker proxy (Worker tự xoay vòng GEMINI_KEYS + cooldown theo (key, model))
  if (useProxy) {
    if (!byokKey) {
      assertProxyNotRateLimited();
    }
    try {
      return await requestSingleModel({
        model: MODEL_FALLBACK_CHAIN[0],
        apiKey: '',
        input: params.input,
        systemInstruction: params.systemInstruction,
        jsonSchema: params.jsonSchema,
        temperature: params.temperature,
        maxOutputTokens: params.maxOutputTokens,
        thinkingLevel: params.thinkingLevel,
        useProxy: true,
        signal: params.signal,
      });
    } catch (err) {
      const geminiErr =
        err instanceof GeminiClientError
          ? err
          : new GeminiClientError('Không thể kết nối lúc này. Vui lòng thử lại.', 503);
      lastError = geminiErr;
      if (params.signal?.aborted) throw geminiErr;
      if (geminiErr.status === 429) quotaError = geminiErr;
      // Không có key BYOK cá nhân -> fail-fast ngay để UI báo lỗi hoặc chuyển kho có sẵn
      if (!byokKey) throw geminiErr;
    }
  }

  // 2. Fallback sang BYOK key (localStorage) nếu proxy 429/lỗi hoặc chưa cấu hình proxy
  for (let i = 0; i < MODEL_FALLBACK_CHAIN.length; i += 1) {
    const model = MODEL_FALLBACK_CHAIN[i];
    if (params.signal?.aborted) {
      throw new GeminiClientError('Đã hủy yêu cầu AI.');
    }

    try {
      return await requestSingleModel({
        model,
        apiKey: byokKey,
        input: params.input,
        systemInstruction: params.systemInstruction,
        jsonSchema: params.jsonSchema,
        temperature: params.temperature,
        maxOutputTokens: params.maxOutputTokens,
        thinkingLevel: params.thinkingLevel,
        signal: params.signal,
      });
    } catch (err) {
      const geminiErr =
        err instanceof GeminiClientError
          ? err
          : new GeminiClientError('Không thể kết nối tới mô hình AI.', 503);
      lastError = geminiErr;

      if (params.signal?.aborted) {
        throw geminiErr;
      }

      if (geminiErr.status === 429 && !quotaError) {
        quotaError = geminiErr;
      }

      // Sai API key hoặc bị chặn vùng trực tiếp -> dừng ngay, không fallback model lãng phí lượt
      if (
        geminiErr.reason === 'LOCATION_NOT_SUPPORTED' ||
        (geminiErr.status && isInvalidKeyError(geminiErr.status, geminiErr.message))
      ) {
        throw geminiErr;
      }

      // Gặp 429 / 503 / 500 / 502 / 504 / 404 / 400 không do key -> chuyển ngay model kế tiếp
      if (geminiErr.status && FALLBACK_STATUS_CODES.has(geminiErr.status)) {
        continue;
      }

      throw geminiErr;
    }
  }

  throw (
    quotaError ??
    lastError ??
    new GeminiClientError('Hệ thống đang bận. Vui lòng thử lại sau ít phút.')
  );
}

async function streamWithFallback(params: {
  apiKey: string;
  input: string;
  systemInstruction: string;
  temperature?: number;
  maxOutputTokens?: number;
  thinkingLevel?: ThinkingLevel;
  continueFrom?: string;
  onChunk: (delta: string, accumulated: string) => void;
  onStatus?: (phase: 'connecting' | 'streaming') => void;
  signal?: AbortSignal;
}): Promise<TutorStreamResult> {
  const byokKey = params.apiKey.trim();
  const useProxy = isProxyConfigured();
  const proxyOnly = useProxy && !byokKey;

  if (!useProxy && !byokKey) {
    throw new GeminiClientError(
      'Chưa có Gemini API Key. Hãy dán khóa cá nhân trong mục Cài đặt để dùng tính năng AI.'
    );
  }

  // Chế độ không BYOK: chặn spam gửi trùng + fail-fast nếu proxy vừa báo 429
  let streamDedupeKey: string | null = null;
  if (proxyOnly) {
    assertProxyNotRateLimited();
    streamDedupeKey = buildCompactSignature([
      'stream',
      params.input.length,
      params.input.slice(0, 140),
      Boolean(params.continueFrom),
    ]);
    if (activeProxyStreamKeys.has(streamDedupeKey)) {
      throw new GeminiClientError(
        'Yêu cầu đang được xử lý, vui lòng đợi phản hồi.',
        429,
        'DUPLICATE_REQUEST'
      );
    }
    activeProxyStreamKeys.add(streamDedupeKey);
  }

  try {
    let accumulatedAll = params.continueFrom ?? '';
    let lastError: GeminiClientError | null = null;
    let quotaError: GeminiClientError | null = null;
    let lastModelUsed: string = MODEL_FALLBACK_CHAIN[0];
    let lastStallReason: StreamTruncationReason = 'NETWORK';

    type StreamAttempt = { model: string; useProxy: boolean };
    const attempts: StreamAttempt[] = [];
    if (useProxy) {
      attempts.push({ model: MODEL_FALLBACK_CHAIN[0], useProxy: true });
    }
    if (byokKey) {
      for (const model of MODEL_FALLBACK_CHAIN) {
        attempts.push({ model, useProxy: false });
      }
    }

  for (const attempt of attempts) {
    const { model } = attempt;
    if (params.signal?.aborted) {
      if (accumulatedAll.trim()) {
        return {
          text: accumulatedAll,
          modelUsed: lastModelUsed,
          truncated: false,
        };
      }
      throw new GeminiClientError('Đã hủy yêu cầu AI.');
    }

    const baseBeforeAttempt = accumulatedAll;
    const effectiveInput = baseBeforeAttempt.trim()
      ? buildContinuationPrompt(params.input, baseBeforeAttempt)
      : params.input;

    try {
      const outcome = await streamSingleModel({
        model,
        apiKey: attempt.useProxy ? '' : byokKey,
        useProxy: attempt.useProxy,
        input: effectiveInput,
        systemInstruction: params.systemInstruction,
        temperature: params.temperature,
        maxOutputTokens: params.maxOutputTokens ?? DEFAULT_CHAT_MAX_OUTPUT_TOKENS,
        thinkingLevel: params.thinkingLevel,
        onChunk: (delta, attemptAccumulated) => {
          lastModelUsed = model;
          const merged = baseBeforeAttempt
            ? mergeContinuationText(baseBeforeAttempt, attemptAccumulated)
            : attemptAccumulated;
          accumulatedAll = merged;
          params.onChunk(delta, merged);
        },
        onStatus: params.onStatus,
        signal: params.signal,
      });

      const finalMerged = baseBeforeAttempt
        ? mergeContinuationText(baseBeforeAttempt, outcome.text)
        : outcome.text;
      accumulatedAll = finalMerged;
      lastModelUsed = outcome.modelUsed || model;

      return {
        text: finalMerged,
        modelUsed: lastModelUsed,
        finishReason: outcome.finishReason,
        truncated: outcome.truncated,
        truncationReason: outcome.truncationReason,
      };
    } catch (err) {
      if (err instanceof StreamStallError) {
        lastError = err;
        lastStallReason = err.reason;
        lastModelUsed = model;
        if (err.partialText) {
          accumulatedAll = baseBeforeAttempt
            ? mergeContinuationText(baseBeforeAttempt, err.partialText)
            : err.partialText;
        }
        if (params.signal?.aborted) {
          return {
            text: accumulatedAll,
            modelUsed: lastModelUsed,
            truncated: false,
          };
        }
        continue;
      }

      const geminiErr =
        err instanceof GeminiClientError
          ? err
          : new GeminiClientError('Không thể kết nối tới mô hình AI.', 503);
      lastError = geminiErr;

      if (params.signal?.aborted) {
        if (accumulatedAll.trim()) {
          return {
            text: accumulatedAll,
            modelUsed: lastModelUsed,
            truncated: false,
          };
        }
        throw geminiErr;
      }

      if (geminiErr.status === 429 && !quotaError) {
        quotaError = geminiErr;
      }

      if (
        !attempt.useProxy &&
        geminiErr.status &&
        isInvalidKeyError(geminiErr.status, geminiErr.message)
      ) {
        if (accumulatedAll.trim()) {
          return {
            text: accumulatedAll,
            modelUsed: lastModelUsed,
            truncated: true,
            truncationReason: 'NETWORK',
            errorMessage: geminiErr.message,
          };
        }
        throw geminiErr;
      }

      // Lỗi vùng từ proxy -> bỏ qua retry proxy, chuyển thẳng sang BYOK (nếu có) hoặc throw về dữ liệu mẫu
      if (geminiErr.reason === 'LOCATION_NOT_SUPPORTED') {
        if (attempt.useProxy && byokKey) {
          continue;
        }
        if (accumulatedAll.trim()) {
          return {
            text: accumulatedAll,
            modelUsed: lastModelUsed,
            truncated: true,
            truncationReason: 'NETWORK',
            errorMessage: geminiErr.message,
          };
        }
        throw geminiErr;
      }

      if (attempt.useProxy && byokKey) {
        continue;
      }

      if (proxyOnly) {
        break;
      }

      if (geminiErr.status && FALLBACK_STATUS_CODES.has(geminiErr.status)) {
        continue;
      }

      if (accumulatedAll.trim()) {
        return {
          text: accumulatedAll,
          modelUsed: lastModelUsed,
          truncated: true,
          truncationReason: 'NETWORK',
          errorMessage: geminiErr.message,
        };
      }
      throw geminiErr;
    }
  }

  // Nếu đã nhận được một phần nội dung trước khi hết danh sách fallback -> giữ nguyên text và báo truncated để user bấm "Tiếp tục trả lời"
  if (accumulatedAll.trim() && accumulatedAll !== (params.continueFrom ?? '')) {
    return {
      text: accumulatedAll,
      modelUsed: lastModelUsed,
      truncated: true,
      truncationReason: lastStallReason,
      errorMessage:
        (quotaError ?? lastError)?.message ??
        'Kết nối bị gián đoạn giữa chừng.',
    };
  }

  throw (
    quotaError ??
    lastError ??
    new GeminiClientError('Hệ thống đang bận. Vui lòng thử lại sau ít phút.')
  );
  } finally {
    if (streamDedupeKey) {
      activeProxyStreamKeys.delete(streamDedupeKey);
    }
  }
}

function normalizeOptionKey(raw: unknown): OptionKey {
  const ans = String(raw ?? 'A').trim().toUpperCase();
  if (ans.startsWith('B')) return 'B';
  if (ans.startsWith('C')) return 'C';
  if (ans.startsWith('D')) return 'D';
  return 'A';
}

function cleanStringList(arr: unknown): string[] {
  return Array.isArray(arr)
    ? arr
        .filter((x): x is string => typeof x === 'string' && x.trim().length > 0)
        .map((s) => s.trim())
    : [];
}

function detectTutorThinkingLevel(
  subject: SubjectId,
  question: string,
  hasWrongContext: boolean,
  proxyOnly = false
): ThinkingLevel {
  const lower = question.toLowerCase();
  const isEssayGrading =
    subject === 'van' &&
    /(chấm bài|nghị luận|viết đoạn|nhận xét bài viết|mở bài|dàn ý chi tiết)/.test(lower);

  // Khi chạy proxy chưa có BYOK: ưu tiên minimal để có chữ đầu tiên nhanh nhất
  if (proxyOnly) {
    return isEssayGrading ? 'low' : 'minimal';
  }

  const isHardMath =
    subject === 'toan' &&
    question.length > 90 &&
    /(chứng minh|tìm tham số|tìm m|cực trị|giá trị lớn nhất|giá trị nhỏ nhất|bất đẳng thức|hệ thức vi-ét)/.test(
      lower
    );

  // Giữ thinkingLevel ở mức low / minimal để ưu tiên tốc độ phản hồi và tránh tiêu tốn token ngầm
  if (isEssayGrading || isHardMath || hasWrongContext) return 'low';
  return 'minimal';
}

function buildCompactLessonContext(ctx: NormalizedTopic): string {
  const lines = [
    `Bài: ${ctx.name} (${SUBJECTS[ctx.subject].shortName} ${ctx.grade} - ${ctx.category})`,
  ];
  if (ctx.definition?.trim()) {
    lines.push(`Ý chính: ${ctx.definition.trim().slice(0, 220)}`);
  }
  if (ctx.formulas.length > 0) {
    lines.push(`Công thức: ${ctx.formulas.slice(0, 3).join(' | ').slice(0, 260)}`);
  }
  if (ctx.examTraps && ctx.examTraps.length > 0) {
    lines.push(`Bẫy: ${ctx.examTraps.slice(0, 2).join(' ; ').slice(0, 180)}`);
  }
  if (ctx.commonErrors && ctx.commonErrors.length > 0) {
    lines.push(`Lỗi hay sai: ${ctx.commonErrors.slice(0, 2).join(' ; ').slice(0, 160)}`);
  }
  return lines.join('\n');
}

export async function testGeminiConnection(
  apiKey: string,
  signal?: AbortSignal
): Promise<{ ok: boolean; modelUsed: string }> {
  const result = await callWithFallback({
    apiKey,
    input: 'Trả lời đúng một từ: OK',
    systemInstruction: 'Chỉ trả lời đúng một từ OK.',
    temperature: 0,
    maxOutputTokens: 16,
    thinkingLevel: 'minimal',
    preferDirectKey: apiKey.trim().length > 0,
    signal,
  });
  return { ok: result.text.trim().length > 0, modelUsed: result.modelUsed };
}

export async function enrichTopicWithAI(
  apiKey: string,
  topic: NormalizedTopic,
  signal?: AbortSignal
): Promise<AIEnrichedTopicContent> {
  const subjectName = SUBJECTS[topic.subject].name;
  const prompt = `Biên soạn ngắn gọn bài "${topic.name}" (${subjectName} lớp ${topic.grade}, ${topic.category}/${topic.subcategory}) chuẩn SGK GDPT 2018.
Công thức Toán/Lý/Hóa dùng $...$. Điền đủ các trường JSON, selfCheck chỉ 1 đáp án đúng.`.trim();

  const dedupeKey = isProxyOnlyMode(apiKey)
    ? buildCompactSignature(['enrich', topic.id])
    : undefined;

  const { text: rawJson } = await runSerialized(
    () =>
      callWithFallback({
        apiKey,
        input: prompt,
        systemInstruction:
          'Giáo viên cốt cán THCS Việt Nam. Trả JSON súc tích, chính xác tuyệt đối, tiếng Việt tự nhiên.',
        thinkingLevel: 'low',
        maxOutputTokens: DEFAULT_CHAT_MAX_OUTPUT_TOKENS,
        jsonSchema: {
          type: 'object',
          properties: {
            objectives: { type: 'array', items: { type: 'string' } },
            summary: { type: 'string' },
            keyPoints: { type: 'array', items: { type: 'string' } },
            formulas: { type: 'array', items: { type: 'string' } },
            formulaExplain: { type: 'string' },
            conditions: { type: 'string' },
            example: {
              type: 'object',
              properties: {
                prompt: { type: 'string' },
                solution: { type: 'string' },
              },
              required: ['prompt', 'solution'],
            },
            method: { type: 'array', items: { type: 'string' } },
            commonErrors: { type: 'array', items: { type: 'string' } },
            examTraps: { type: 'array', items: { type: 'string' } },
            selfCheck: {
              type: 'object',
              properties: {
                question: { type: 'string' },
                options: {
                  type: 'object',
                  properties: {
                    A: { type: 'string' },
                    B: { type: 'string' },
                    C: { type: 'string' },
                    D: { type: 'string' },
                  },
                  required: ['A', 'B', 'C', 'D'],
                },
                answer: { type: 'string', enum: ['A', 'B', 'C', 'D'] },
                explanation: { type: 'string' },
              },
              required: ['question', 'options', 'answer', 'explanation'],
            },
            memoryTip: { type: 'string' },
          },
          required: [
            'objectives',
            'summary',
            'keyPoints',
            'formulas',
            'formulaExplain',
            'conditions',
            'example',
            'method',
            'commonErrors',
            'examTraps',
            'selfCheck',
            'memoryTip',
          ],
        },
        signal,
      }),
    signal,
    dedupeKey
  );

  const parsed = parseSafeJson<Partial<AIEnrichedTopicContent>>(
    rawJson,
    'Dữ liệu AI trả về chưa đúng định dạng. Vui lòng thử lại.'
  );

  return {
    topicId: topic.id,
    objectives: cleanStringList(parsed.objectives),
    summary: typeof parsed.summary === 'string' ? parsed.summary.trim() : '',
    keyPoints: cleanStringList(parsed.keyPoints),
    formulas: cleanStringList(parsed.formulas),
    formulaExplain: typeof parsed.formulaExplain === 'string' ? parsed.formulaExplain.trim() : '',
    conditions: typeof parsed.conditions === 'string' ? parsed.conditions.trim() : '',
    example: {
      prompt: parsed.example?.prompt?.trim() ?? '',
      solution: parsed.example?.solution?.trim() ?? '',
    },
    method: cleanStringList(parsed.method),
    commonErrors: cleanStringList(parsed.commonErrors),
    examTraps: cleanStringList(parsed.examTraps),
    selfCheck: {
      question: parsed.selfCheck?.question?.trim() ?? '',
      options: {
        A: parsed.selfCheck?.options?.A?.trim() ?? '',
        B: parsed.selfCheck?.options?.B?.trim() ?? '',
        C: parsed.selfCheck?.options?.C?.trim() ?? '',
        D: parsed.selfCheck?.options?.D?.trim() ?? '',
      },
      answer: normalizeOptionKey(parsed.selfCheck?.answer),
      explanation: parsed.selfCheck?.explanation?.trim() ?? '',
    },
    memoryTip: typeof parsed.memoryTip === 'string' ? parsed.memoryTip.trim() : '',
    createdAt: new Date().toISOString(),
  };
}

/**
 * Tạo đề thi thử AI theo lô gọn (tối đa 5–10 câu/lần) nhằm tránh 429 và giảm tối đa độ trễ.
 */
export async function generateAIExamBundle(params: {
  apiKey: string;
  subject: SubjectId;
  count: number;
  difficulty: 'de' | 'trung_binh' | 'kho';
  avoidQuestions?: string[];
  includeLiteratureContext?: boolean;
  signal?: AbortSignal;
}): Promise<GeneratedAIExamBundle> {
  const safeCount = Math.min(10, Math.max(1, Math.round(params.count)));
  const blueprint = EXAM_BLUEPRINTS[params.subject];
  const subjectName = SUBJECTS[params.subject].name;
  const diffLabel =
    params.difficulty === 'de'
      ? 'cơ bản'
      : params.difficulty === 'kho'
      ? 'vận dụng cao'
      : 'chuẩn thi 10';

  const isLiterature = params.subject === 'van' && params.includeLiteratureContext !== false;
  const avoidNote =
    params.avoidQuestions && params.avoidQuestions.length > 0
      ? `Không lặp ý: ${params.avoidQuestions
          .slice(0, 8)
          .map((q) => q.slice(0, 48))
          .join(' | ')}.`
      : '';

  const prompt = [
    `Tạo đúng ${safeCount} câu trắc nghiệm ${subjectName} (lớp 9, mức ${diffLabel}).`,
    `Mỗi câu gồm 4 lựa chọn A/B/C/D (1 đáp án đúng), explanation ngắn gọn dưới 2 câu, công thức dùng $...$.`,
    isLiterature
      ? 'Bắt buộc có readingPassage (6-10 dòng thơ hoặc ~110 từ ngoài SGK) và essayGuide (NLXH ~200 chữ + NLVH, mỗi đề 3 ý dàn ý ngắn).'
      : '',
    avoidNote,
  ]
    .filter(Boolean)
    .join('\n');

  const questionItemSchema = {
    type: 'object',
    properties: {
      question: { type: 'string' },
      options: {
        type: 'object',
        properties: {
          A: { type: 'string' },
          B: { type: 'string' },
          C: { type: 'string' },
          D: { type: 'string' },
        },
        required: ['A', 'B', 'C', 'D'],
      },
      answer: { type: 'string', enum: ['A', 'B', 'C', 'D'] },
      explanation: { type: 'string' },
      section: { type: 'string' },
    },
    required: ['question', 'options', 'answer', 'explanation'],
  };

  const schema: Record<string, unknown> = isLiterature
    ? {
        type: 'object',
        properties: {
          readingPassage: { type: 'string' },
          questions: { type: 'array', items: questionItemSchema },
          essayGuide: {
            type: 'object',
            properties: {
              nlxhPrompt: { type: 'string' },
              nlxhOutline: { type: 'array', items: { type: 'string' } },
              nlvhPrompt: { type: 'string' },
              nlvhOutline: { type: 'array', items: { type: 'string' } },
            },
            required: ['nlxhPrompt', 'nlxhOutline', 'nlvhPrompt', 'nlvhOutline'],
          },
        },
        required: ['readingPassage', 'questions', 'essayGuide'],
      }
    : {
        type: 'object',
        properties: {
          questions: { type: 'array', items: questionItemSchema },
        },
        required: ['questions'],
      };

  const thinkingLevel: ThinkingLevel =
    params.subject === 'van' || params.difficulty === 'kho' ? 'low' : 'minimal';

  const dedupeKey = isProxyOnlyMode(params.apiKey)
    ? buildCompactSignature(['exam', params.subject, safeCount, params.difficulty, isLiterature])
    : undefined;

  const { text: rawJson, modelUsed } = await runSerialized(
    () =>
      callWithFallback({
        apiKey: params.apiKey,
        input: prompt,
        systemInstruction: `Hội đồng ra đề GDPT 2018. ${blueprint.systemGuide} Xuất JSON đúng schema, ngắn gọn, không lan man.`,
        jsonSchema: schema,
        temperature: 0.3,
        maxOutputTokens: safeCount <= 5 ? 2400 : 3800,
        thinkingLevel,
        signal: params.signal,
      }),
    params.signal,
    dedupeKey
  );

  const parsed = parseSafeJson<{
    readingPassage?: string;
    questions?: Array<Partial<AIExamQuestion>>;
    essayGuide?: Partial<LiteratureEssayGuide>;
  }>(rawJson, 'Đề thi AI tạo ra chưa đúng định dạng. Vui lòng thử tạo lại.');

  const rawQuestions = Array.isArray(parsed)
    ? (parsed as Array<Partial<AIExamQuestion>>)
    : Array.isArray(parsed.questions)
    ? parsed.questions
    : [];

  if (rawQuestions.length === 0) {
    throw new GeminiClientError('AI chưa trả về câu hỏi nào. Vui lòng thử lại.');
  }

  const stamp = Date.now();
  const questions: AIExamQuestion[] = rawQuestions
    .filter((obj) => Boolean(obj?.question?.trim()) && Boolean(obj?.options?.A))
    .slice(0, safeCount)
    .map((obj, idx) => ({
      id: `ai_${params.subject}_${stamp}_${idx}`,
      section: typeof obj.section === 'string' ? obj.section.trim() : undefined,
      question: obj.question!.trim(),
      options: {
        A: obj.options?.A?.trim() ?? '',
        B: obj.options?.B?.trim() ?? '',
        C: obj.options?.C?.trim() ?? '',
        D: obj.options?.D?.trim() ?? '',
      },
      answer: normalizeOptionKey(obj.answer),
      explanation: typeof obj.explanation === 'string' ? obj.explanation.trim() : '',
      topicTag: typeof obj.topicTag === 'string' ? obj.topicTag.trim() : subjectName,
    }));

  if (questions.length === 0) {
    throw new GeminiClientError('AI chưa trả về câu hỏi hợp lệ. Vui lòng thử lại.');
  }

  const essayGuide: LiteratureEssayGuide | undefined =
    isLiterature && parsed.essayGuide?.nlxhPrompt
      ? {
          nlxhPrompt: parsed.essayGuide.nlxhPrompt.trim(),
          nlxhOutline: cleanStringList(parsed.essayGuide.nlxhOutline),
          nlvhPrompt: parsed.essayGuide.nlvhPrompt?.trim() ?? '',
          nlvhOutline: cleanStringList(parsed.essayGuide.nlvhOutline),
        }
      : undefined;

  return {
    questions,
    readingPassage:
      isLiterature && typeof parsed.readingPassage === 'string'
        ? parsed.readingPassage.trim()
        : undefined,
    essayGuide,
    blueprintTitle: blueprint.title,
    modelUsed,
  };
}

export async function generateAIExam(params: {
  apiKey: string;
  subject: SubjectId;
  count: 5 | 10 | 15;
  difficulty: 'de' | 'trung_binh' | 'kho';
  signal?: AbortSignal;
}): Promise<AIExamQuestion[]> {
  const bundle = await generateAIExamBundle(params);
  return bundle.questions;
}

/**
 * Tạo bộ thẻ Flashcard LÝ THUYẾT thuần túy (1 lần gọi gọn, tối đa 10 thẻ, không bài tập dài).
 */
export async function generateTheoryFlashcards(params: {
  apiKey: string;
  subject: SubjectId;
  grade: GradeLevel;
  topicFocus: string;
  count?: number;
  avoidFronts?: string[];
  signal?: AbortSignal;
}): Promise<AITheoryFlashcard[]> {
  const subjectName = SUBJECTS[params.subject].name;
  const count = Math.min(10, Math.max(3, params.count ?? 5));
  const avoidNote =
    params.avoidFronts && params.avoidFronts.length > 0
      ? `Không lặp thẻ: ${params.avoidFronts.slice(0, 8).map((s) => s.slice(0, 32)).join(' | ')}.`
      : '';

  const prompt = [
    `Tạo đúng ${count} thẻ Flashcard LÝ THUYẾT: ${subjectName} lớp ${params.grade} — "${params.topicFocus}".`,
    `Chỉ định nghĩa, công thức (bọc trong $...$, thoát dấu \\\\ chuẩn JSON), quy tắc, từ vựng hoặc bẫy lý thuyết. KHÔNG ra bài tập hay A/B/C/D.`,
    `front: 1 dòng. back: tối đa 3 dòng. memoryTip: 1 câu ngắn.`,
    avoidNote,
  ]
    .filter(Boolean)
    .join('\n');

  const dedupeKey = isProxyOnlyMode(params.apiKey)
    ? buildCompactSignature(['flashcards', params.subject, params.grade, params.topicFocus.slice(0, 60), count])
    : undefined;

  const { text: rawJson } = await runSerialized(
    () =>
      callWithFallback({
        apiKey: params.apiKey,
        input: prompt,
        systemInstruction: 'Thiết kế Flashcard ghi nhớ nhanh chuẩn GDPT 2018 Việt Nam. Xuất JSON đúng schema, ngắn gọn.',
        jsonSchema: {
          type: 'object',
          properties: {
            cards: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  front: { type: 'string' },
                  back: { type: 'string' },
                  memoryTip: { type: 'string' },
                },
                required: ['front', 'back', 'memoryTip'],
              },
            },
          },
          required: ['cards'],
        },
        temperature: 0.35,
        maxOutputTokens: 2000,
        thinkingLevel: 'minimal',
        signal: params.signal,
      }),
    params.signal,
    dedupeKey
  );

  const parsed = parseSafeJson<{ cards?: Array<Partial<AITheoryFlashcard>> }>(
    rawJson,
    'Dữ liệu thẻ ghi nhớ AI trả về chưa đúng định dạng. Vui lòng thử lại.'
  );

  const rawCards = Array.isArray(parsed)
    ? (parsed as Array<Partial<AITheoryFlashcard>>)
    : Array.isArray(parsed.cards)
    ? parsed.cards
    : [];

  if (rawCards.length === 0) {
    throw new GeminiClientError('AI chưa tạo được thẻ lý thuyết nào. Vui lòng thử lại.');
  }

  return rawCards
    .filter((c) => Boolean(c.front?.trim()) && Boolean(c.back?.trim()))
    .slice(0, count)
    .map((c) => ({
      deckName: `${SUBJECTS[params.subject].shortName} ${params.grade} · ${params.topicFocus}`,
      front: c.front!.trim(),
      back: c.back!.trim(),
      memoryTip: c.memoryTip?.trim() ?? '',
    }));
}

export const TUTOR_SYSTEM_PROMPT = `Bạn là gia sư THCS thân thiện tại Việt Nam, nắm vững Chương trình GDPT 2018 (Toán, Ngữ văn, Tiếng Anh, KHTN lớp 6–9) và đề thi tuyển sinh vào lớp 10.
Quy tắc BẮT BUỘC:
1. Vào thẳng trọng tâm, ngắn gọn, dễ đọc trên điện thoại.
2. Khi giải bài/giải thích, trình bày theo 3 ý:
   - **1. Hướng giải nhanh**: chốt ý tưởng/đáp án trong 1–2 câu.
   - **2. Các bước chi tiết**: gạch đầu dòng rõ ràng, công thức dùng KaTeX $...$ hoặc $$...$$.
   - **3. Bẫy hay sai**: 1 lưu ý đắt giá tránh mất điểm.
3. Nếu thiếu dữ kiện, trả lời phần chắc chắn và hỏi lại đúng 1 câu gợi mở.`;

function buildTutorInput(params: {
  subject: SubjectId;
  history: TutorMessage[];
  question: string;
  lessonContext?: NormalizedTopic | null;
  wrongQuestionContext?: WrongQuestionContext | null;
}): string {
  const subjectName = SUBJECTS[params.subject].name;
  // Sliding window: tối đa 6 tin nhắn gần nhất để giảm token & tăng tốc độ phản hồi
  const recentHistory = params.history.slice(-MAX_CHAT_HISTORY_MESSAGES);
  const historyText = recentHistory
    .map((m) => `${m.role === 'user' ? 'HS' : 'GS'}: ${m.content.slice(0, 600)}`)
    .join('\n');

  const contextParts: string[] = [];
  if (params.lessonContext) {
    contextParts.push(buildCompactLessonContext(params.lessonContext));
  }
  if (params.wrongQuestionContext) {
    const wq = params.wrongQuestionContext;
    contextParts.push(
      `Câu sai: ${wq.question.slice(0, 320)}${wq.chosenAnswer ? ` | Chọn: ${wq.chosenAnswer}` : ''}${wq.correctAnswer ? ` | Đúng: ${wq.correctAnswer}` : ''}`
    );
  }

  const contextBlock = contextParts.length > 0 ? `[Ngữ cảnh]\n${contextParts.join('\n')}\n\n` : '';
  return historyText
    ? `${contextBlock}[Lịch sử gần nhất]\n${historyText}\n\nCâu hỏi (${subjectName}): ${params.question}`
    : `${contextBlock}Câu hỏi (${subjectName}): ${params.question}`;
}

/**
 * Streaming Gia sư AI (ưu tiên TTFB & flush chunk sớm trên luồng proxy).
 * Tự động tách timeout chờ chunk đầu vs watchdog giữa các chunk; trả về metadata finishReason/truncated.
 */
export async function askTutorAIStream(params: {
  apiKey: string;
  subject: SubjectId;
  history: TutorMessage[];
  question: string;
  lessonContext?: NormalizedTopic | null;
  wrongQuestionContext?: WrongQuestionContext | null;
  thinkingLevel?: ThinkingLevel;
  continueFrom?: string;
  onChunk: (delta: string, accumulated: string) => void;
  onStatus?: (phase: 'connecting' | 'streaming') => void;
  signal?: AbortSignal;
}): Promise<TutorStreamResult> {
  const subjectName = SUBJECTS[params.subject].name;
  const proxyOnly = isProxyOnlyMode(params.apiKey);
  const input = buildTutorInput(params);
  const thinkingLevel =
    params.thinkingLevel ??
    detectTutorThinkingLevel(
      params.subject,
      params.question,
      Boolean(params.wrongQuestionContext),
      proxyOnly
    );
  const maxOutputTokens = proxyOnly
    ? params.continueFrom
      ? PROXY_CONTINUE_MAX_OUTPUT_TOKENS
      : PROXY_CHAT_MAX_OUTPUT_TOKENS
    : DEFAULT_CHAT_MAX_OUTPUT_TOKENS;

  return streamWithFallback({
    apiKey: params.apiKey,
    input,
    systemInstruction: `${TUTOR_SYSTEM_PROMPT}\nMôn: ${subjectName}.`,
    temperature: 0.4,
    maxOutputTokens,
    thinkingLevel,
    continueFrom: params.continueFrom,
    onChunk: params.onChunk,
    onStatus: params.onStatus,
    signal: params.signal,
  });
}

export async function askTutorAI(params: {
  apiKey: string;
  subject: SubjectId;
  history: TutorMessage[];
  question: string;
  lessonContext?: NormalizedTopic | null;
  wrongQuestionContext?: WrongQuestionContext | null;
  thinkingLevel?: ThinkingLevel;
  signal?: AbortSignal;
}): Promise<string> {
  const subjectName = SUBJECTS[params.subject].name;
  const proxyOnly = isProxyOnlyMode(params.apiKey);
  const input = buildTutorInput(params);
  const thinkingLevel =
    params.thinkingLevel ??
    detectTutorThinkingLevel(
      params.subject,
      params.question,
      Boolean(params.wrongQuestionContext),
      proxyOnly
    );

  const { text } = await callWithFallback({
    apiKey: params.apiKey,
    input,
    systemInstruction: `${TUTOR_SYSTEM_PROMPT}\nMôn: ${subjectName}.`,
    temperature: 0.4,
    maxOutputTokens: proxyOnly ? PROXY_CHAT_MAX_OUTPUT_TOKENS : DEFAULT_CHAT_MAX_OUTPUT_TOKENS,
    thinkingLevel,
    signal: params.signal,
  });
  return text;
}

/**
 * Streaming giải thích nhanh đáp án (dùng cho nút giải thích trong bài luyện đề).
 */
export async function explainAnswerStream(params: {
  apiKey: string;
  subject: SubjectId;
  question: string;
  chosenAnswer?: string;
  correctAnswer: string;
  baseExplanation?: string;
  onChunk: (delta: string, accumulated: string) => void;
  onStatus?: (phase: 'connecting' | 'streaming') => void;
  signal?: AbortSignal;
}): Promise<string> {
  const proxyOnly = isProxyOnlyMode(params.apiKey);
  const input = `Câu hỏi (${SUBJECTS[params.subject].shortName}): ${params.question}
Học sinh chọn: ${params.chosenAnswer || 'bỏ trống'} | Đáp án đúng: ${params.correctAnswer}
${params.baseExplanation ? `Gợi ý gốc: ${params.baseExplanation.slice(0, 220)}` : ''}
Giải thích ngắn gọn dễ hiểu trong 3–4 dòng, công thức dùng $...$.`;

  const { text } = await streamWithFallback({
    apiKey: params.apiKey,
    input,
    systemInstruction: 'Gia sư THCS Việt Nam. Trả lời cực gọn, đúng trọng tâm, chuẩn KaTeX $...$.',
    temperature: 0.3,
    maxOutputTokens: proxyOnly ? PROXY_QUICK_EXPLAIN_MAX_OUTPUT_TOKENS : DEFAULT_CHAT_MAX_OUTPUT_TOKENS,
    thinkingLevel: 'minimal',
    onChunk: params.onChunk,
    onStatus: params.onStatus,
    signal: params.signal,
  });
  return text;
}

/* ===== AI TẠO NỘI DUNG NHANH CHO TRUNG TÂM TRÒ CHƠI (BATCH 5–10 CÂU, 1 LẦN GỌI) ===== */

export interface AIGameSpeedQuestion {
  id: string;
  subject: SubjectId;
  question: string;
  options: Record<OptionKey, string>;
  answer: OptionKey;
  explanation: string;
}

export interface AIGameTrapCard {
  id: string;
  subject: SubjectId;
  topicName: string;
  statement: string;
  isTrap: boolean;
  explanation: string;
}

export interface AIGameWordleEntry {
  word: string;
  subject: SubjectId;
  hint: string;
  summary: string;
}

export interface AIGameMatchPair {
  id: string;
  subject: SubjectId;
  left: string;
  right: string;
}

function sanitizeWordleToken(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'D')
    .replace(/[^a-zA-Z]/g, '')
    .toUpperCase();
}

export async function generateSpeedGameQuestions(params: {
  apiKey: string;
  subject: SubjectId | 'all';
  count?: number;
  avoidQuestions?: string[];
  signal?: AbortSignal;
}): Promise<AIGameSpeedQuestion[]> {
  const count = Math.min(10, Math.max(4, params.count ?? 5));
  const scopeLabel =
    params.subject === 'all' ? 'cả 4 môn Toán, Văn, Anh, KHTN' : SUBJECTS[params.subject].name;
  const avoidNote =
    params.avoidQuestions && params.avoidQuestions.length > 0
      ? `Tránh lặp: ${params.avoidQuestions.slice(0, 6).map((q) => q.slice(0, 36)).join(' | ')}.`
      : '';

  const prompt = `Tạo đúng ${count} câu trắc nghiệm nhanh GDPT 2018 (${scopeLabel}).
Câu hỏi ngắn 1 dòng, mọi công thức Toán/Lý/Hóa bọc trong $...$ (không dùng $$), thoát dấu \\\\ chuẩn JSON. explanation dưới 2 câu. subject: "toan"|"van"|"english"|"khtn". ${avoidNote}`.trim();

  const dedupeKey = isProxyOnlyMode(params.apiKey)
    ? buildCompactSignature(['game_speed', params.subject, count])
    : undefined;

  const { text: rawJson } = await runSerialized(
    () =>
      callWithFallback({
        apiKey: params.apiKey,
        input: prompt,
        systemInstruction: 'Soạn câu hỏi phản xạ 60s lớp 6–9 GDPT 2018. Xuất JSON đúng schema, đáp án chính xác.',
        jsonSchema: {
          type: 'object',
          properties: {
            questions: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  subject: { type: 'string', enum: ['toan', 'van', 'english', 'khtn'] },
                  question: { type: 'string' },
                  options: {
                    type: 'object',
                    properties: {
                      A: { type: 'string' },
                      B: { type: 'string' },
                      C: { type: 'string' },
                      D: { type: 'string' },
                    },
                    required: ['A', 'B', 'C', 'D'],
                  },
                  answer: { type: 'string', enum: ['A', 'B', 'C', 'D'] },
                  explanation: { type: 'string' },
                },
                required: ['subject', 'question', 'options', 'answer', 'explanation'],
              },
            },
          },
          required: ['questions'],
        },
        temperature: 0.55,
        maxOutputTokens: 2200,
        thinkingLevel: 'minimal',
        signal: params.signal,
      }),
    params.signal,
    dedupeKey
  );

  const parsed = parseSafeJson<{
    questions?: Array<{
      subject?: string;
      question?: string;
      options?: Record<string, string>;
      answer?: string;
      explanation?: string;
    }>;
  }>(rawJson, 'Chưa đọc được bộ câu hỏi AI tạo ra. Vui lòng thử lại.');

  const list = Array.isArray(parsed.questions) ? parsed.questions : [];
  const validSubjects = new Set<SubjectId>(['toan', 'van', 'english', 'khtn']);
  const stamp = Date.now();

  const results = list
    .filter((item) => Boolean(item?.question?.trim()) && Boolean(item?.options?.A))
    .slice(0, count)
    .map((item, idx) => {
      const fallbackSubj: SubjectId = params.subject === 'all' ? 'toan' : params.subject;
      const subj = validSubjects.has(item.subject as SubjectId)
        ? (item.subject as SubjectId)
        : fallbackSubj;
      return {
        id: `ai_sp_${stamp}_${idx}`,
        subject: subj,
        question: item.question!.trim(),
        options: {
          A: item.options?.A?.trim() ?? '',
          B: item.options?.B?.trim() ?? '',
          C: item.options?.C?.trim() ?? '',
          D: item.options?.D?.trim() ?? '',
        },
        answer: normalizeOptionKey(item.answer),
        explanation: item.explanation?.trim() ?? '',
      };
    });

  if (results.length === 0) {
    throw new GeminiClientError('AI chưa tạo được câu hỏi nào.');
  }
  return results;
}

export async function generateTrapGameCards(params: {
  apiKey: string;
  subject: SubjectId | 'all';
  count?: number;
  signal?: AbortSignal;
}): Promise<AIGameTrapCard[]> {
  const count = Math.min(10, Math.max(4, params.count ?? 6));
  const scopeLabel =
    params.subject === 'all' ? 'cả 4 môn Toán, Văn, Anh, KHTN' : SUBJECTS[params.subject].name;

  const prompt = `Tạo đúng ${count} nhận định "Đúng hay Bẫy?" thi vào 10 (${scopeLabel}).
50% đúng (isTrap: false), 50% bẫy (isTrap: true). statement 1–2 câu, mọi công thức bọc trong $...$ (không dùng $$, thoát \\\\ chuẩn JSON), explanation dưới 2 câu.`.trim();

  const dedupeKey = isProxyOnlyMode(params.apiKey)
    ? buildCompactSignature(['game_trap', params.subject, count])
    : undefined;

  const { text: rawJson } = await runSerialized(
    () =>
      callWithFallback({
        apiKey: params.apiKey,
        input: prompt,
        systemInstruction: 'Chuyên gia phát hiện lỗi sai THCS GDPT 2018. Xuất JSON đúng schema.',
        jsonSchema: {
          type: 'object',
          properties: {
            cards: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  subject: { type: 'string', enum: ['toan', 'van', 'english', 'khtn'] },
                  topicName: { type: 'string' },
                  statement: { type: 'string' },
                  isTrap: { type: 'boolean' },
                  explanation: { type: 'string' },
                },
                required: ['subject', 'topicName', 'statement', 'isTrap', 'explanation'],
              },
            },
          },
          required: ['cards'],
        },
        temperature: 0.6,
        maxOutputTokens: 1800,
        thinkingLevel: 'minimal',
        signal: params.signal,
      }),
    params.signal,
    dedupeKey
  );

  const parsed = parseSafeJson<{
    cards?: Array<{
      subject?: string;
      topicName?: string;
      statement?: string;
      isTrap?: boolean;
      explanation?: string;
    }>;
  }>(rawJson, 'Chưa đọc được bộ thẻ Bẫy AI tạo ra. Vui lòng thử lại.');

  const list = Array.isArray(parsed.cards) ? parsed.cards : [];
  const validSubjects = new Set<SubjectId>(['toan', 'van', 'english', 'khtn']);
  const stamp = Date.now();

  const results = list
    .filter((c) => Boolean(c?.statement?.trim()))
    .slice(0, count)
    .map((c, idx) => {
      const fallbackSubj: SubjectId = params.subject === 'all' ? 'toan' : params.subject;
      const subj = validSubjects.has(c.subject as SubjectId) ? (c.subject as SubjectId) : fallbackSubj;
      return {
        id: `ai_tr_${stamp}_${idx}`,
        subject: subj,
        topicName: c.topicName?.trim() || SUBJECTS[subj].shortName,
        statement: c.statement!.trim(),
        isTrap: Boolean(c.isTrap),
        explanation: c.explanation?.trim() ?? '',
      };
    });

  if (results.length === 0) {
    throw new GeminiClientError('AI chưa tạo được thẻ Đúng hay Bẫy nào.');
  }
  return results;
}

export async function generateWordleGameWords(params: {
  apiKey: string;
  subject: SubjectId | 'all';
  existingWords?: string[];
  count?: number;
  signal?: AbortSignal;
}): Promise<AIGameWordleEntry[]> {
  const count = Math.min(8, Math.max(4, params.count ?? 5));
  const scopeLabel =
    params.subject === 'all' ? 'cả 4 môn Toán, Văn, Anh, KHTN' : SUBJECTS[params.subject].name;
  const avoidList = (params.existingWords ?? []).slice(0, 20).join(', ');

  const prompt = `Tạo ${count} từ khóa Wordle GDPT 2018 (${scopeLabel}).
word: 1 từ A–Z không dấu 3–6 ký tự viết HOA. hint & summary: 1 câu ngắn (công thức bọc trong $...$, không dùng $$, thoát \\\\ chuẩn JSON).
${avoidList ? `Không lặp: ${avoidList}.` : ''}`.trim();

  const dedupeKey = isProxyOnlyMode(params.apiKey)
    ? buildCompactSignature(['game_wordle', params.subject, count])
    : undefined;

  const { text: rawJson } = await runSerialized(
    () =>
      callWithFallback({
        apiKey: params.apiKey,
        input: prompt,
        systemInstruction: 'Thiết kế từ khóa giáo dục THCS. Xuất JSON đúng schema, chỉ dùng A-Z cho word.',
        jsonSchema: {
          type: 'object',
          properties: {
            words: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  word: { type: 'string' },
                  subject: { type: 'string', enum: ['toan', 'van', 'english', 'khtn'] },
                  hint: { type: 'string' },
                  summary: { type: 'string' },
                },
                required: ['word', 'subject', 'hint', 'summary'],
              },
            },
          },
          required: ['words'],
        },
        temperature: 0.65,
        maxOutputTokens: 1400,
        thinkingLevel: 'minimal',
        signal: params.signal,
      }),
    params.signal,
    dedupeKey
  );

  const parsed = parseSafeJson<{
    words?: Array<{
      word?: string;
      subject?: string;
      hint?: string;
      summary?: string;
    }>;
  }>(rawJson, 'Chưa đọc được danh sách từ khóa AI tạo ra. Vui lòng thử lại.');

  const list = Array.isArray(parsed.words) ? parsed.words : [];
  const validSubjects = new Set<SubjectId>(['toan', 'van', 'english', 'khtn']);
  const seen = new Set<string>((params.existingWords ?? []).map((w) => sanitizeWordleToken(w)));
  const results: AIGameWordleEntry[] = [];

  for (const item of list) {
    const cleanWord = sanitizeWordleToken(item.word ?? '');
    if (cleanWord.length < 3 || cleanWord.length > 6 || seen.has(cleanWord)) continue;
    if (!item.hint?.trim()) continue;
    seen.add(cleanWord);
    const fallbackSubj: SubjectId = params.subject === 'all' ? 'toan' : params.subject;
    const subj = validSubjects.has(item.subject as SubjectId)
      ? (item.subject as SubjectId)
      : fallbackSubj;
    results.push({
      word: cleanWord,
      subject: subj,
      hint: item.hint.trim(),
      summary: item.summary?.trim() ?? '',
    });
    if (results.length >= count) break;
  }

  if (results.length === 0) {
    throw new GeminiClientError('AI chưa tạo được từ khóa hợp lệ (3–6 chữ cái).');
  }
  return results;
}

export async function generateMatchPairs(params: {
  apiKey: string;
  subject: SubjectId | 'all';
  count?: number;
  signal?: AbortSignal;
}): Promise<AIGameMatchPair[]> {
  const count = Math.min(10, Math.max(4, params.count ?? 6));
  const scopeLabel =
    params.subject === 'all' ? 'cả 4 môn Toán, Văn, Anh, KHTN' : SUBJECTS[params.subject].name;

  const prompt = `Tạo đúng ${count} cặp thẻ ghép kiến thức GDPT 2018 (${scopeLabel}).
left: khái niệm ngắn (2–5 từ). right: công thức bọc trong $...$ (không dùng $$, thoát \\\\ chuẩn JSON) hoặc ý nghĩa cốt lõi (1 dòng). Khớp 1–1 rõ ràng.`.trim();

  const dedupeKey = isProxyOnlyMode(params.apiKey)
    ? buildCompactSignature(['game_match', params.subject, count])
    : undefined;

  const { text: rawJson } = await runSerialized(
    () =>
      callWithFallback({
        apiKey: params.apiKey,
        input: prompt,
        systemInstruction: 'Thiết kế cặp thẻ ghép kiến thức THCS GDPT 2018. Xuất JSON đúng schema.',
        jsonSchema: {
          type: 'object',
          properties: {
            pairs: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  subject: { type: 'string', enum: ['toan', 'van', 'english', 'khtn'] },
                  left: { type: 'string' },
                  right: { type: 'string' },
                },
                required: ['subject', 'left', 'right'],
              },
            },
          },
          required: ['pairs'],
        },
        temperature: 0.55,
        maxOutputTokens: 1600,
        thinkingLevel: 'minimal',
        signal: params.signal,
      }),
    params.signal,
    dedupeKey
  );

  const parsed = parseSafeJson<{
    pairs?: Array<{ subject?: string; left?: string; right?: string }>;
  }>(rawJson, 'Chưa đọc được bộ cặp thẻ AI tạo ra. Vui lòng thử lại.');

  const list = Array.isArray(parsed.pairs) ? parsed.pairs : [];
  const validSubjects = new Set<SubjectId>(['toan', 'van', 'english', 'khtn']);
  const stamp = Date.now();

  const results = list
    .filter((p) => Boolean(p?.left?.trim()) && Boolean(p?.right?.trim()))
    .slice(0, count)
    .map((p, idx) => {
      const fallbackSubj: SubjectId = params.subject === 'all' ? 'toan' : params.subject;
      const subj = validSubjects.has(p.subject as SubjectId) ? (p.subject as SubjectId) : fallbackSubj;
      return {
        id: `ai_mp_${stamp}_${idx}`,
        subject: subj,
        left: p.left!.trim(),
        right: p.right!.trim(),
      };
    });

  if (results.length < 4) {
    throw new GeminiClientError('AI chưa tạo đủ cặp thẻ (tối thiểu 4 cặp).');
  }
  return results;
}
