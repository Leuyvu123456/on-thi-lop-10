import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  X,
} from 'lucide-react';
import { AIEnrichedTopicContent, NormalizedTopic } from '../types/knowledge';
import { SUBJECTS } from '../data';
import { filterCleanList, isCleanField } from '../utils/placeholder';
import { FormulaBlock, MathMarkdown } from './MathMarkdown';

interface FlashcardItem {
  id: string;
  label: string;
  front: string;
  back: string;
  isFormula?: boolean;
}

interface FlashcardModalProps {
  topic: NormalizedTopic;
  aiContent?: AIEnrichedTopicContent;
  isMastered: boolean;
  onToggleMastered: () => void;
  onClose: () => void;
}

export function FlashcardModal({
  topic,
  aiContent,
  isMastered,
  onToggleMastered,
  onClose,
}: FlashcardModalProps) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = useMemo<FlashcardItem[]>(() => {
    const cards: FlashcardItem[] = [];

    const definitionText = aiContent?.summary || (isCleanField(topic.definition, 12) ? topic.definition : '');
    if (definitionText) {
      cards.push({
        id: 'def',
        label: 'Khái niệm cốt lõi',
        front: `**${topic.name}** được hiểu như thế nào?`,
        back: definitionText,
      });
    }

    const formulas =
      aiContent?.formulas && aiContent.formulas.length > 0
        ? aiContent.formulas
        : filterCleanList(topic.formulas);

    formulas.slice(0, 4).forEach((f, idx) => {
      cards.push({
        id: `formula_${idx}`,
        label: `Công thức / Quy tắc ${idx + 1}`,
        front: `Hãy nhớ lại công thức hoặc quy tắc số ${idx + 1} của bài **${topic.name}**.`,
        back: f,
        isFormula: true,
      });
    });

    const memoryTip = aiContent?.memoryTip || (isCleanField(topic.memoryTip) ? topic.memoryTip : '');
    if (memoryTip) {
      cards.push({
        id: 'tip',
        label: 'Mẹo nhớ nhanh',
        front: `Mẹo ghi nhớ nhanh cho chuyên đề **${topic.name}** là gì?`,
        back: memoryTip,
      });
    }

    const traps =
      aiContent &&
      ((aiContent.examTraps && aiContent.examTraps.length > 0) ||
        (aiContent.commonErrors && aiContent.commonErrors.length > 0))
        ? [...(aiContent.examTraps ?? []), ...(aiContent.commonErrors ?? [])]
        : filterCleanList([...topic.examTraps, ...topic.commonErrors]);
    if (traps.length > 0) {
      cards.push({
        id: 'trap',
        label: 'Lưu ý & Bẫy đề thi',
        front: `Khi làm bài **${topic.name}**, cần tránh lỗi sai nào nhất?`,
        back: traps.slice(0, 3).map((t) => `- ${t}`).join('\n'),
      });
    }

    const quiz = aiContent?.selfCheck?.question
      ? aiContent.selfCheck
      : isCleanField(topic.selfCheck?.question)
      ? topic.selfCheck
      : null;

    if (quiz && quiz.options[quiz.answer]) {
      cards.push({
        id: 'quiz',
        label: 'Câu hỏi kiểm tra nhanh',
        front: `${quiz.question}\n\n- **A.** ${quiz.options.A}\n- **B.** ${quiz.options.B}\n- **C.** ${quiz.options.C}\n- **D.** ${quiz.options.D}`,
        back: `**Đáp án đúng: ${quiz.answer}.** ${quiz.options[quiz.answer]}\n\n${quiz.explanation}`,
      });
    }

    if (cards.length === 0) {
      cards.push({
        id: 'fallback',
        label: 'Thẻ ghi nhớ',
        front: `Chuyên đề **${topic.name}**`,
        back: 'Chuyên đề này chưa có đủ dữ liệu. Hãy dùng nút AI tóm tắt nhanh ở màn hình bài học để tạo bộ thẻ đầy đủ.',
      });
    }

    return cards;
  }, [topic, aiContent]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [topic.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        setFlipped((prev) => !prev);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setFlipped(false);
        setIndex((prev) => (prev + 1) % deck.length);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setFlipped(false);
        setIndex((prev) => (prev - 1 + deck.length) % deck.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [deck.length, onClose]);

  const card = deck[index];
  const meta = SUBJECTS[topic.subject];

  const goPrev = () => {
    setFlipped(false);
    setIndex((prev) => (prev - 1 + deck.length) % deck.length);
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((prev) => (prev + 1) % deck.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F19]/55 backdrop-blur-xs"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Flashcard bài ${topic.name}`}
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 shadow-xl p-5 sm:p-6 space-y-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5">
              <span className="font-semibold" style={{ color: meta.color }}>
                {meta.shortName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Lớp {topic.grade}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Thẻ {index + 1}/{deck.length}
              </span>
            </div>
            <h2 className="mt-0.5 text-lg font-bold text-[#111827] dark:text-white truncate">
              {topic.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng Flashcard"
            className="p-2 rounded-xl text-[#6B7280] hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          className="w-full min-h-[260px] sm:min-h-[290px] rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] p-6 sm:p-8 flex flex-col justify-between text-left transition-transform duration-150 active:scale-[0.99] cursor-pointer"
        >
          <div className="flex items-center justify-between text-xs text-[#6B7280] dark:text-[#94A3B8]">
            <span className="font-medium">{card.label}</span>
            <span className="font-medium text-[#4F46E5] dark:text-[#818CF8]">
              {flipped ? 'Mặt sau · Đáp án' : 'Mặt trước · Câu hỏi'}
            </span>
          </div>

          <div className="my-6 w-full">
            {flipped ? (
              card.isFormula ? (
                <FormulaBlock formula={card.back} />
              ) : (
                <MathMarkdown content={card.back} />
              )
            ) : (
              <MathMarkdown content={card.front} className="text-base sm:text-lg font-medium" />
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs text-[#6B7280] dark:text-[#94A3B8]">
            <RotateCw className="w-3.5 h-3.5" />
            <span>Nhấn vào thẻ hoặc phím Space để lật</span>
          </div>
        </button>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Trước</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#F1F5F9] hover:border-[#4F46E5]/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Tiếp</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (isMastered) onToggleMastered();
                if (deck.length > 1) goNext();
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-200 text-sm font-medium hover:brightness-95 transition cursor-pointer whitespace-nowrap"
            >
              <RotateCw className="w-4 h-4" />
              <span>Cần ôn lại</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (!isMastered) onToggleMastered();
                if (deck.length > 1) goNext();
              }}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                isMastered
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isMastered ? 'Đã thuộc' : 'Đã nhớ'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
