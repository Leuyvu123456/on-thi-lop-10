import {
  AIEnrichedTopicContent,
  GradeLevel,
  NormalizedTopic,
  OptionKey,
  SubjectId,
} from '../types/knowledge';
import { SUBJECTS } from '../data/subjects';

// Chuỗi 5 mô hình mới nhất, khóa cứng ưu tiên tốc độ & chất lượng tiếng Việt
export const LOCKED_MODEL_FALLBACK_CHAIN = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemma-4-26b-a4b-it',
  'gemma-4-31b-it',
] as const;

const GEMINI_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';
const REQUEST_TIMEOUT_MS = 25000;
const FALLBACK_STATUS_CODES = new Set([400, 404, 429, 500, 502, 503, 504]);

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
    systemGuide: `Phân bổ câu hỏi BẮT BUỘC bám sát cấu trúc đề thi tuyển sinh vào lớp 10 môn Toán (120 phút, rút gọn theo đúng số câu yêu cầu):
(1) Rút gọn biểu thức chứa căn bậc hai, điều kiện xác định & tìm x để biểu thức thỏa mãn điều kiện.
(2) Hàm số bậc nhất y = ax + b hoặc Parabol y = ax² và sự tương giao giữa (d) và (P).
(3) Phương trình bậc hai & Hệ thức Vi-ét (bao gồm tìm tham số m để phương trình có nghiệm thỏa mãn hệ thức).
(4) Giải bài toán bằng cách lập phương trình / hệ phương trình (chuyển động, năng suất, làm chung – làm riêng, phần trăm).
(5) Hình học thực tế (tỉ số lượng giác góc nhọn, diện tích/thể tích hình trụ, hình nón, hình cầu).
(6) Hình học phẳng đường tròn (tứ giác nội tiếp, tính chất tiếp tuyến, chứng minh đẳng thức/thẳng hàng/góc bằng nhau).
Mọi đáp án số học phải được tự tính lại chính xác tuyệt đối trước khi xuất JSON.`,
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
    systemGuide: `Phân bổ câu hỏi BẮT BUỘC bám sát cấu trúc đề thi tuyển sinh vào lớp 10 môn Tiếng Anh (40 câu trắc nghiệm, rút gọn theo đúng số câu yêu cầu):
(1) Ngữ âm (phát âm đuôi -s/-es, -ed, nguyên âm) & Trọng âm (từ 2–3 âm tiết). Ghi rõ phần gạch chân bằng ký hiệu **bold** trong từ.
(2) Ngữ pháp & Từ vựng (thì động từ, câu điều kiện, câu bị động, câu tường thuật, mệnh đề quan hệ, so sánh kép, phrasal verbs, giới từ).
(3) Giao tiếp chức năng (chọn câu đáp phù hợp tình huống).
(4) Tìm lỗi sai (đánh dấu 4 cụm A/B/C/D trong câu bằng ngoặc vuông [A]... [B]... [C]... [D]...).
(5) Đọc điền từ (Cloze test) hoặc Đọc hiểu đoạn văn ngắn (kèm ngữ liệu gọn rõ ngay trong câu hỏi nếu là câu đọc hiểu).
(6) Viết lại câu đồng nghĩa (câu ước wish, suggest, although/despite/in spite of, so...that/such...that).
Giải thích đáp án bằng tiếng Việt súc tích, chỉ rõ dấu hiệu nhận biết ngữ pháp.`,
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
    systemGuide: `BẮT BUỘC bám sát cấu trúc đề thi tuyển sinh vào lớp 10 môn Ngữ văn theo Chương trình GDPT 2018 (dùng NGỮ LIỆU NGOÀI SGK — thơ hiện đại, truyện ngắn hoặc văn bản nghị luận ngắn, ghi rõ nguồn hoặc ghi "ngữ liệu sáng tác mô phỏng chuẩn GDPT 2018").
Cấu trúc 2 phần:
- Trường "readingPassage": Cung cấp 1 đoạn ngữ liệu ngoài SGK ngắn gọn, giàu sức gợi (6–12 dòng thơ hoặc 1 đoạn văn xuôi ~120–180 từ) làm gốc cho phần Đọc hiểu.
- Trường "questions": Hệ thống câu hỏi trắc nghiệm kiểm tra Đọc hiểu (nhận biết thể thơ, biện pháp tu từ, PTBĐ, nội dung, thông điệp) và kỹ năng viết (cách lập luận, chọn dẫn chứng, bố cục đoạn văn NLXH ~200 chữ và NLVH).
- Trường "essayGuide": Gồm 2 đề tự luận ngắn chuẩn cấu trúc thi vào 10: (nlxh) Đề viết đoạn văn Nghị luận xã hội ~200 chữ kèm 3 ý dàn ý ngắn; (nlvh) Đề viết đoạn văn Nghị luận văn học phân tích đặc sắc nội dung/nghệ thuật của ngữ liệu trên kèm 3 ý dàn ý ngắn.`,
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
    systemGuide: `Đây là chế độ ÔN TẬP KIỂM TRA ĐỊNH KÌ môn Khoa học tự nhiên lớp 9 (GDPT 2018), KHÔNG ép theo khung thi tuyển sinh vào 10.
Phân bổ câu hỏi hài hòa cả 3 phân môn:
- Vật lí (động năng, thế năng, khúc xạ/thấu kính, định luật Ohm, công & công suất điện).
- Hóa học (tính chất kim loại, dãy hoạt động hóa học, hiđrocacbon, rượu etylic, axit axetic, polime).
- Sinh học (quy luật phân li Mendel, cấu trúc/nhân đôi ADN, nguyên phân – giảm phân, biến dị, tiến hóa).
Đan xen câu hỏi lý thuyết, công thức KaTeX và bài toán/tình huống thực tiễn bám sát SGK lớp 9.`,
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
      parts?: Array<{ text?: string }>;
    };
    finishReason?: string;
  }>;
  error?: {
    message?: string;
    status?: string;
    code?: number;
  };
}

export class GeminiClientError extends Error {
  constructor(message: string, public readonly status?: number) {
    super(message);
    this.name = 'GeminiClientError';
  }
}

function extractOutputText(data: GeminiGenerateResponse): string {
  const parts = data.candidates?.[0]?.content?.parts;
  if (Array.isArray(parts)) {
    const joined = parts
      .map((part) => (typeof part.text === 'string' ? part.text : ''))
      .join('\n')
      .trim();
    if (joined) return joined;
  }
  return '';
}

function translateHttpError(status: number, serverMessage?: string): string {
  if (status === 400 && /api[_ ]?key/i.test(serverMessage ?? '')) {
    return 'Gemini API Key chưa đúng định dạng. Vui lòng kiểm tra lại trong mục Cài đặt.';
  }
  if (status === 401 || status === 403) {
    return 'API Key không có quyền truy cập hoặc đã hết hiệu lực. Hãy kiểm tra lại khóa cá nhân.';
  }
  if (status === 404) {
    return 'Không tìm thấy mô hình AI yêu cầu. Đang thử mô hình dự phòng...';
  }
  if (status === 429) {
    return 'Đã vượt quá giới hạn lượt gọi miễn phí. Hãy chờ ít phút rồi thử lại.';
  }
  if (status >= 500) {
    return 'Máy chủ Gemini đang bận. Vui lòng thử lại sau vài giây.';
  }
  return serverMessage
    ? `Không thể kết nối AI: ${serverMessage}`
    : `Yêu cầu AI thất bại (mã lỗi ${status}).`;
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

  try {
    return JSON.parse(stripped) as T;
  } catch {
    // Fallback: tìm khối JSON đầu tiên { ... } hoặc [ ... ] nếu mô hình dự phòng thêm chữ xung quanh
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
      try {
        return JSON.parse(candidate) as T;
      } catch {
        // tiếp tục thử slice tiếp theo
      }
    }

    throw new GeminiClientError(fallbackErrorMessage);
  }
}

async function requestSingleModel(params: {
  model: string;
  apiKey: string;
  input: string;
  systemInstruction: string;
  jsonSchema?: Record<string, unknown>;
  temperature?: number;
  signal?: AbortSignal;
}): Promise<string> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const forwardAbort = () => controller.abort();
  if (params.signal) {
    if (params.signal.aborted) {
      window.clearTimeout(timeoutId);
      throw new GeminiClientError('Đã hủy yêu cầu AI.');
    }
    params.signal.addEventListener('abort', forwardAbort, { once: true });
  }

  try {
    const isGemma = params.model.startsWith('gemma-');
    const generationConfig: Record<string, unknown> = {
      temperature: params.temperature ?? (isGemma ? 0.6 : params.jsonSchema ? 0.35 : 0.5),
      topP: 0.92,
      maxOutputTokens: 8192,
    };

    if (params.jsonSchema && !isGemma) {
      generationConfig.responseMimeType = 'application/json';
      generationConfig.responseSchema = normalizeGeminiSchema(params.jsonSchema);
    }

    const body: Record<string, unknown> = {
      systemInstruction: {
        parts: [{ text: params.systemInstruction }],
      },
      contents: [
        {
          role: 'user',
          parts: [
            {
              text:
                params.jsonSchema && isGemma
                  ? `${params.input}\n\nCHỈ TRẢ VỀ DUY NHẤT 1 đối tượng JSON hợp lệ đúng theo cấu trúc schema sau (không thêm lời dẫn, không bọc markdown):\n${JSON.stringify(params.jsonSchema)}`
                  : params.input,
            },
          ],
        },
      ],
      generationConfig,
    };

    const endpoint = `${GEMINI_API_BASE}/${params.model}:generateContent?key=${encodeURIComponent(params.apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    const data = (await response.json().catch(() => ({}))) as GeminiGenerateResponse;

    if (!response.ok) {
      throw new GeminiClientError(
        translateHttpError(response.status, data.error?.message),
        response.status
      );
    }

    const text = extractOutputText(data);
    if (!text) {
      throw new GeminiClientError('AI chưa trả về nội dung. Vui lòng thử lại.', 502);
    }
    return text;
  } catch (err) {
    if (err instanceof GeminiClientError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new GeminiClientError('Yêu cầu AI quá thời gian chờ, đang thử mô hình dự phòng...', 504);
    }
    throw new GeminiClientError(
      err instanceof Error ? `Lỗi kết nối mạng: ${err.message}` : 'Không thể kết nối tới Gemini API.',
      503
    );
  } finally {
    window.clearTimeout(timeoutId);
    if (params.signal) {
      params.signal.removeEventListener('abort', forwardAbort);
    }
  }
}

function delayWithAbort(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new GeminiClientError('Đã hủy yêu cầu AI.'));
      return;
    }
    const timer = window.setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      window.clearTimeout(timer);
      reject(new GeminiClientError('Đã hủy yêu cầu AI.'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

async function callGeminiInteraction(params: {
  apiKey: string;
  input: string;
  systemInstruction: string;
  jsonSchema?: Record<string, unknown>;
  temperature?: number;
  signal?: AbortSignal;
}): Promise<string> {
  const key = params.apiKey.trim();
  if (!key) {
    throw new GeminiClientError(
      'Chưa có Gemini API Key. Hãy dán khóa cá nhân trong mục Cài đặt để dùng tính năng AI.'
    );
  }

  let lastError: GeminiClientError | null = null;
  let quotaError: GeminiClientError | null = null;

  for (let i = 0; i < LOCKED_MODEL_FALLBACK_CHAIN.length; i += 1) {
    const model = LOCKED_MODEL_FALLBACK_CHAIN[i];
    if (params.signal?.aborted) {
      throw new GeminiClientError('Đã hủy yêu cầu AI.');
    }

    try {
      return await requestSingleModel({
        model,
        apiKey: key,
        input: params.input,
        systemInstruction: params.systemInstruction,
        jsonSchema: params.jsonSchema,
        temperature: params.temperature,
        signal: params.signal,
      });
    } catch (err) {
      const geminiErr =
        err instanceof GeminiClientError
          ? err
          : new GeminiClientError('Không thể kết nối tới mô hình AI.', 503);
      lastError = geminiErr;

      if (geminiErr.status === 429 && !quotaError) {
        quotaError = geminiErr;
      }

      // Sai khóa API (401/403 hoặc 400 báo API key sai) thì dừng ngay
      if (
        geminiErr.status === 401 ||
        geminiErr.status === 403 ||
        /API Key chưa đúng/i.test(geminiErr.message)
      ) {
        throw geminiErr;
      }

      if (geminiErr.status && FALLBACK_STATUS_CODES.has(geminiErr.status)) {
        // Nghỉ ngắn trước khi chuyển mô hình khi gặp 5xx / 429 để tránh dồn request lúc cao điểm
        const hasNext = i < LOCKED_MODEL_FALLBACK_CHAIN.length - 1;
        if (hasNext && (geminiErr.status >= 500 || geminiErr.status === 429)) {
          await delayWithAbort(900, params.signal);
        }
        continue;
      }
      throw geminiErr;
    }
  }

  throw (
    quotaError ??
    lastError ??
    new GeminiClientError(
      'Tất cả mô hình AI dự phòng đều đang bận hoặc tạm không khả dụng. Vui lòng thử lại sau ít phút.'
    )
  );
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

export async function testGeminiConnection(
  apiKey: string,
  signal?: AbortSignal
): Promise<boolean> {
  const result = await callGeminiInteraction({
    apiKey,
    input: 'Trả lời đúng một từ: OK',
    systemInstruction: 'Chỉ trả lời ngắn gọn đúng một từ.',
    temperature: 0,
    signal,
  });
  return result.trim().length > 0;
}

export async function enrichTopicWithAI(
  apiKey: string,
  topic: NormalizedTopic,
  signal?: AbortSignal
): Promise<AIEnrichedTopicContent> {
  const subjectName = SUBJECTS[topic.subject].name;
  const prompt = `
Hãy biên soạn nội dung chi tiết, súc tích và chuẩn xác cho bài học sau bám sát hệ thống SGK Chương trình GDPT 2018 (NXB Giáo dục Việt Nam):
- Môn: ${subjectName} (Lớp ${topic.grade})
- Mạch kiến thức / Chủ đề: ${topic.category} / ${topic.subcategory}
- Tên bài học: ${topic.name}

Yêu cầu bắt buộc:
1. Ngôn ngữ 100% tiếng Việt tự nhiên, ngắn gọn, dễ hiểu với học sinh THCS lớp ${topic.grade}.
2. Mọi công thức Toán, Lý, Hóa viết đúng cú pháp KaTeX ($...$ hoặc $$...$$). Với Ngữ văn/Tiếng Anh, trường formulas ghi các cấu trúc, sơ đồ dàn ý hoặc mẫu câu trọng tâm.
3. Điền đầy đủ: objectives, summary, keyPoints, formulas, formulaExplain, conditions, example, method, commonErrors, examTraps, memoryTip, selfCheck (chỉ 1 đáp án đúng duy nhất).
`.trim();

  const rawJson = await callGeminiInteraction({
    apiKey,
    input: prompt,
    systemInstruction:
      'Bạn là giáo viên cốt cán THCS tại Việt Nam, biên soạn học liệu bám sát SGK GDPT 2018. Tự kiểm tra tính chính xác của công thức, lời giải và đáp án trắc nghiệm trước khi trả JSON.',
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
  });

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
 * Tạo đề thi thử AI chuẩn cấu trúc thi vào lớp 10 (Toán, Tiếng Anh, Ngữ văn)
 * hoặc Ôn tập kiểm tra định kì (KHTN) với JSON Schema ép cứng.
 */
export async function generateAIExamBundle(params: {
  apiKey: string;
  subject: SubjectId;
  count: 5 | 10 | 15;
  difficulty: 'de' | 'trung_binh' | 'kho';
  signal?: AbortSignal;
}): Promise<GeneratedAIExamBundle> {
  const blueprint = EXAM_BLUEPRINTS[params.subject];
  const subjectName = SUBJECTS[params.subject].name;
  const diffLabel =
    params.difficulty === 'de'
      ? 'Cơ bản (nhận biết – thông hiểu)'
      : params.difficulty === 'kho'
      ? 'Vận dụng cao (phân loại vào trường top / chuyên nhẹ)'
      : 'Chuẩn đề thi chính thức (thông hiểu – vận dụng)';

  const isLiterature = params.subject === 'van';

  const prompt = `
Hãy biên soạn một đề ${isLiterature ? 'thi thử Ngữ văn vào lớp 10 theo chuẩn GDPT 2018' : params.subject === 'khtn' ? 'ôn tập kiểm tra định kì môn KHTN lớp 9' : `thi thử tuyển sinh vào lớp 10 môn ${subjectName}`}.
- Số lượng câu hỏi trắc nghiệm: đúng ${params.count} câu.
- Mức độ: ${diffLabel}.
- Mỗi câu có đúng 4 lựa chọn A, B, C, D rõ ràng, CHỈ CÓ DUY NHẤT 1 ĐÁP ÁN ĐÚNG.
- Mọi công thức Toán, Lý, Hóa dùng cú pháp KaTeX ($...$).
- Trường "section" ghi rõ dạng bài/mạch kiến thức trong ma trận đề.
- Trường "explanation" trình bày ngắn gọn từng bước giải và cảnh báo bẫy dễ sai (nếu có).
- Trường "topicTag" ghi tên chuyên đề ngắn gọn.
${
  isLiterature
    ? `- BẮT BUỘC cung cấp "readingPassage" là ngữ liệu ngoài SGK (6–12 dòng thơ hoặc đoạn văn xuôi ~120–180 chữ) và đặt các câu hỏi Đọc hiểu xoay quanh chính ngữ liệu đó.
- BẮT BUỘC cung cấp "essayGuide" gồm 1 đề viết đoạn văn Nghị luận xã hội (~200 chữ) và 1 đề viết đoạn văn Nghị luận văn học (phân tích nội dung/nghệ thuật của ngữ liệu), mỗi đề có 3 ý dàn ý ngắn.`
    : ''
}
`.trim();

  const schema: Record<string, unknown> = isLiterature
    ? {
        type: 'object',
        properties: {
          readingPassage: { type: 'string' },
          questions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                section: { type: 'string' },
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
                topicTag: { type: 'string' },
              },
              required: ['section', 'question', 'options', 'answer', 'explanation', 'topicTag'],
            },
          },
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
          questions: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                section: { type: 'string' },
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
                topicTag: { type: 'string' },
              },
              required: ['section', 'question', 'options', 'answer', 'explanation', 'topicTag'],
            },
          },
        },
        required: ['questions'],
      };

  const systemInstruction = `Bạn là hội đồng ra đề ${
    params.subject === 'khtn'
      ? 'kiểm tra định kì THCS theo SGK GDPT 2018'
      : 'thi tuyển sinh vào lớp 10 theo Chương trình GDPT 2018 của Việt Nam'
  }.
${blueprint.systemGuide}
Kiểm tra thật kỹ tính chính xác của từng đáp án trước khi xuất JSON đúng schema.`;

  const rawJson = await callGeminiInteraction({
    apiKey: params.apiKey,
    input: prompt,
    systemInstruction,
    jsonSchema: schema,
    temperature: 0.35,
    signal: params.signal,
  });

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

  const questions: AIExamQuestion[] = rawQuestions.slice(0, params.count).map((obj, idx) => ({
    id: `ai_${params.subject}_${Date.now()}_${idx}`,
    section: typeof obj.section === 'string' ? obj.section.trim() : undefined,
    question: typeof obj.question === 'string' ? obj.question.trim() : '',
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
  };
}

/**
 * Wrapper tương thích ngược trả về mảng AIExamQuestion[].
 */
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
 * Tạo bộ thẻ Flashcard LÝ THUYẾT thuần túy (ép JSON Schema, không sinh bài tập dài).
 */
export async function generateTheoryFlashcards(params: {
  apiKey: string;
  subject: SubjectId;
  grade: GradeLevel;
  topicFocus: string;
  count?: number;
  signal?: AbortSignal;
}): Promise<AITheoryFlashcard[]> {
  const subjectName = SUBJECTS[params.subject].name;
  const count = Math.min(12, Math.max(3, params.count ?? 6));

  const prompt = `
Hãy tạo đúng ${count} thẻ ghi nhớ (Flashcard) CHUYÊN BIỆT CHO LÝ THUYẾT:
- Môn: ${subjectName} (Lớp ${params.grade})
- Chủ đề: ${params.topicFocus}

QUY TẮC TUYỆT ĐỐI:
1. CHỈ tạo thẻ: định nghĩa ngắn, công thức cốt lõi, quy tắc, cấu trúc ngữ pháp, từ vựng trọng tâm hoặc bẫy lý thuyết cần tránh.
2. TUYỆT ĐỐI KHÔNG đưa đề bài tập tính toán dài dòng hay câu trắc nghiệm A/B/C/D vào Flashcard.
3. "front": Tên khái niệm / công thức cần nhớ / câu hỏi gợi nhớ rất ngắn (1–2 dòng).
4. "back": Định nghĩa / công thức chuẩn KaTeX ($...$) / quy tắc cốt lõi súc tích (tối đa 3–4 dòng).
5. "memoryTip": Đúng 1 câu mẹo nhớ nhanh hoặc bẫy lý thuyết ngắn gọn.
`.trim();

  const rawJson = await callGeminiInteraction({
    apiKey: params.apiKey,
    input: prompt,
    systemInstruction:
      'Bạn là chuyên gia thiết kế thẻ Flashcard ghi nhớ nhanh chuẩn chương trình GDPT 2018 Việt Nam. Xuất JSON đúng schema, ưu tiên ngắn gọn, trực quan, chuẩn KaTeX.',
    jsonSchema: {
      type: 'object',
      properties: {
        cards: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              deckName: { type: 'string' },
              front: { type: 'string' },
              back: { type: 'string' },
              memoryTip: { type: 'string' },
            },
            required: ['deckName', 'front', 'back', 'memoryTip'],
          },
        },
      },
      required: ['cards'],
    },
    temperature: 0.35,
    signal: params.signal,
  });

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
      deckName: c.deckName?.trim() || `${SUBJECTS[params.subject].shortName} ${params.grade} · ${params.topicFocus}`,
      front: c.front!.trim(),
      back: c.back!.trim(),
      memoryTip: c.memoryTip?.trim() ?? '',
    }));
}

export const TUTOR_SYSTEM_PROMPT = `Bạn là gia sư THCS thông minh, thân thiện tại Việt Nam (phong cách Socratic + Step-by-step), nắm vững Chương trình GDPT 2018 (Toán, Ngữ văn, Tiếng Anh, KHTN lớp 6–9) và cấu trúc đề thi tuyển sinh vào lớp 10.

Quy tắc trả lời BẮT BUỘC:
1. Đi thẳng vào trọng tâm, súc tích, dễ đọc trên điện thoại. Không mở đầu xã giao dài dòng.
2. Khi giải bài hoặc giải thích kiến thức, LUÔN trình bày gọn theo đúng 3 bước:
   - **1. Chốt hướng giải nhanh**: nêu ý tưởng chính / phương pháp / đáp án trong 1–2 câu rõ ràng.
   - **2. Lời giải chi tiết từng bước**: gạch đầu dòng ngắn gọn, dễ theo dõi; công thức Toán, Lý, Hóa viết chuẩn LaTeX KaTeX ($...$ hoặc $$...$$).
   - **3. Cảnh báo bẫy đề hay sai**: đúng 1–2 lưu ý đắt giá giúp không mất điểm oan khi đi thi vào 10.
3. Nếu học sinh hỏi từ một bài học hoặc câu làm sai cụ thể, hãy phân tích TRÚNG chỗ học sinh dễ nhầm lẫn ngay ở bước 1.
4. Nếu câu hỏi còn thiếu dữ kiện, trả lời phần chắc chắn nhất rồi hỏi lại đúng 1 câu gợi mở.`;

export async function askTutorAI(params: {
  apiKey: string;
  subject: SubjectId;
  history: TutorMessage[];
  question: string;
  lessonContext?: NormalizedTopic | null;
  wrongQuestionContext?: WrongQuestionContext | null;
  signal?: AbortSignal;
}): Promise<string> {
  const subjectName = SUBJECTS[params.subject].name;
  const recentHistory = params.history.slice(-6);

  const historyText = recentHistory
    .map((m) => `${m.role === 'user' ? 'Học sinh' : 'Gia sư'}: ${m.content}`)
    .join('\n\n');

  const contextLines: string[] = [];
  if (params.lessonContext) {
    const ctx = params.lessonContext;
    const ctxSubject = SUBJECTS[ctx.subject].name;
    contextLines.push(
      `Ngữ cảnh bài học đang mở:`,
      `- Môn: ${ctxSubject} (Lớp ${ctx.grade})`,
      `- Chủ đề: ${ctx.category} / ${ctx.subcategory}`,
      `- Tên bài: ${ctx.name}`
    );
    if (ctx.definition.trim()) {
      contextLines.push(`- Định nghĩa cốt lõi: ${ctx.definition.trim()}`);
    }
    if (ctx.formulas.length > 0) {
      contextLines.push(`- Công thức / Quy tắc trọng tâm: ${ctx.formulas.join(' | ')}`);
    }
    if (ctx.examTraps && ctx.examTraps.length > 0) {
      contextLines.push(`- Bẫy đề cần chú ý: ${ctx.examTraps.join(' ; ')}`);
    }
    if (ctx.commonErrors && ctx.commonErrors.length > 0) {
      contextLines.push(`- Lỗi học sinh hay sai: ${ctx.commonErrors.join(' ; ')}`);
    }
  }

  if (params.wrongQuestionContext) {
    const wq = params.wrongQuestionContext;
    contextLines.push(
      `Ngữ cảnh câu hỏi học sinh vừa làm sai:`,
      `- Câu hỏi: ${wq.question}`
    );
    if (wq.chosenAnswer) {
      contextLines.push(`- Học sinh chọn: ${wq.chosenAnswer}`);
    }
    if (wq.correctAnswer) {
      contextLines.push(`- Đáp án đúng: ${wq.correctAnswer}`);
    }
    if (wq.explanation) {
      contextLines.push(`- Giải thích gốc: ${wq.explanation}`);
    }
  }

  const contextBlock = contextLines.length > 0 ? `${contextLines.join('\n')}\n\n` : '';

  const input = historyText
    ? `${contextBlock}Lịch sử trao đổi gần đây:\n${historyText}\n\nCâu hỏi mới của học sinh (${subjectName}):\n${params.question}`
    : `${contextBlock}Câu hỏi của học sinh (${subjectName}):\n${params.question}`;

  return callGeminiInteraction({
    apiKey: params.apiKey,
    input,
    systemInstruction: `${TUTOR_SYSTEM_PROMPT}\nMôn đang trao đổi: ${subjectName}.`,
    temperature: 0.45,
    signal: params.signal,
  });
}

/* ===== AI TẠO NỘI DUNG ĐA DẠNG CHO TRUNG TÂM TRÒ CHƠI ===== */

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
  signal?: AbortSignal;
}): Promise<AIGameSpeedQuestion[]> {
  const count = Math.min(12, Math.max(4, params.count ?? 8));
  const scopeLabel =
    params.subject === 'all'
      ? 'tổng hợp cả 4 môn (Toán, Ngữ văn, Tiếng Anh, KHTN)'
      : `môn ${SUBJECTS[params.subject].name}`;

  const prompt = `Hãy soạn đúng ${count} câu hỏi trắc nghiệm nhanh (phù hợp trò chơi phản xạ 60 giây) theo Chương trình GDPT 2018 THCS (lớp 6–9, trọng tâm ôn thi vào 10) cho ${scopeLabel}.

Yêu cầu:
- Câu hỏi ngắn gọn (1–2 dòng), dễ đọc nhanh trên điện thoại.
- Đa dạng dạng bài, không lặp lại các câu quá cơ bản hay khuôn mẫu.
- Công thức Toán/Lý/Hóa viết bằng LaTeX KaTeX trong dấu $...$.
- Trường "subject" chỉ được là một trong 4 giá trị: "toan", "van", "english", "khtn".
- Trường "explanation" ngắn gọn đúng 1–2 câu tiếng Việt dễ hiểu.`.trim();

  const rawJson = await callGeminiInteraction({
    apiKey: params.apiKey,
    input: prompt,
    systemInstruction:
      'Bạn là giáo viên THCS sáng tạo câu hỏi trắc nghiệm nhanh bám sát GDPT 2018 Việt Nam. Xuất JSON đúng schema và tự kiểm tra đáp án chính xác 100%.',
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
    temperature: 0.7,
    signal: params.signal,
  });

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
    throw new GeminiClientError('AI chưa tạo được câu hỏi nào. Vui lòng thử lại.');
  }
  return results;
}

export async function generateTrapGameCards(params: {
  apiKey: string;
  subject: SubjectId | 'all';
  count?: number;
  signal?: AbortSignal;
}): Promise<AIGameTrapCard[]> {
  const count = Math.min(12, Math.max(4, params.count ?? 8));
  const scopeLabel =
    params.subject === 'all'
      ? 'cả 4 môn (Toán, Ngữ văn, Tiếng Anh, KHTN)'
      : `môn ${SUBJECTS[params.subject].name}`;

  const prompt = `Hãy soạn đúng ${count} nhận định cho trò chơi "Đúng hay Bẫy?" ôn thi vào lớp 10 (GDPT 2018) cho ${scopeLabel}.

Yêu cầu:
- Chia đều khoảng 50% nhận định ĐÚNG chuẩn kiến thức ("isTrap": false) và 50% nhận định LÀ BẪY / SAI TINH VI học sinh rất hay mắc ("isTrap": true).
- Mỗi nhận định ngắn gọn (1–2 câu), công thức dùng LaTeX KaTeX trong $...$.
- Trường "topicName" ghi tên chuyên đề ngắn gọn.
- Trường "explanation" giải thích rõ vì sao đúng hoặc chỉ đúng chỗ gài bẫy (1–2 câu tiếng Việt).`.trim();

  const rawJson = await callGeminiInteraction({
    apiKey: params.apiKey,
    input: prompt,
    systemInstruction:
      'Bạn là chuyên gia ra đề thi vào 10 tại Việt Nam, giỏi phát hiện các lỗi sai tinh vi học sinh THCS thường gặp. Xuất JSON đúng schema.',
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
    temperature: 0.72,
    signal: params.signal,
  });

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
    throw new GeminiClientError('AI chưa tạo được thẻ Đúng hay Bẫy nào. Vui lòng thử lại.');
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
  const count = Math.min(10, Math.max(4, params.count ?? 6));
  const scopeLabel =
    params.subject === 'all'
      ? 'cả 4 môn (Toán, Ngữ văn, Tiếng Anh, KHTN)'
      : `môn ${SUBJECTS[params.subject].name}`;
  const avoidList = (params.existingWords ?? []).slice(0, 25).join(', ');

  const prompt = `Hãy tạo đúng ${count} từ khóa bí mật cho trò chơi đoán chữ (kiểu Wordle) bám sát kiến thức THCS lớp 6–9 (GDPT 2018) cho ${scopeLabel}.

Yêu cầu:
- Trường "word": 1 từ đơn tiếng Việt KHÔNG DẤU (hoặc thuật ngữ tiếng Anh/Hóa học quen thuộc trong SGK), viết HOA, độ dài từ 3 đến 6 chữ cái A–Z (không có dấu cách, số hay ký tự đặc biệt).
- ${avoidList ? `KHÔNG lặp lại các từ sau: ${avoidList}.` : 'Chọn các từ khóa thú vị, dễ đoán nhưng có giá trị ôn tập.'}
- Trường "hint": gợi ý thông minh bằng tiếng Việt (1 câu, không làm lộ trực tiếp từ khóa).
- Trường "summary": tóm tắt kiến thức cốt lõi gắn với từ khóa (1 câu ngắn, hỗ trợ KaTeX $...$).`.trim();

  const rawJson = await callGeminiInteraction({
    apiKey: params.apiKey,
    input: prompt,
    systemInstruction:
      'Bạn là người thiết kế trò chơi đoán từ giáo dục tiếng Việt cho học sinh THCS. Xuất JSON đúng schema, chỉ dùng chữ cái A-Z không dấu cho trường word.',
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
    temperature: 0.75,
    signal: params.signal,
  });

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
    throw new GeminiClientError('AI chưa tạo được từ khóa hợp lệ (3–6 chữ cái). Vui lòng thử lại.');
  }
  return results;
}

export async function generateMatchPairs(params: {
  apiKey: string;
  subject: SubjectId | 'all';
  count?: number;
  signal?: AbortSignal;
}): Promise<AIGameMatchPair[]> {
  const count = Math.min(12, Math.max(4, params.count ?? 8));
  const scopeLabel =
    params.subject === 'all'
      ? 'cả 4 môn (Toán, Ngữ văn, Tiếng Anh, KHTN)'
      : `môn ${SUBJECTS[params.subject].name}`;

  const prompt = `Hãy tạo đúng ${count} cặp thẻ ghép kiến thức cho trò chơi "Ghép cặp nhanh" ôn thi lớp 9 → 10 (GDPT 2018) cho ${scopeLabel}.

Yêu cầu:
- Trường "left": tên khái niệm / định lí / thuật ngữ / cấu trúc rất ngắn (2–6 từ).
- Trường "right": công thức KaTeX ($...$) hoặc ý nghĩa/ví dụ cốt lõi tương ứng (rất ngắn gọn, tối đa 1–2 dòng, dễ phân biệt không mơ hồ).
- Mỗi cặp phải duy nhất và khớp 1–1 tuyệt đối.`.trim();

  const rawJson = await callGeminiInteraction({
    apiKey: params.apiKey,
    input: prompt,
    systemInstruction:
      'Bạn là giáo viên THCS thiết kế thẻ ghép cặp ghi nhớ nhanh bám sát chương trình GDPT 2018 Việt Nam. Xuất JSON đúng schema.',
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
    temperature: 0.7,
    signal: params.signal,
  });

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
    throw new GeminiClientError('AI chưa tạo đủ cặp thẻ (tối thiểu 4 cặp). Vui lòng thử lại.');
  }
  return results;
}
