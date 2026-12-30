import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkPlus,
  BookOpen,
  CheckCircle2,
  CircleCheck,
  CircleX,
  Layers,
  Lightbulb,
  Loader2,
  ShieldAlert,
  Sparkles,
  Star,
  Target,
} from 'lucide-react';
import { SUBJECTS, getTopicById } from '../data';
import { useApp } from '../context/AppContext';
import { OptionKey } from '../types/knowledge';
import { enrichTopicWithAI, GeminiClientError } from '../utils/gemini';
import { filterCleanList, isCleanField } from '../utils/placeholder';
import { FlashcardModal } from '../components/FlashcardModal';
import { FormulaBlock, MathMarkdown } from '../components/MathMarkdown';

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D'];

export function LessonDetailPage() {
  const { topicId: rawTopicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();

  const decodedTopicId = useMemo(() => {
    try {
      return rawTopicId ? decodeURIComponent(rawTopicId) : '';
    } catch {
      return rawTopicId ?? '';
    }
  }, [rawTopicId]);

  const {
    topics,
    masteredIds,
    toggleMastered,
    addWrongNote,
    aiCache,
    saveAIEnrichment,
    settings,
    hasApiKey,
    markTopicVisited,
    setActiveLessonContext,
    openAISidebar,
    showToast,
  } = useApp();

  const topic = useMemo(() => getTopicById(topics, decodedTopicId), [topics, decodedTopicId]);

  const [selectedOption, setSelectedOption] = useState<OptionKey | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isFlashcardOpen, setFlashcardOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Đăng ký ngữ cảnh bài học cho AISidebar và lưu bài học gần nhất
  useEffect(() => {
    if (!topic) {
      setActiveLessonContext(null);
      return;
    }
    setActiveLessonContext(topic);
    markTopicVisited(topic.id);
    window.scrollTo({ top: 0, behavior: 'auto' });

    return () => {
      setActiveLessonContext(null);
      abortRef.current?.abort();
    };
  }, [topic, markTopicVisited, setActiveLessonContext]);

  useEffect(() => {
    setSelectedOption(null);
    setShowAnswer(false);
    setAiError(null);
  }, [decodedTopicId]);

  // Danh sách bài cùng môn & lớp để điều hướng Bài trước / Bài tiếp theo
  const siblings = useMemo(() => {
    if (!topic) return [];
    return topics.filter((t) => t.subject === topic.subject && t.grade === topic.grade);
  }, [topics, topic]);

  const currentIndex = useMemo(
    () => (topic ? siblings.findIndex((t) => t.id === topic.id) : -1),
    [siblings, topic]
  );

  const prevTopic = currentIndex > 0 ? siblings[currentIndex - 1] : null;
  const nextTopic =
    currentIndex >= 0 && currentIndex < siblings.length - 1 ? siblings[currentIndex + 1] : null;

  if (!topic) {
    return (
      <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-8 sm:p-12 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#111827] dark:text-white">
          Không tìm thấy bài học này
        </h1>
        <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
          Mã bài học có thể đã thay đổi hoặc chưa được nạp vào kho dữ liệu.
        </p>
        <Link
          to="/knowledge"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#4F46E5] text-white text-sm font-medium hover:bg-[#4338CA]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại danh sách</span>
        </Link>
      </div>
    );
  }

  const meta = SUBJECTS[topic.subject];
  const mastered = masteredIds.includes(topic.id);
  const aiContent = aiCache[topic.id];
  const needsAIContent =
    (topic.placeholder.isMissingContent || topic.placeholder.isCriticalPlaceholder) && !aiContent;

  const objectives =
    aiContent?.objectives && aiContent.objectives.length > 0
      ? aiContent.objectives
      : filterCleanList(topic.objectives);

  const definitionText =
    aiContent?.summary || (isCleanField(topic.definition, 12) ? topic.definition : '');

  const keyPoints = aiContent?.keyPoints ?? [];

  const formulas =
    aiContent?.formulas && aiContent.formulas.length > 0
      ? aiContent.formulas
      : filterCleanList(topic.formulas);

  const formulaExplain =
    aiContent?.formulaExplain || (isCleanField(topic.formulaExplain) ? topic.formulaExplain : '');

  const conditions =
    aiContent?.conditions || (isCleanField(topic.conditions) ? topic.conditions : '');

  const examplePrompt =
    aiContent?.example?.prompt ||
    (isCleanField(topic.example?.prompt) ? topic.example.prompt : '');

  const exampleSolution =
    aiContent?.example?.solution ||
    (isCleanField(topic.example?.solution) ? topic.example.solution : '');

  const methodSteps =
    aiContent?.method && aiContent.method.length > 0
      ? aiContent.method
      : filterCleanList(topic.method);

  const commonErrors =
    aiContent?.commonErrors && aiContent.commonErrors.length > 0
      ? aiContent.commonErrors
      : filterCleanList(topic.commonErrors);

  const examTraps =
    aiContent?.examTraps && aiContent.examTraps.length > 0
      ? aiContent.examTraps
      : filterCleanList(topic.examTraps);

  const memoryTip =
    aiContent?.memoryTip || (isCleanField(topic.memoryTip) ? topic.memoryTip : '');

  const quiz = aiContent?.selfCheck?.question
    ? aiContent.selfCheck
    : isCleanField(topic.selfCheck?.question) &&
      OPTION_KEYS.every((k) => Boolean(topic.selfCheck.options[k]?.trim()))
    ? topic.selfCheck
    : null;

  const relatedTopics = topic.related
    .map((id) => getTopicById(topics, id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const handleLoadWithAI = async () => {
    if (aiLoading) return;
    if (!hasApiKey) {
      showToast('Hãy dán Gemini API Key trong Tiến độ & Cài đặt trước.', 'error');
      navigate('/settings');
      return;
    }
    abortRef.current?.abort();
    setAiLoading(true);
    setAiError(null);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await enrichTopicWithAI(settings.geminiApiKey, topic, controller.signal);
      if (controller.signal.aborted) return;
      saveAIEnrichment(result);
      showToast('Đã tải nội dung bài học theo SGK bằng AI.', 'success');
    } catch (err) {
      if (controller.signal.aborted) return;
      setAiError(
        err instanceof GeminiClientError
          ? err.message
          : 'Không thể tải nội dung AI lúc này. Vui lòng thử lại.'
      );
    } finally {
      if (abortRef.current === controller) {
        setAiLoading(false);
        abortRef.current = null;
      }
    }
  };

  const handleSaveToWrongNotes = () => {
    if (quiz) {
      addWrongNote({
        topicId: topic.id,
        subject: topic.subject,
        grade: topic.grade,
        question: quiz.question,
        options: quiz.options,
        chosenAnswer: selectedOption ?? undefined,
        correctAnswer: quiz.answer,
        explanation: quiz.explanation,
        source: 'selfCheck',
      });
    } else {
      addWrongNote({
        topicId: topic.id,
        subject: topic.subject,
        grade: topic.grade,
        question: `Cần ôn lại: ${topic.name} (${meta.shortName} ${topic.grade})`,
        explanation:
          memoryTip ||
          definitionText ||
          'Hãy xem lại phần lý thuyết và luyện thêm bài tập cho chuyên đề này.',
        source: 'manual',
      });
    }
    showToast('Đã lưu vào Sổ tay lỗi sai.', 'success');
  };

  const handleCheckAnswer = () => {
    if (!selectedOption || !quiz) return;
    setShowAnswer(true);
    if (selectedOption !== quiz.answer) {
      addWrongNote({
        topicId: topic.id,
        subject: topic.subject,
        grade: topic.grade,
        question: quiz.question,
        options: quiz.options,
        chosenAnswer: selectedOption,
        correctAnswer: quiz.answer,
        explanation: quiz.explanation,
        source: 'selfCheck',
      });
      showToast('Chưa chính xác. Đã tự lưu vào Sổ tay lỗi sai.', 'info');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Thanh quay lại */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          to={`/knowledge?subject=${topic.subject}&grade=${topic.grade}`}
          className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 text-sm font-medium text-[#111827] dark:text-white transition-colors whitespace-nowrap"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>Quay lại danh sách</span>
        </Link>

        <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
          Bài {currentIndex >= 0 ? currentIndex + 1 : 1}/{siblings.length || 1}
        </div>
      </div>

      {/* Header bài học & nút thao tác */}
      <article className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-7 space-y-5">
        <header className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#6B7280] dark:text-[#94A3B8]">
            <span className="font-bold" style={{ color: meta.color }}>
              {meta.shortName}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Lớp {topic.grade}</span>
            <span aria-hidden="true">·</span>
            <span>{topic.category}</span>
            {topic.isExamFocus && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>Trọng tâm thi 10</span>
                </span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white leading-snug">
            {topic.name}
          </h1>
        </header>

        {/* Thanh nút thao tác thoáng mắt, min-h 44px cho mobile */}
        <div className="flex flex-wrap gap-2.5 pt-2 border-t border-[#E5E7EB] dark:border-white/10">
          <button
            type="button"
            onClick={() => openAISidebar()}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#06B6D4] text-white text-sm font-semibold hover:brightness-105 transition cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Hỏi AI về bài này</span>
          </button>

          <button
            type="button"
            onClick={() => setFlashcardOpen(true)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-sm font-medium text-[#111827] dark:text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <Layers className="w-4 h-4 shrink-0 text-[#4F46E5] dark:text-[#818CF8]" />
            <span>Lật Flashcard</span>
          </button>

          <button
            type="button"
            onClick={() => toggleMastered(topic.id)}
            className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              mastered
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-white hover:border-emerald-500/60'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{mastered ? 'Đã thuộc bài' : 'Đánh dấu thuộc'}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveToWrongNotes}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-white hover:border-rose-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            <BookmarkPlus className="w-4 h-4 shrink-0 text-[#E11D48]" />
            <span>Lưu sổ lỗi sai</span>
          </button>
        </div>
      </article>

      {/* Khối nạp AI khi bài chưa có nội dung SGK chi tiết */}
      {needsAIContent && (
        <section className="rounded-2xl bg-[#EEF2FF] dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 p-5 sm:p-6 space-y-3">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-[#1E1B4B] dark:text-indigo-100">
              Bài học này chưa có bản tóm tắt đầy đủ
            </h2>
            <p className="text-sm text-[#3730A3] dark:text-indigo-200/90 leading-relaxed">
              Bạn có thể nhờ AI biên soạn nhanh nội dung bài học bám sát SGK GDPT 2018 và tự động lưu lại trên máy để mở xem những lần sau.
            </p>
          </div>

          {aiError && (
            <p className="text-xs font-medium text-rose-700 dark:text-rose-300">{aiError}</p>
          )}

          <button
            type="button"
            onClick={handleLoadWithAI}
            disabled={aiLoading}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold disabled:opacity-60 transition-colors cursor-pointer"
          >
            {aiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            <span>
              {aiLoading ? 'Đang biên soạn theo SGK...' : 'Tải nội dung bài học theo SGK (AI)'}
            </span>
          </button>
        </section>
      )}

      {/* Mục tiêu */}
      {objectives.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
            <Target className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
            <span>Mục tiêu cần nắm</span>
          </h2>
          <ul className="space-y-2 text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1] list-disc pl-5">
            {objectives.map((item, idx) => (
              <li key={idx}>
                <MathMarkdown content={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Định nghĩa / Kiến thức cốt lõi */}
      {(definitionText || keyPoints.length > 0) && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8]" />
              <span>Kiến thức trọng tâm</span>
            </h2>
            {aiContent && (
              <span className="text-xs font-medium text-[#4F46E5] dark:text-[#818CF8]">
                Biên soạn AI
              </span>
            )}
          </div>
          {definitionText && (
            <MathMarkdown
              content={definitionText}
              className="text-[15px] sm:text-base leading-relaxed text-[#1F2937] dark:text-[#E2E8F0]"
            />
          )}
          {keyPoints.length > 0 && (
            <ul className="space-y-1.5 text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1] list-disc pl-5 pt-1">
              {keyPoints.map((pt, idx) => (
                <li key={idx}>
                  <MathMarkdown content={pt} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {/* Công thức / Quy tắc */}
      {formulas.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            Công thức &amp; Quy tắc cốt lõi
          </h2>
          <div className="space-y-3">
            {formulas.map((formula, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 px-4 py-3 overflow-x-auto"
              >
                <FormulaBlock formula={formula} />
              </div>
            ))}
          </div>
          {formulaExplain && (
            <div className="text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1] pt-1">
              <strong className="text-[#111827] dark:text-white">Giải thích: </strong>
              <MathMarkdown content={formulaExplain} />
            </div>
          )}
          {conditions && (
            <div className="text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
              <strong className="text-[#111827] dark:text-white">Điều kiện áp dụng: </strong>
              <MathMarkdown content={conditions} />
            </div>
          )}
        </section>
      )}

      {/* Ví dụ minh họa */}
      {(examplePrompt || exampleSolution) && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-3.5">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            Ví dụ minh họa
          </h2>
          {examplePrompt && (
            <div className="rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] p-4 text-[15px] leading-relaxed overflow-x-auto">
              <MathMarkdown content={examplePrompt} />
            </div>
          )}
          {exampleSolution && (
            <div className="space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wide text-[#4F46E5] dark:text-[#818CF8]">
                Lời giải từng bước
              </p>
              <div className="text-[15px] leading-relaxed text-[#1F2937] dark:text-[#E2E8F0] overflow-x-auto">
                <MathMarkdown content={exampleSolution} />
              </div>
            </div>
          )}
        </section>
      )}

      {/* Phương pháp giải */}
      {methodSteps.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-3">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            Phương pháp giải bài
          </h2>
          <ol className="space-y-2 list-decimal pl-5 text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1]">
            {methodSteps.map((step, idx) => (
              <li key={idx}>
                <MathMarkdown content={step} />
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Lỗi thường gặp & Bẫy đề thi */}
      {(commonErrors.length > 0 || examTraps.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {commonErrors.length > 0 && (
            <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-2.5">
              <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#D97706]" />
                <span>Lỗi sai thường gặp</span>
              </h2>
              <ul className="space-y-1.5 text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1] list-disc pl-5">
                {commonErrors.map((err, idx) => (
                  <li key={idx}>
                    <MathMarkdown content={err} />
                  </li>
                ))}
              </ul>
            </section>
          )}
          {examTraps.length > 0 && (
            <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-2.5">
              <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#E11D48]" />
                <span>Bẫy đề thi vào 10</span>
              </h2>
              <ul className="space-y-1.5 text-[15px] leading-relaxed text-[#374151] dark:text-[#CBD5E1] list-disc pl-5">
                {examTraps.map((trap, idx) => (
                  <li key={idx}>
                    <MathMarkdown content={trap} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}

      {/* Mẹo nhớ nhanh */}
      {memoryTip && (
        <section className="rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-5 flex items-start gap-3">
          <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1 min-w-0">
            <h2 className="text-sm font-bold text-amber-900 dark:text-amber-200">Mẹo nhớ nhanh</h2>
            <MathMarkdown
              content={memoryTip}
              className="text-[15px] leading-relaxed text-amber-950 dark:text-amber-100"
            />
          </div>
        </section>
      )}

      {/* Câu hỏi tự kiểm tra */}
      {quiz && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
          <h2 className="text-base font-bold text-[#111827] dark:text-white">
            Tự kiểm tra nhanh
          </h2>

          <div className="text-[15px] sm:text-base font-medium leading-relaxed text-[#111827] dark:text-white overflow-x-auto">
            <MathMarkdown content={quiz.question} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {OPTION_KEYS.map((key) => {
              const isSelected = selectedOption === key;
              const isCorrect = quiz.answer === key;

              let cls =
                'border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/60 text-[#111827] dark:text-[#E2E8F0]';
              if (showAnswer) {
                if (isCorrect) {
                  cls =
                    'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-100';
                } else if (isSelected) {
                  cls =
                    'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-100';
                } else {
                  cls =
                    'border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-[#6B7280] dark:text-[#94A3B8] opacity-75';
                }
              } else if (isSelected) {
                cls =
                  'border-[#4F46E5] bg-[#EEF2FF] dark:bg-indigo-500/20 text-[#111827] dark:text-white';
              }

              return (
                <button
                  key={key}
                  type="button"
                  disabled={showAnswer}
                  onClick={() => setSelectedOption(key)}
                  className={`min-h-[52px] rounded-xl border p-3.5 text-left flex items-start gap-2.5 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="font-mono font-bold text-sm shrink-0 mt-0.5">{key}.</span>
                  <span className="flex-1 text-[15px] leading-snug overflow-x-auto">
                    <MathMarkdown content={quiz.options[key]} />
                  </span>
                  {showAnswer && isCorrect && (
                    <CircleCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  {showAnswer && isSelected && !isCorrect && (
                    <CircleX className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!showAnswer ? (
              <button
                type="button"
                disabled={!selectedOption}
                onClick={handleCheckAnswer}
                className="min-h-[44px] px-5 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold disabled:opacity-40 transition-colors cursor-pointer"
              >
                Kiểm tra đáp án
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSelectedOption(null);
                  setShowAnswer(false);
                }}
                className="min-h-[44px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-white hover:border-[#4F46E5]/50 cursor-pointer"
              >
                Làm lại
              </button>
            )}
          </div>

          {showAnswer && (
            <div
              className={`rounded-xl border p-4 space-y-1.5 text-[15px] leading-relaxed ${
                selectedOption === quiz.answer
                  ? 'border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-950 dark:text-emerald-100'
                  : 'border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-950 dark:text-rose-100'
              }`}
            >
              <p className="font-bold">
                {selectedOption === quiz.answer
                  ? `Chính xác! Đáp án đúng là ${quiz.answer}.`
                  : `Chưa đúng. Đáp án đúng là ${quiz.answer}.`}
              </p>
              <MathMarkdown content={quiz.explanation} />
            </div>
          )}
        </section>
      )}

      {/* Chuyên đề liên quan */}
      {relatedTopics.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#111827] dark:text-white">Bài học liên quan</h2>
          <div className="flex flex-wrap gap-2">
            {relatedTopics.map((rel) => (
              <Link
                key={rel.id}
                to={`/bai/${encodeURIComponent(rel.id)}`}
                className="inline-flex items-center min-h-[40px] px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-sm text-[#111827] dark:text-[#E2E8F0] transition-colors"
              >
                {rel.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Điều hướng Bài trước / Bài tiếp theo */}
      <nav
        aria-label="Chuyển bài học"
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2"
      >
        {prevTopic ? (
          <Link
            to={`/bai/${encodeURIComponent(prevTopic.id)}`}
            className="min-h-[60px] rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 px-4 py-3 flex items-center gap-3 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8] shrink-0" />
            <div className="min-w-0">
              <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Bài trước</div>
              <div className="text-sm font-semibold text-[#111827] dark:text-white truncate">
                {prevTopic.name}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextTopic && (
          <Link
            to={`/bai/${encodeURIComponent(nextTopic.id)}`}
            className="min-h-[60px] rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 px-4 py-3 flex items-center justify-end gap-3 text-right transition-colors"
          >
            <div className="min-w-0">
              <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Bài tiếp theo</div>
              <div className="text-sm font-semibold text-[#111827] dark:text-white truncate">
                {nextTopic.name}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8] shrink-0" />
          </Link>
        )}
      </nav>

      {isFlashcardOpen && (
        <FlashcardModal
          topic={topic}
          aiContent={aiContent}
          isMastered={mastered}
          onToggleMastered={() => toggleMastered(topic.id)}
          onClose={() => setFlashcardOpen(false)}
        />
      )}
    </div>
  );
}
