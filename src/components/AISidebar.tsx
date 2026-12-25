import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookmarkPlus,
  BookOpen,
  Send,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/knowledge';
import { askTutorAIStream, GeminiClientError, TutorMessage } from '../utils/gemini';
import { MathMarkdown } from './MathMarkdown';

const QUICK_PROMPTS = [
  { label: 'Giải thích dễ hiểu', text: 'Hãy giải thích ngắn gọn và dễ hiểu nội dung trọng tâm của bài này.' },
  { label: 'Cho 1 ví dụ khác', text: 'Cho mình 1 ví dụ minh họa sát đề thi vào 10 và giải từng bước.' },
  { label: 'Mẹo tránh bẫy đề', text: 'Các bẫy đề thi vào 10 và lỗi sai thường gặp nhất ở bài này là gì?' },
  { label: 'Hỏi 1 câu kiểm tra', text: 'Hãy ra cho mình 1 câu hỏi trắc nghiệm nhanh kèm đáp án và giải thích.' },
] as const;

export function AISidebar() {
  const {
    isAISidebarOpen,
    setAISidebarOpen,
    activeLessonContext,
    pendingAIPrompt,
    clearPendingAIPrompt,
    settings,
    hasApiKey,
    addWrongNote,
    showToast,
    recordStudyActivity,
  } = useApp();

  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [subjectFallback, setSubjectFallback] = useState<SubjectId>('toan');

  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const lastContextIdRef = useRef<string | null>(null);

  const activeSubject: SubjectId = activeLessonContext?.subject ?? subjectFallback;
  const activeSubjectMeta = SUBJECTS[activeSubject];

  useEffect(() => {
    const nextId = activeLessonContext?.id ?? null;
    if (nextId !== lastContextIdRef.current) {
      lastContextIdRef.current = nextId;
      if (activeLessonContext) {
        setSubjectFallback(activeLessonContext.subject);
      }
      setErrorMsg(null);
    }
  }, [activeLessonContext]);

  useEffect(() => {
    if (isAISidebarOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isAISidebarOpen]);

  const sendQuestion = useCallback(
    async (questionText: string) => {
      const cleaned = questionText.trim();
      if (!cleaned || loading) return;

      if (!hasApiKey) {
        setErrorMsg('Bạn chưa dán Gemini API Key. Hãy mở Tiến độ & Cài đặt để cấu hình khóa cá nhân.');
        return;
      }

      setErrorMsg(null);
      setInput('');
      // Giới hạn lịch sử gửi đi tối đa 6 tin nhắn gần nhất (sliding window)
      const historySnapshot = messages.slice(-6);
      const streamMsgIndex = messages.length + 1;

      setMessages((prev) => [
        ...prev,
        { role: 'user', content: cleaned },
        { role: 'assistant', content: '' },
      ]);
      setLoading(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const finalText = await askTutorAIStream({
          apiKey: settings.geminiApiKey,
          subject: activeSubject,
          history: historySnapshot,
          question: cleaned,
          lessonContext: activeLessonContext,
          onChunk: (_delta, accumulated) => {
            setMessages((prev) => {
              if (streamMsgIndex >= prev.length) return prev;
              const next = [...prev];
              next[streamMsgIndex] = { role: 'assistant', content: accumulated };
              return next;
            });
          },
          signal: controller.signal,
        });

        setMessages((prev) => {
          if (streamMsgIndex >= prev.length) return prev;
          const next = [...prev];
          next[streamMsgIndex] = { role: 'assistant', content: finalText };
          return next;
        });
        recordStudyActivity();
      } catch (err) {
        // Nếu chưa nhận chữ nào thì xóa bong bóng rỗng đang chờ
        setMessages((prev) => {
          const last = prev[streamMsgIndex];
          if (last && last.role === 'assistant' && !last.content.trim()) {
            return prev.slice(0, streamMsgIndex);
          }
          return prev;
        });
        if (!controller.signal.aborted) {
          if (err instanceof GeminiClientError) {
            setErrorMsg(err.message);
          } else {
            setErrorMsg('Không thể gửi câu hỏi lúc này. Vui lòng thử lại.');
          }
        }
      } finally {
        if (abortRef.current === controller) {
          setLoading(false);
          abortRef.current = null;
        }
      }
    },
    [activeLessonContext, activeSubject, hasApiKey, loading, messages, recordStudyActivity, settings.geminiApiKey]
  );

  useEffect(() => {
    if (isAISidebarOpen && pendingAIPrompt) {
      const prompt = pendingAIPrompt;
      clearPendingAIPrompt();
      if (hasApiKey) {
        void sendQuestion(prompt);
      } else {
        setInput(prompt);
      }
    }
  }, [clearPendingAIPrompt, hasApiKey, isAISidebarOpen, pendingAIPrompt, sendQuestion]);

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const handleClearChat = () => {
    if (loading) handleStop();
    setMessages([]);
    setErrorMsg(null);
  };

  const handleSaveReplyToNotes = (content: string) => {
    const contextLabel = activeLessonContext
      ? `${activeLessonContext.name} (Lớp ${activeLessonContext.grade})`
      : activeSubjectMeta.name;
    addWrongNote({
      topicId: activeLessonContext?.id,
      subject: activeSubject,
      grade: activeLessonContext?.grade,
      question: `Ghi chú ôn tập: ${contextLabel}`,
      explanation: content.slice(0, 1200),
      source: 'manual',
    });
    showToast('Đã lưu vào Sổ tay lỗi sai.', 'success');
  };

  if (!isAISidebarOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Trợ lý học tập AI"
    >
      {/* Nền mờ */}
      <button
        type="button"
        aria-label="Đóng khung hỏi AI"
        onClick={() => setAISidebarOpen(false)}
        className="flex-1 bg-black/40 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Ngăn trượt bên phải */}
      <aside className="relative w-full sm:w-[400px] h-full bg-white dark:bg-[#131A2A] border-l border-[#E5E7EB] dark:border-white/10 flex flex-col shadow-2xl">
        {/* Header */}
        <div className="px-4 py-3.5 border-b border-[#E5E7EB] dark:border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#06B6D4] text-white shrink-0">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#111827] dark:text-white truncate">
                Hỏi AI
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] truncate">
                Môn {activeSubjectMeta.shortName}
                {activeLessonContext ? ` · Lớp ${activeLessonContext.grade}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClearChat}
                title="Xóa hội thoại"
                className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl text-[#6B7280] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setAISidebarOpen(false)}
              aria-label="Đóng"
              className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl text-[#6B7280] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/5 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Ngữ cảnh bài học đang mở */}
        {activeLessonContext ? (
          <div className="px-4 py-2.5 bg-[#F6F7FB] dark:bg-[#0B0F19] border-b border-[#E5E7EB] dark:border-white/10 shrink-0">
            <div className="flex items-start gap-2 text-xs text-[#374151] dark:text-[#CBD5E1]">
              <BookOpen className="w-4 h-4 text-[#4F46E5] dark:text-[#818CF8] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="font-semibold truncate text-[#111827] dark:text-white">
                  {activeLessonContext.name}
                </p>
                <p className="text-[#6B7280] dark:text-[#94A3B8] truncate">
                  {activeLessonContext.category} · Đã tự động gắn ngữ cảnh
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-4 py-2.5 bg-[#F6F7FB] dark:bg-[#0B0F19] border-b border-[#E5E7EB] dark:border-white/10 shrink-0 flex items-center gap-1.5 overflow-x-auto">
            {(['toan', 'van', 'english', 'khtn'] as SubjectId[]).map((sid) => {
              const active = subjectFallback === sid;
              return (
                <button
                  key={sid}
                  type="button"
                  onClick={() => setSubjectFallback(sid)}
                  className={`px-3 min-h-[36px] rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-white dark:bg-[#131A2A] text-[#4B5563] dark:text-[#94A3B8] border border-[#E5E7EB] dark:border-white/10'
                  }`}
                >
                  {SUBJECTS[sid].shortName}
                </button>
              );
            })}
          </div>
        )}

        {/* Nội dung hội thoại */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {!hasApiKey && (
            <div className="rounded-xl border border-amber-200 dark:border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 p-3.5 text-sm text-amber-900 dark:text-amber-100">
              <p className="font-semibold">Chưa dán Gemini API Key</p>
              <p className="mt-1 text-xs leading-relaxed opacity-90">
                Tính năng xem bài học, Flashcard và tự kiểm tra vẫn hoạt động bình thường. Để hỏi đáp AI, hãy dán khóa cá nhân của bạn.
              </p>
              <Link
                to="/settings"
                onClick={() => setAISidebarOpen(false)}
                className="mt-2.5 inline-flex items-center justify-center min-h-[38px] px-3 rounded-lg bg-[#4F46E5] text-white text-xs font-semibold hover:bg-[#4338CA]"
              >
                Mở Cài đặt
              </Link>
            </div>
          )}

          {messages.length === 0 && (
            <div className="space-y-3">
              <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
                {activeLessonContext
                  ? `Hỏi nhanh về bài "${activeLessonContext.name}" — câu trả lời luôn gồm Ý chính, Giải thích từng bước và Mẹo nhớ.`
                  : 'Chọn nhanh một câu gợi ý bên dưới hoặc nhập bài tập bạn đang vướng.'}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (hasApiKey) {
                        void sendQuestion(item.text);
                      } else {
                        setInput(item.text);
                      }
                    }}
                    className="text-left min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-sm font-medium text-[#111827] dark:text-[#E2E8F0] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, idx) => {
            const isStreamingThis = loading && msg.role === 'assistant' && idx === messages.length - 1;
            return (
              <div
                key={`${msg.role}_${idx}`}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-[#E2E8F0]'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                  ) : msg.content ? (
                    <MathMarkdown content={msg.content} isStreaming={isStreamingThis} />
                  ) : (
                    <span className="text-sm text-[#6B7280] dark:text-[#94A3B8]">
                      Đang soạn lời giải...
                    </span>
                  )}
                </div>
                {msg.role === 'assistant' && msg.content && !isStreamingThis && (
                  <button
                    type="button"
                    onClick={() => handleSaveReplyToNotes(msg.content)}
                    className="mt-1.5 inline-flex items-center gap-1.5 px-2 py-1 text-xs font-medium text-[#6B7280] dark:text-[#94A3B8] hover:text-[#4F46E5] dark:hover:text-[#818CF8] cursor-pointer"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    <span>Lưu sổ lỗi sai</span>
                  </button>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <button
                type="button"
                onClick={handleStop}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 text-xs font-semibold text-[#DC2626] dark:text-[#F87171] hover:border-rose-400 cursor-pointer"
              >
                <Square className="w-3 h-3 fill-current" />
                <span>Dừng tạo</span>
              </button>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-700 dark:text-rose-200">
              {errorMsg}
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Thanh nhập câu hỏi */}
        <div className="p-3 border-t border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] pb-[max(0.75rem,env(safe-area-inset-bottom))] shrink-0">
          {messages.length > 0 && (
            <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  disabled={loading}
                  onClick={() => void sendQuestion(item.text)}
                  className="px-2.5 min-h-[32px] rounded-lg border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-xs font-medium text-[#374151] dark:text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(input);
            }}
            className="flex items-end gap-2"
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  void sendQuestion(input);
                }
              }}
              rows={2}
              placeholder="Nhập câu hỏi hoặc dán đề bài..."
              className="flex-1 min-w-0 resize-none rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] px-3 py-2 text-[15px] text-[#111827] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#4F46E5]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gửi câu hỏi"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </aside>
    </div>
  );
}
