import {
  GradeLevel,
  KnowledgeBaseStats,
  NormalizedTopic,
  OptionKey,
  RawVerifiedTopic,
  SubjectId,
  TopicCatalogEntry,
  TopicSource,
  VerifiedTopic,
} from '../types/knowledge';
import { detectPlaceholderContent } from './placeholder';

export const VALID_SUBJECTS: SubjectId[] = ['toan', 'van', 'english', 'khtn'];
export const VALID_GRADES: GradeLevel[] = [6, 7, 8, 9];
const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function inferSubjectFromId(id: string): SubjectId {
  const lower = id.toLowerCase();
  if (lower.startsWith('toan') || lower.startsWith('math') || lower.includes('_toan_')) {
    return 'toan';
  }
  if (
    lower.startsWith('van') ||
    lower.startsWith('ngu_van') ||
    lower.startsWith('nguvan') ||
    lower.includes('_van_')
  ) {
    return 'van';
  }
  if (
    lower.startsWith('english') ||
    lower.startsWith('anh') ||
    lower.startsWith('tieng_anh') ||
    lower.includes('_english_')
  ) {
    return 'english';
  }
  if (
    lower.startsWith('khtn') ||
    lower.startsWith('vat_ly') ||
    lower.startsWith('vatly') ||
    lower.startsWith('hoa_hoc') ||
    lower.startsWith('hoahoc') ||
    lower.startsWith('sinh_hoc') ||
    lower.startsWith('sinhhoc') ||
    lower.includes('_khtn_')
  ) {
    return 'khtn';
  }
  return 'toan';
}

export function normalizeSubject(raw: string | undefined, id: string): SubjectId {
  if (typeof raw === 'string') {
    const cleaned = raw.trim().toLowerCase();
    if (VALID_SUBJECTS.includes(cleaned as SubjectId)) {
      return cleaned as SubjectId;
    }
    if (cleaned.includes('toán') || cleaned.includes('toan') || cleaned.includes('math')) {
      return 'toan';
    }
    if (cleaned.includes('văn') || cleaned.includes('van')) {
      return 'van';
    }
    if (cleaned.includes('anh') || cleaned.includes('english')) {
      return 'english';
    }
    if (
      cleaned.includes('khtn') ||
      cleaned.includes('khoa học') ||
      cleaned.includes('vật lý') ||
      cleaned.includes('vật lí') ||
      cleaned.includes('hóa học') ||
      cleaned.includes('sinh học')
    ) {
      return 'khtn';
    }
  }
  return inferSubjectFromId(id);
}

export function inferGradeFromId(id: string): GradeLevel {
  const match = id.match(/(?:^|[_-])([6-9])(?:[_-]|$)/);
  if (match) {
    return Number(match[1]) as GradeLevel;
  }
  return 9;
}

export function normalizeGrade(raw: number | string | undefined, id: string): GradeLevel {
  const num = typeof raw === 'number' ? raw : typeof raw === 'string' ? Number(raw.trim()) : NaN;
  if (num === 6 || num === 7 || num === 8 || num === 9) {
    return num;
  }
  return inferGradeFromId(id);
}

export function inferSubcategoryFromId(id: string, subject: SubjectId): string {
  const lower = id.toLowerCase();
  if (subject === 'khtn') {
    if (lower.includes('vat_ly') || lower.includes('vatly') || lower.includes('ly_')) return 'Vật lí';
    if (lower.includes('hoa_hoc') || lower.includes('hoahoc') || lower.includes('hoa_')) return 'Hóa học';
    if (lower.includes('sinh_hoc') || lower.includes('sinhhoc') || lower.includes('sinh_')) return 'Sinh học';
    return 'Vật lí';
  }
  if (subject === 'toan') {
    if (lower.includes('hinh') || lower.includes('tam_giac') || lower.includes('duong_tron')) {
      return 'Hình học';
    }
    if (lower.includes('xac_suat') || lower.includes('thong_ke')) return 'Thống kê & Xác suất';
    return 'Đại số';
  }
  if (subject === 'van') {
    if (lower.includes('nghi_luan') || lower.includes('lam_van') || lower.includes('viet')) {
      return 'Kỹ năng viết';
    }
    if (lower.includes('tieng_viet') || lower.includes('tu_tu')) return 'Thực hành tiếng Việt';
    return 'Đọc hiểu';
  }
  if (lower.includes('phonetic') || lower.includes('stress') || lower.includes('ngu_am')) {
    return 'Ngữ âm & Trọng âm';
  }
  if (lower.includes('reading') || lower.includes('doc_hieu')) return 'Đọc hiểu';
  if (lower.includes('vocab') || lower.includes('tu_vung') || lower.includes('unit')) {
    return 'Từ vựng & Giao tiếp';
  }
  return 'Ngữ pháp cốt lõi';
}

function normalizeStringArray(value: string[] | string | undefined): string[] {
  if (Array.isArray(value)) {
    return value
      .map((item) => (typeof item === 'string' ? item.trim() : ''))
      .filter((item) => item.length > 0);
  }
  if (typeof value === 'string' && value.trim().length > 0) {
    return [value.trim()];
  }
  return [];
}

function normalizeAnswer(raw: string | undefined): OptionKey {
  if (typeof raw === 'string') {
    const upper = raw.trim().toUpperCase();
    if (OPTION_KEYS.includes(upper as OptionKey)) {
      return upper as OptionKey;
    }
  }
  return 'A';
}

function formatNameFromId(id: string): string {
  return id
    .replace(/^(toan|van|english|khtn)_[6-9]_(vat_ly_|vat_li_|hoa_hoc_|sinh_hoc_)?/i, '')
    .replace(/[_-]+/g, ' ')
    .trim()
    .replace(/^\w/, (c) => c.toUpperCase());
}

export function stripVietnameseTones(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D');
}

export interface TopicDisplayGroup {
  key: string;
  label: string;
  order: number;
}

/**
 * Chuẩn hóa phân mục hiển thị cho từng môn theo đúng cấu trúc thẻ nhóm đóng/mở.
 */
export function getDisplayGroup(topic: Pick<NormalizedTopic, 'id' | 'subject' | 'grade' | 'category' | 'subcategory' | 'name'>): TopicDisplayGroup {
  const combined = stripVietnameseTones(
    `${topic.category} ${topic.subcategory} ${topic.name} ${topic.id}`
  ).toLowerCase();

  if (topic.subject === 'khtn') {
    if (
      combined.includes('hoa hoc') ||
      combined.includes('hoa_hoc') ||
      combined.includes('chat va su bien doi') ||
      combined.includes('nguyen tu') ||
      combined.includes('axit') ||
      combined.includes('acid') ||
      combined.includes('base') ||
      combined.includes('kim loai') ||
      combined.includes('hidrocacbon') ||
      combined.includes('hydrocarbon') ||
      combined.includes('mol') ||
      combined.includes('dung dich') ||
      combined.includes('phan ung') ||
      combined.includes('oxi') ||
      combined.includes('oxide') ||
      combined.includes('muoi') ||
      combined.includes('este') ||
      combined.includes('ester') ||
      combined.includes('polyme') ||
      combined.includes('hoa tri') ||
      combined.includes('ester') ||
      combined.includes('lipid') ||
      combined.includes('carbohydrate') ||
      combined.includes('ethylic') ||
      combined.includes('acetic')
    ) {
      return { key: 'hoa-hoc', label: 'Hóa học', order: 2 };
    }
    if (
      combined.includes('sinh hoc') ||
      combined.includes('sinh_hoc') ||
      combined.includes('vat song') ||
      combined.includes('te bao') ||
      combined.includes('di truyen') ||
      combined.includes('adn') ||
      combined.includes('dna') ||
      combined.includes('rna') ||
      combined.includes('nhiem sac the') ||
      combined.includes('men den') ||
      combined.includes('mendel') ||
      combined.includes('sinh thai') ||
      combined.includes('co the') ||
      combined.includes('he tuan hoan') ||
      combined.includes('tieu hoa') ||
      combined.includes('ho hap') ||
      combined.includes('bai tiet') ||
      combined.includes('than kinh') ||
      combined.includes('tien hoa') ||
      combined.includes('quang hop') ||
      combined.includes('da dang sinh hoc')
    ) {
      return { key: 'sinh-hoc', label: 'Sinh học', order: 3 };
    }
    return { key: 'vat-li', label: 'Vật lí', order: 1 };
  }

  if (topic.subject === 'toan') {
    if (
      combined.includes('thong ke') ||
      combined.includes('xac suat') ||
      combined.includes('bieu do') ||
      combined.includes('tan so') ||
      combined.includes('du lieu') ||
      combined.includes('bien co')
    ) {
      return { key: 'thong-ke', label: 'Thống kê & Xác suất', order: 4 };
    }
    if (
      combined.includes('hinh hoc') ||
      combined.includes('hinh ') ||
      combined.includes('tam giac') ||
      combined.includes('tu giac') ||
      combined.includes('duong tron') ||
      combined.includes('goc') ||
      combined.includes('da giac') ||
      combined.includes('hinh chop') ||
      combined.includes('hinh tru') ||
      combined.includes('hinh non') ||
      combined.includes('hinh cau') ||
      combined.includes('hinh lang tru') ||
      combined.includes('luong giac') ||
      combined.includes('he thuc luong') ||
      combined.includes('dinh li thales') ||
      combined.includes('pythagore') ||
      combined.includes('duong thang song song') ||
      combined.includes('doan thang') ||
      combined.includes('tiep tuyen') ||
      combined.includes('noi tiep') ||
      combined.includes('dong dang')
    ) {
      return { key: 'hinh-hoc', label: 'Hình học', order: 2 };
    }
    const catLower = stripVietnameseTones(topic.category).toLowerCase();
    if (
      catLower.includes('so hoc') ||
      (topic.grade === 6 &&
        (combined.includes('so tu nhien') ||
          combined.includes('so nguyen') ||
          combined.includes('uoc') ||
          combined.includes('boi') ||
          combined.includes('phan so') ||
          combined.includes('thap phan') ||
          combined.includes('chia het') ||
          combined.includes('so nguyen to'))) ||
      (topic.grade === 7 &&
        (combined.includes('so huu ti') || combined.includes('so thuc')))
    ) {
      return { key: 'so-hoc', label: 'Số học', order: 3 };
    }
    return { key: 'dai-so', label: 'Đại số', order: 1 };
  }

  if (topic.subject === 'van') {
    const catSub = stripVietnameseTones(`${topic.category} ${topic.subcategory}`).toLowerCase();
    if (
      catSub.includes('tieng viet') ||
      catSub.includes('ngu phap') ||
      catSub.includes('tu tu') ||
      catSub.includes('tu loai') ||
      catSub.includes('nghia cua tu') ||
      catSub.includes('cau ghep') ||
      catSub.includes('bien phap') ||
      catSub.includes('thanh phan') ||
      catSub.includes('lien ket cau')
    ) {
      return { key: 'tieng-viet', label: 'Thực hành tiếng Việt', order: 2 };
    }
    if (
      catSub.includes('viet') ||
      catSub.includes('lam van') ||
      catSub.includes('nghi luan') ||
      catSub.includes('thuyet minh') ||
      catSub.includes('bieu cam') ||
      catSub.includes('tu su') ||
      catSub.includes('van ban hanh chinh')
    ) {
      return { key: 'ky-nang-viet', label: 'Kỹ năng viết', order: 3 };
    }
    return { key: 'doc-hieu', label: 'Đọc hiểu', order: 1 };
  }

  // Tiếng Anh
  const enText = stripVietnameseTones(`${topic.category} ${topic.subcategory} ${topic.name}`).toLowerCase();
  if (
    enText.includes('phonetic') ||
    enText.includes('stress') ||
    enText.includes('pronunciat') ||
    enText.includes('ngu am') ||
    enText.includes('trong am') ||
    enText.includes('phat am')
  ) {
    return { key: 'ngu-am', label: 'Ngữ âm & Trọng âm', order: 1 };
  }
  if (enText.includes('reading') || enText.includes('doc hieu') || enText.includes('cloze')) {
    return { key: 'doc-hieu', label: 'Đọc hiểu', order: 4 };
  }
  if (
    enText.includes('vocab') ||
    enText.includes('tu vung') ||
    enText.includes('giao tiep') ||
    enText.includes('communication') ||
    enText.includes('unit ') ||
    enText.includes('phrasal') ||
    enText.includes('collocation') ||
    enText.includes('idiom')
  ) {
    return { key: 'tu-vung', label: 'Từ vựng & Giao tiếp', order: 3 };
  }
  return { key: 'ngu-phap', label: 'Ngữ pháp cốt lõi', order: 2 };
}

export function buildTopicSearchText(topic: VerifiedTopic): string {
  const combined = [
    topic.id,
    topic.name,
    topic.category,
    topic.subcategory,
    topic.definition,
    topic.formulaExplain,
    topic.memoryTip,
    ...topic.formulas,
    ...topic.objectives,
  ]
    .join(' ')
    .toLowerCase();

  return `${combined} ${stripVietnameseTones(combined)}`;
}

export function normalizeRawTopic(
  key: string,
  raw: RawVerifiedTopic | TopicCatalogEntry,
  source: TopicSource
): NormalizedTopic {
  const id = (typeof raw.id === 'string' && raw.id.trim()) || key.trim();
  const subject = normalizeSubject(raw.subject, id);
  const grade = normalizeGrade(raw.grade, id);

  const normalized: VerifiedTopic = {
    id,
    subject,
    grade,
    category:
      (typeof raw.category === 'string' && raw.category.trim()) ||
      inferSubcategoryFromId(id, subject),
    subcategory:
      (typeof raw.subcategory === 'string' && raw.subcategory.trim()) ||
      inferSubcategoryFromId(id, subject),
    name: (typeof raw.name === 'string' && raw.name.trim()) || formatNameFromId(id),
    isExamFocus: typeof raw.isExamFocus === 'boolean' ? raw.isExamFocus : grade === 9,
    objectives: normalizeStringArray(raw.objectives as string[] | string | undefined),
    definition: typeof raw.definition === 'string' ? raw.definition.trim() : '',
    formulas: normalizeStringArray(raw.formulas as string[] | string | undefined),
    formulaExplain: typeof raw.formulaExplain === 'string' ? raw.formulaExplain.trim() : '',
    conditions: typeof raw.conditions === 'string' ? raw.conditions.trim() : '',
    example: {
      prompt: typeof raw.example?.prompt === 'string' ? raw.example.prompt.trim() : '',
      solution: typeof raw.example?.solution === 'string' ? raw.example.solution.trim() : '',
    },
    method: normalizeStringArray(raw.method as string[] | string | undefined),
    commonErrors: normalizeStringArray(raw.commonErrors as string[] | string | undefined),
    examTraps: normalizeStringArray(raw.examTraps as string[] | string | undefined),
    memoryTip: typeof raw.memoryTip === 'string' ? raw.memoryTip.trim() : '',
    selfCheck: {
      question: typeof raw.selfCheck?.question === 'string' ? raw.selfCheck.question.trim() : '',
      options: {
        A: typeof raw.selfCheck?.options?.A === 'string' ? raw.selfCheck.options.A.trim() : '',
        B: typeof raw.selfCheck?.options?.B === 'string' ? raw.selfCheck.options.B.trim() : '',
        C: typeof raw.selfCheck?.options?.C === 'string' ? raw.selfCheck.options.C.trim() : '',
        D: typeof raw.selfCheck?.options?.D === 'string' ? raw.selfCheck.options.D.trim() : '',
      },
      answer: normalizeAnswer(raw.selfCheck?.answer),
      explanation:
        typeof raw.selfCheck?.explanation === 'string' ? raw.selfCheck.explanation.trim() : '',
    },
    related: normalizeStringArray(raw.related as string[] | string | undefined),
  };

  const placeholder = detectPlaceholderContent(normalized);

  return {
    ...normalized,
    source,
    placeholder,
    searchText: buildTopicSearchText(normalized),
  };
}

export function createEmptySubjectGradeMatrix(): Record<SubjectId, Record<GradeLevel, number>> {
  return {
    toan: { 6: 0, 7: 0, 8: 0, 9: 0 },
    van: { 6: 0, 7: 0, 8: 0, 9: 0 },
    english: { 6: 0, 7: 0, 8: 0, 9: 0 },
    khtn: { 6: 0, 7: 0, 8: 0, 9: 0 },
  };
}

function isLikelyTopicObject(obj: Record<string, unknown>): boolean {
  if (typeof obj.name === 'string' && obj.name.trim().length > 0) return true;
  if (typeof obj.definition === 'string' && obj.definition.trim().length > 0) return true;
  if (typeof obj.id === 'string' && (typeof obj.subject === 'string' || obj.grade !== undefined)) {
    return true;
  }
  if (Array.isArray(obj.formulas) || typeof obj.example === 'object') return true;
  return false;
}

function collectRawTopicEntries(
  node: unknown,
  out: Array<{ key: string; raw: RawVerifiedTopic }>,
  visited: WeakSet<object>,
  hintSubject?: SubjectId,
  hintGrade?: GradeLevel,
  hintKey = '',
  depth = 0
): void {
  if (!node || typeof node !== 'object' || depth > 5) return;
  if (visited.has(node)) return;
  visited.add(node);

  if (Array.isArray(node)) {
    node.forEach((item, index) => {
      if (!item || typeof item !== 'object') return;
      const rec = item as Record<string, unknown>;
      if (isLikelyTopicObject(rec)) {
        const raw = { ...rec } as RawVerifiedTopic;
        if (!raw.subject && hintSubject) raw.subject = hintSubject;
        if (raw.grade === undefined && hintGrade) raw.grade = hintGrade;
        const key =
          (typeof raw.id === 'string' && raw.id.trim()) ||
          `${hintSubject || 'topic'}_${hintGrade || 9}_${hintKey || index}`;
        out.push({ key, raw });
      } else {
        collectRawTopicEntries(item, out, visited, hintSubject, hintGrade, `${hintKey}_${index}`, depth + 1);
      }
    });
    return;
  }

  const record = node as Record<string, unknown>;
  if (isLikelyTopicObject(record)) {
    const raw = { ...record } as RawVerifiedTopic;
    if (!raw.subject && hintSubject) raw.subject = hintSubject;
    if (raw.grade === undefined && hintGrade) raw.grade = hintGrade;
    const key = (typeof raw.id === 'string' && raw.id.trim()) || hintKey;
    if (key) {
      out.push({ key, raw });
    }
    return;
  }

  for (const [k, value] of Object.entries(record)) {
    if (!value || typeof value !== 'object') continue;
    const lowerKey = k.toLowerCase();
    let nextSubject = hintSubject;
    if (VALID_SUBJECTS.includes(lowerKey as SubjectId)) {
      nextSubject = lowerKey as SubjectId;
    } else if (lowerKey === 'anh' || lowerKey === 'tieng_anh' || lowerKey === 'tienganh') {
      nextSubject = 'english';
    } else if (lowerKey === 'nguvan' || lowerKey === 'ngu_van') {
      nextSubject = 'van';
    }

    let nextGrade = hintGrade;
    if (/^[6-9]$/.test(k)) {
      nextGrade = Number(k) as GradeLevel;
    }

    const childRec = value as Record<string, unknown>;
    if (!Array.isArray(value) && isLikelyTopicObject(childRec)) {
      const raw = { ...childRec } as RawVerifiedTopic;
      if (!raw.subject && nextSubject) raw.subject = nextSubject;
      if (raw.grade === undefined && nextGrade) raw.grade = nextGrade;
      const entryKey = (typeof raw.id === 'string' && raw.id.trim()) || k;
      out.push({ key: entryKey, raw });
    } else {
      collectRawTopicEntries(value, out, visited, nextSubject, nextGrade, k, depth + 1);
    }
  }
}

export function readExternalKnowledgeEntries(): Array<{ key: string; raw: RawVerifiedTopic }> {
  if (typeof window === 'undefined') return [];
  const entries: Array<{ key: string; raw: RawVerifiedTopic }> = [];
  const visited = new WeakSet<object>();

  const rawData = (window.App as { KnowledgeData?: unknown } | undefined)?.KnowledgeData;
  if (rawData && typeof rawData === 'object') {
    collectRawTopicEntries(rawData, entries, visited);
  }

  const store = window.App?.Knowledge;
  if (store && typeof store === 'object') {
    if (typeof (store as { getAll?: () => unknown }).getAll === 'function') {
      try {
        const list = (store as { getAll: () => unknown }).getAll();
        if (Array.isArray(list)) {
          collectRawTopicEntries(list, entries, visited);
        }
      } catch {
        // Bỏ qua nếu hàm getAll chưa sẵn sàng
      }
    }
    collectRawTopicEntries(store, entries, visited);
  }
  return entries;
}

export function readExternalVerifiedContent(): Record<string, RawVerifiedTopic | undefined> {
  if (typeof window === 'undefined') return {};
  const store = window.App?.VerifiedContent;
  if (!store || typeof store !== 'object') return {};
  return store;
}

function mergeRawWithExisting(
  id: string,
  incomingRaw: RawVerifiedTopic,
  existing: NormalizedTopic,
  nextSource: TopicSource
): NormalizedTopic {
  const incomingTopic = normalizeRawTopic(id, incomingRaw, nextSource);

  // Giữ bản sạch nếu bản mới đến bị chữ giữ chỗ nghiêm trọng
  if (
    !existing.placeholder.isCriticalPlaceholder &&
    incomingTopic.placeholder.isCriticalPlaceholder
  ) {
    return existing;
  }

  const keepExistingRichText =
    existing.definition.trim().length > incomingTopic.definition.trim().length + 25 &&
    incomingTopic.placeholder.isMissingContent;

  const mergedRaw: RawVerifiedTopic = {
    ...(keepExistingRichText ? existing : incomingRaw),
    id,
    name: incomingRaw.name?.trim() || existing.name,
    subject: incomingRaw.subject || existing.subject,
    grade: incomingRaw.grade ?? existing.grade,
    category: incomingRaw.category?.trim() || existing.category,
    subcategory: incomingRaw.subcategory?.trim() || existing.subcategory,
    isExamFocus:
      typeof incomingRaw.isExamFocus === 'boolean' ? incomingRaw.isExamFocus : existing.isExamFocus,
    objectives:
      normalizeStringArray(incomingRaw.objectives).length > 0
        ? incomingRaw.objectives
        : existing.objectives,
    formulas:
      normalizeStringArray(incomingRaw.formulas).length > 0
        ? incomingRaw.formulas
        : existing.formulas,
    formulaExplain: incomingRaw.formulaExplain?.trim() || existing.formulaExplain,
    conditions: incomingRaw.conditions?.trim() || existing.conditions,
    example: {
      prompt: incomingRaw.example?.prompt?.trim() || existing.example.prompt,
      solution: incomingRaw.example?.solution?.trim() || existing.example.solution,
    },
    method:
      normalizeStringArray(incomingRaw.method).length > 0
        ? incomingRaw.method
        : existing.method,
    commonErrors:
      normalizeStringArray(incomingRaw.commonErrors).length > 0
        ? incomingRaw.commonErrors
        : existing.commonErrors,
    examTraps:
      normalizeStringArray(incomingRaw.examTraps).length > 0
        ? incomingRaw.examTraps
        : existing.examTraps,
    memoryTip: incomingRaw.memoryTip?.trim() || existing.memoryTip,
    selfCheck:
      incomingRaw.selfCheck?.question?.trim()
        ? incomingRaw.selfCheck
        : existing.selfCheck,
    related:
      normalizeStringArray(incomingRaw.related).length > 0
        ? incomingRaw.related
        : existing.related,
  };

  return normalizeRawTopic(id, mergedRaw, nextSource);
}

export function mergeWithVerifiedContent(
  baseCatalog: Array<VerifiedTopic | TopicCatalogEntry>
): {
  topics: NormalizedTopic[];
  stats: KnowledgeBaseStats;
} {
  const mergedMap = new Map<string, NormalizedTopic>();
  const knowledgeIds = new Set<string>();

  // 1. Ưu tiên nạp toàn bộ 392 chuyên đề gốc từ window.App.KnowledgeData / window.App.Knowledge
  const knowledgeEntries = readExternalKnowledgeEntries();
  if (knowledgeEntries.length > 0) {
    for (const { key, raw } of knowledgeEntries) {
      const normalized = normalizeRawTopic(key, raw, 'knowledge');
      knowledgeIds.add(normalized.id);
      const existing = mergedMap.get(normalized.id);
      if (existing) {
        mergedMap.set(normalized.id, mergeRawWithExisting(normalized.id, raw, existing, 'knowledge'));
      } else {
        mergedMap.set(normalized.id, normalized);
      }
    }
  } else {
    // Dự phòng khi chưa chép 4 file knowledge-*.js vào public/data/
    for (const entry of baseCatalog) {
      const initialSource: TopicSource =
        typeof entry.definition === 'string' && entry.definition.trim().length >= 18
          ? 'sample'
          : 'catalog';
      mergedMap.set(entry.id, normalizeRawTopic(entry.id, entry, initialSource));
    }
  }

  // 3. Hợp nhất nội dung kiểm duyệt chi tiết từ 22 file window.App.VerifiedContent
  const externalStore = readExternalVerifiedContent();
  for (const [key, rawValue] of Object.entries(externalStore)) {
    if (!rawValue || typeof rawValue !== 'object') continue;
    const externalTopic = normalizeRawTopic(key, rawValue, 'external');
    const existing = mergedMap.get(externalTopic.id);

    if (existing) {
      mergedMap.set(
        externalTopic.id,
        mergeRawWithExisting(externalTopic.id, rawValue, existing, 'external')
      );
    } else {
      mergedMap.set(externalTopic.id, externalTopic);
    }
  }

  // 4. Sắp xếp: Môn → Lớp cao xuống thấp (9→6) → Phân mục → Trọng tâm thi 10 trước → Tên tiếng Việt
  const topics = Array.from(mergedMap.values()).sort((a, b) => {
    if (a.subject !== b.subject) {
      return VALID_SUBJECTS.indexOf(a.subject) - VALID_SUBJECTS.indexOf(b.subject);
    }
    if (a.grade !== b.grade) {
      return b.grade - a.grade;
    }
    const groupA = getDisplayGroup(a);
    const groupB = getDisplayGroup(b);
    if (groupA.order !== groupB.order) {
      return groupA.order - groupB.order;
    }
    if (a.isExamFocus !== b.isExamFocus) {
      return a.isExamFocus ? -1 : 1;
    }
    return a.name.localeCompare(b.name, 'vi');
  });

  const bySubject: Record<SubjectId, number> = {
    toan: 0,
    van: 0,
    english: 0,
    khtn: 0,
  };
  const byGrade: Record<GradeLevel, number> = {
    6: 0,
    7: 0,
    8: 0,
    9: 0,
  };
  const bySubjectGrade = createEmptySubjectGradeMatrix();

  let externalCount = 0;
  let sampleCount = 0;
  let catalogOnlyCount = 0;
  let examFocusCount = 0;
  let placeholderCount = 0;
  let missingContentCount = 0;

  for (const topic of topics) {
    bySubject[topic.subject] += 1;
    byGrade[topic.grade] += 1;
    bySubjectGrade[topic.subject][topic.grade] += 1;

    if (topic.source === 'external') externalCount += 1;
    else if (topic.source === 'sample') sampleCount += 1;
    else if (topic.source === 'catalog') catalogOnlyCount += 1;

    if (topic.isExamFocus) examFocusCount += 1;
    if (topic.placeholder.isPlaceholder) placeholderCount += 1;
    if (topic.placeholder.isMissingContent) missingContentCount += 1;
  }

  return {
    topics,
    stats: {
      total: topics.length,
      knowledgeSourceCount: knowledgeIds.size,
      externalCount,
      sampleCount,
      catalogOnlyCount,
      examFocusCount,
      placeholderCount,
      missingContentCount,
      bySubject,
      byGrade,
      bySubjectGrade,
    },
  };
}

export interface TopicFilterOptions {
  subject?: SubjectId | 'all';
  grade?: GradeLevel | 'all';
  examFocusOnly?: boolean;
  query?: string;
}

export function filterTopics(
  topics: NormalizedTopic[],
  options: TopicFilterOptions
): NormalizedTopic[] {
  const rawQuery = options.query?.trim().toLowerCase() || '';
  const unaccentedQuery = stripVietnameseTones(rawQuery);

  return topics.filter((topic) => {
    if (options.subject && options.subject !== 'all' && topic.subject !== options.subject) {
      return false;
    }
    if (options.grade && options.grade !== 'all' && topic.grade !== options.grade) {
      return false;
    }
    if (options.examFocusOnly && !topic.isExamFocus) {
      return false;
    }
    if (
      rawQuery &&
      !topic.searchText.includes(rawQuery) &&
      !topic.searchText.includes(unaccentedQuery)
    ) {
      return false;
    }
    return true;
  });
}

export function getTopicById(
  topics: NormalizedTopic[],
  id: string | undefined
): NormalizedTopic | undefined {
  if (!id) return undefined;
  return topics.find((t) => t.id === id);
}

export function getExamFocusTopics(
  topics: NormalizedTopic[],
  limit?: number
): NormalizedTopic[] {
  const list = topics.filter((t) => t.isExamFocus);
  return typeof limit === 'number' ? list.slice(0, limit) : list;
}
