import { PlaceholderCheckResult, VerifiedTopic } from '../types/knowledge';

const PLACEHOLDER_PATTERNS: Array<{ pattern: RegExp; reason: string }> = [
  {
    pattern: /quy tắc cốt lõi của/i,
    reason: 'Chứa câu mẫu "Quy tắc cốt lõi của..."',
  },
  {
    pattern: /bài tập minh họa áp dụng kiến thức/i,
    reason: 'Chứa ví dụ mẫu "Bài tập minh họa áp dụng kiến thức..."',
  },
  {
    pattern: /định nghĩa (ngắn gọn|chuẩn|cơ bản) của/i,
    reason: 'Định nghĩa đang ở dạng giữ chỗ',
  },
  {
    pattern: /đang cập nhật|đang biên soạn|chưa có dữ liệu|sẽ bổ sung sau/i,
    reason: 'Nội dung ghi chú đang cập nhật',
  },
  {
    pattern: /lorem ipsum|\btodo\b|\btbd\b|placeholder/i,
    reason: 'Chứa từ khóa giữ chỗ kỹ thuật',
  },
  {
    pattern: /lời giải chi tiết (cho|của) bài (toán|tập|mẫu)/i,
    reason: 'Lời giải chưa có bước tính cụ thể',
  },
  {
    pattern: /phân tích (và áp dụng )?từng bước theo công thức trên/i,
    reason: 'Hướng dẫn giải còn chung chung',
  },
  {
    pattern: /lựa chọn\s*[1-4abcd]\s*$|đáp án\s*[1-4abcd]\s*$/i,
    reason: 'Phương án trắc nghiệm đang là chữ mẫu',
  },
  {
    pattern: /câu hỏi (tự )?kiểm tra (mẫu|nhanh) về/i,
    reason: 'Câu tự kiểm tra chưa biên soạn thật',
  },
  {
    pattern: /ghi nhớ nhanh các ý chính của bài/i,
    reason: 'Mẹo nhớ chưa cụ thể',
  },
  {
    pattern: /nhầm lẫn (các )?bước (khi làm bài|tính toán) về/i,
    reason: 'Lỗi sai thường gặp còn mẫu',
  },
  {
    pattern: /nội dung (bài học )?(sẽ được|chưa được) (nạp|cập nhật|biên soạn)/i,
    reason: 'Bài học đang chờ nạp nội dung chi tiết',
  },
];

const CRITICAL_FIELDS = new Set<string>(['definition', 'example.prompt', 'example.solution']);

export function isPlaceholderText(text: string | undefined | null): {
  matched: boolean;
  reason?: string;
} {
  if (typeof text !== 'string') {
    return { matched: false };
  }
  const normalized = text.trim();
  if (!normalized) {
    return { matched: false };
  }
  for (const item of PLACEHOLDER_PATTERNS) {
    if (item.pattern.test(normalized)) {
      return { matched: true, reason: item.reason };
    }
  }
  return { matched: false };
}

export function isCleanField(
  value: string | undefined | null,
  minLength = 1
): value is string {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed.length < minLength) return false;
  return !isPlaceholderText(trimmed).matched;
}

export function filterCleanList(items: string[] | undefined): string[] {
  if (!Array.isArray(items)) return [];
  return items
    .map((s) => (typeof s === 'string' ? s.trim() : ''))
    .filter((s) => s.length > 0 && !isPlaceholderText(s).matched);
}

export function detectPlaceholderContent(topic: VerifiedTopic): PlaceholderCheckResult {
  const fields: string[] = [];
  const reasonsSet = new Set<string>();

  const checkString = (fieldName: string, value: string | undefined) => {
    const res = isPlaceholderText(value);
    if (res.matched) {
      fields.push(fieldName);
      if (res.reason) {
        reasonsSet.add(res.reason);
      }
    }
  };

  checkString('definition', topic.definition);
  checkString('formulaExplain', topic.formulaExplain);
  checkString('conditions', topic.conditions);
  checkString('memoryTip', topic.memoryTip);
  checkString('example.prompt', topic.example?.prompt);
  checkString('example.solution', topic.example?.solution);
  checkString('selfCheck.question', topic.selfCheck?.question);
  checkString('selfCheck.explanation', topic.selfCheck?.explanation);

  if (topic.selfCheck?.options) {
    const keys: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
    for (const k of keys) {
      checkString(`selfCheck.options.${k}`, topic.selfCheck.options[k]);
    }
  }

  for (const arrField of ['objectives', 'formulas', 'method', 'commonErrors', 'examTraps'] as const) {
    const arr = topic[arrField];
    if (Array.isArray(arr)) {
      arr.forEach((item, idx) => {
        checkString(`${arrField}[${idx}]`, item);
      });
    }
  }

  const defMissing = !topic.definition || topic.definition.trim().length < 18;
  const exampleMissing =
    !topic.example?.prompt?.trim() ||
    topic.example.prompt.trim().length < 15 ||
    !topic.example?.solution?.trim() ||
    topic.example.solution.trim().length < 15;

  const isMissingContent = defMissing && exampleMissing;

  if (defMissing) {
    fields.push('definition');
    reasonsSet.add('Bài học chưa có phần lý thuyết trọng tâm');
  }
  if (exampleMissing) {
    fields.push('example.prompt');
    reasonsSet.add('Bài học chưa có ví dụ minh họa và lời giải');
  }

  const uniqueFields = Array.from(new Set(fields));
  const isCriticalPlaceholder =
    isMissingContent ||
    uniqueFields.some((f) => CRITICAL_FIELDS.has(f)) ||
    uniqueFields.length >= 2;

  return {
    isMissingContent,
    isPlaceholder: uniqueFields.length > 0,
    isCriticalPlaceholder,
    fields: uniqueFields,
    reasons: Array.from(reasonsSet),
  };
}

export function hasUsableSelfCheck(topic: VerifiedTopic): boolean {
  if (!isCleanField(topic.selfCheck?.question, 8)) return false;
  const opts = topic.selfCheck.options;
  if (!opts) return false;
  return (
    isCleanField(opts.A) &&
    isCleanField(opts.B) &&
    isCleanField(opts.C) &&
    isCleanField(opts.D)
  );
}
