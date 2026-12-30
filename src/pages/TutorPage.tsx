import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  BookmarkPlus,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Square,
  X,
  XCircle,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS } from '../data';
import { useApp } from '../context/AppContext';
import { SubjectId, WrongNote } from '../types/knowledge';
import {
  GeminiClientError,
  StreamTruncationReason,
  TUTOR_SMART_CHIPS,
  TutorMessage,
  WrongQuestionContext,
  askTutorAIStream,
} from '../utils/gemini';
import { MathMarkdown } from '../components/MathMarkdown';

const STARTER_PROMPTS: Record<SubjectId, string[]> = {
  toan: [
    'Giúp mình phân biệt khi nào áp dụng hệ thức Vi-ét và điều kiện cần kiểm tra.',
    'Giải thích ngắn gọn 4 dấu hiệu chứng minh tứ giác nội tiếp.',
  ],
  van: [
    'Hướng dẫn cách viết đoạn văn nghị luận xã hội 200 chữ đủ ý.',
    'Phân biệt ẩn dụ và hoán dụ kèm ví dụ dễ nhớ.',
  ],
  english: [
    'Giải thích cách lùi thì trong câu tường thuật kèm 2 ví dụ.',
    'Khi nào dùng which, khi nào dùng where trong mệnh đề quan hệ?',
  ],
  khtn: [
    'Cách nhận biết mạch nối tiếp và song song để áp dụng định luật Ohm.',
    'Giải thích công thức tính số tế bào con sau k lần nguyên phân.',
  ],
};

interface ChatEntry extends TutorMessage {
  id: string;
  subject: SubjectId;
  truncated?: boolean;
  truncationReason?: StreamTruncationReason;
  truncationNote?: string;
  sourceQuestion?: string;
}

function getTruncationMessage(reason?: StreamTruncationReason, custom?: string): string {
  if (custom) return custom;
  if (reason === 'MAX_TOKENS') return 'Phản hồi tạm dừng do đạt giới hạn độ dài.';
  if (reason === 'WATCHDOG_TIMEOUT') return 'Kết nối AI bị chững giữa chừng nên đã tạm dừng.';
  return 'Phản hồi bị ngắt giữa chừng do lỗi kết nối mạng.';
}

function noteToContext(note: WrongNote): WrongQuestionContext {
  const chosenText =
    note.chosenAnswer && note.options?.[note.chosenAnswer]
      ? `${note.chosenAnswer}. ${note.options[note.chosenAnswer]}`
      : note.chosenAnswer;
  const correctText =
    note.correctAnswer && note.options?.[note.correctAnswer]
      ? `${note.correctAnswer}. ${note.options[note.correctAnswer]}`
      : note.correctAnswer;
  return {
    question: note.question,
    chosenAnswer: chosenText,
    correctAnswer: correctText,
    explanation: note.explanation,
    subject: note.subject,
    grade: note.grade,
  };
}

export function TutorPage() {
  const {
    settings,
    hasApiKey,
    activeLessonContext,
    setActiveLessonContext,
    wrongNotes,
    addWrongNote,
    showToast,
    recordStudyActivity,
  } = useApp();

  const [subject, setSubject] = useState<SubjectId>(activeLessonContext?.subject ?? 'toan');
  const [selectedWrongNote, setSelectedWrongNote] = useState<WrongNote | null>(null);
  const [messages, setMessages] = useState<ChatEntry[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sendingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeLessonContext?.subject) {
      setSubject(activeLessonContext.subject);
    }
  }, [activeLessonContext]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const recentWrongNotes = wrongNotes.slice(0, 2);

  const sendQuestion = async (text: string, overrideWrongNote?: WrongNote | null) => {
    const cleaned = text.trim();
    if (!cleaned || loading || sendingRef.current) return;

    if (!hasApiKey) {
      setError('Chưa có Gemini API Key. Hãy dán khóa cá nhân trong mục Cài đặt để hỏi Gia sư AI.');
      return;
    }

    sendingRef.current = true;
    const activeWrong = overrideWrongNote !== undefined ? overrideWrongNote : selectedWrongNote;
    const targetSubject = activeWrong?.subject ?? subject;

    const assistantId = `a_${Date.now()}`;
    const userMsg: ChatEntry = {
      id: `u_${Date.now()}`,
      role: 'user',
      content: cleaned,
      subject: targetSubject,
    };
    const placeholderMsg: ChatEntry = {
      id: assistantId,
      role: 'assistant',
      content: '',
      subject: targetSubject,
      sourceQuestion: cleaned,
    };

    // Sliding window: tối đa 6 tin nhắn gần nhất gửi đi
    const historyWindow = messages.slice(-6).map((m) => ({ role: m.role, content: m.content }));
    setMessages((prev) => [...prev, userMsg, placeholderMsg]);
    setDraft('');
    setError(null);
    setLoading(true);
    setStreamingMsgId(assistantId);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    let hasReceivedChunk = false;

    try {
      const result = await askTutorAIStream({
        apiKey: settings.geminiApiKey,
        subject: targetSubject,
        history: historyWindow,
        question: cleaned,
        lessonContext: activeLessonContext,
        wrongQuestionContext: activeWrong ? noteToContext(activeWrong) : null,
        onChunk: (_delta, accumulated) => {
          if (accumulated.trim().length > 0) hasReceivedChunk = true;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    content: accumulated,
                    truncated: false,
                    truncationReason: undefined,
                    truncationNote: undefined,
                  }
                : m
            )
          );
        },
        signal: controller.signal,
      });

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content: result.text,
                truncated: result.truncated,
                truncationReason: result.truncationReason,
                truncationNote: result.truncated
                  ? getTruncationMessage(result.truncationReason, result.errorMessage)
                  : undefined,
              }
            : m
        )
      );
      recordStudyActivity();
    } catch (err) {
      setMessages((prev) => {
        if (!hasReceivedChunk) {
          return prev.filter((m) => m.id !== assistantId);
        }
        return prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                truncated: !controller.signal.aborted,
                truncationReason: !controller.signal.aborted ? 'NETWORK' : undefined,
                truncationNote: !controller.signal.aborted
                  ? getTruncationMessage(
                      'NETWORK',
                      err instanceof GeminiClientError ? err.message : undefined
                    )
                  : undefined,
              }
            : m
        );
      });
      if (!controller.signal.aborted && !hasReceivedChunk) {
        setError(
          err instanceof GeminiClientError
            ? err.message
            : 'Không thể nhận câu trả lời lúc này. Vui lòng thử lại.'
        );
      }
    } finally {
      sendingRef.current = false;
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setStreamingMsgId(null);
      setLoading(false);
    }
  };

  const handleContinueReply = async (entry: ChatEntry, idx: number) => {
    if (loading || sendingRef.current || !hasApiKey) return;
    sendingRef.current = true;

    const prevUser =
      entry.sourceQuestion ??
      [...messages.slice(0, idx)].reverse().find((m) => m.role === 'user')?.content ??
      'Tiếp tục giải thích câu hỏi trước đó.';

    const historyWindow = messages
      .slice(Math.max(0, idx - 6), idx)
      .map((m) => ({ role: m.role, content: m.content }));

    setError(null);
    setLoading(true);
    setStreamingMsgId(entry.id);
    setMessages((prev) =>
      prev.map((m) =>
        m.id === entry.id
          ? {
              ...m,
              truncated: false,
              truncationReason: undefined,
              truncationNote: undefined,
            }
          : m
      )
    );

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const result = await askTutorAIStream({
        apiKey: settings.geminiApiKey,
        subject: entry.subject,
        history: historyWindow,
        question: prevUser,
        lessonContext: activeLessonContext,
        wrongQuestionContext: selectedWrongNote ? noteToContext(selectedWrongNote) : null,
        continueFrom: entry.content,
        onChunk: (_delta, accumulated) => {
          setMessages((prev) =>
            prev.map((m) => (m.id === entry.id ? { ...m, content: accumulated } : m))
          );
        },
        signal: controller.signal,
      });

      setMessages((prev) =>
        prev.map((m) =>
          m.id === entry.id
            ? {
                ...m,
                content: result.text,
                truncated: result.truncated,
                truncationReason: result.truncationReason,
                truncationNote: result.truncated
                  ? getTruncationMessage(result.truncationReason, result.errorMessage)
                  : undefined,
              }
            : m
        )
      );
      recordStudyActivity();
    } catch (err) {
      if (!controller.signal.aborted) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === entry.id
              ? {
                  ...m,
                  truncated: true,
                  truncationReason: 'NETWORK',
                  truncationNote: getTruncationMessage(
                    'NETWORK',
                    err instanceof GeminiClientError ? err.message : undefined
                  ),
                }
              : m
          )
        );
      }
    } finally {
      sendingRef.current = false;
      if (abortRef.current === controller) {
        abortRef.current = null;
      }
      setStreamingMsgId(null);
      setLoading(false);
    }
  };

  const handleAskWrongNote = (note: WrongNote) => {
    setSelectedWrongNote(note);
    setSubject(note.subject);
    sendQuestion(
      `Mình làm sai câu này, hãy phân tích lỗi nhầm lẫn và hướng dẫn cách làm chuẩn:\n"${note.question}"`,
      note
    );
  };

  const handleSaveReply = (entry: ChatEntry, idx: number) => {
    const prevUser = [...messages.slice(0, idx)].reverse().find((m) => m.role === 'user');
    addWrongNote({
      subject: entry.subject,
      question: prevUser?.content ?? `Ghi chú Gia sư ${SUBJECTS[entry.subject].shortName}`,
      explanation: entry.content,
      source: 'manual',
    });
    showToast('Đã lưu lời giải vào Sổ tay lỗi sai.', 'success');
  };

  const clearChat = () => {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setStreamingMsgId(null);
    setLoading(false);
  };

  return (
    <div className="space-y-3.5 flex flex-col h-[calc(100vh-8.5rem)] lg:h-[calc(100vh-5.5rem)] min-h-[540px]">
      {/* Đầu trang + nút reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
            Gia sư AI
          </h1>
          <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Hỏi bài 3 bước: hướng giải, các bước làm và lưu ý dễ sai.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={clearChat}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-xs font-medium text-[#4B5563] dark:text-[#CBD5E1] hover:text-[#111827] dark:hover:text-white cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Hỏi lại từ đầu</span>
            </button>
          )}
        </div>
      </div>

      {/* Chọn môn học */}
      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
        {SUBJECT_LIST.map((sid) => (
          <button
            key={sid}
            type="button"
            onClick={() => setSubject(sid)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              subject === sid
                ? 'text-white border-transparent'
                : 'bg-white dark:bg-[#131A2A] border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1]'
            }`}
            style={subject === sid ? { backgroundColor: SUBJECTS[sid].color } : undefined}
          >
            {SUBJECTS[sid].shortName}
          </button>
        ))}
      </div>

      {/* Ngữ cảnh bài học đang mở hoặc câu làm sai */}
      {(activeLessonContext || selectedWrongNote) && (
        <div className="shrink-0 flex flex-wrap gap-2">
          {activeLessonContext && (
            <div className="inline-flex items-center gap-2 max-w-full rounded-xl bg-[#EEF2FF] dark:bg-[#4F46E5]/15 border border-[#C7D2FE] dark:border-[#6366F1]/30 px-3 py-1.5 text-xs text-[#312E81] dark:text-[#C7D2FE]">
              <BookOpen className="w-3.5 h-3.5 shrink-0 text-[#4F46E5] dark:text-[#818CF8]" />
              <span className="truncate font-medium">
                Đang kèm bài: {activeLessonContext.name} ({SUBJECTS[activeLessonContext.subject].shortName}{' '}
                {activeLessonContext.grade})
              </span>
              <button
                type="button"
                onClick={() => setActiveLessonContext(null)}
                aria-label="Gỡ ngữ cảnh bài học"
                className="p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {selectedWrongNote && (
            <div className="inline-flex items-center gap-2 max-w-full rounded-xl bg-amber-50 dark:bg-amber-500/15 border border-amber-200 dark:border-amber-500/30 px-3 py-1.5 text-xs text-amber-900 dark:text-amber-200">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span className="truncate font-medium">
                Đang phân tích câu sai: {selectedWrongNote.question.slice(0, 52)}
                {selectedWrongNote.question.length > 52 ? '...' : ''}
              </span>
              <button
                type="button"
                onClick={() => setSelectedWrongNote(null)}
                aria-label="Gỡ câu sai đang chọn"
                className="p-0.5 rounded-md hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {!hasApiKey && (
        <div className="shrink-0 rounded-xl bg-[#EEF2FF]/70 dark:bg-[#4F46E5]/10 border border-[#C7D2FE] dark:border-[#6366F1]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="text-[#374151] dark:text-[#E2E8F0]">
            Hãy dán Gemini API Key cá nhân để bắt đầu hỏi Gia sư AI.
          </span>
          <Link
            to="/settings"
            className="font-medium text-[#4F46E5] dark:text-[#A5B4FC] hover:underline whitespace-nowrap"
          >
            Mở Cài đặt
          </Link>
        </div>
      )}

      {/* Khung hội thoại */}
      <div className="flex-1 min-h-0 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-xl mx-auto space-y-5 py-6">
              <div className="space-y-1.5">
                <h2 className="text-base font-semibold text-[#111827] dark:text-white">
                  Môn đang chọn: {SUBJECTS[subject].name}
                </h2>
                <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
                  Gõ đề bài cần giải, hỏi tiếp bài đang mở hoặc chọn nhanh câu sai gần đây.
                </p>
              </div>

              <div className="w-full space-y-2">
                {STARTER_PROMPTS[subject].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="w-full min-h-[44px] text-left px-4 py-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-sm text-[#1F2937] dark:text-[#E2E8F0] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {recentWrongNotes.length > 0 && (
                <div className="w-full space-y-2 text-left pt-2 border-t border-[#E5E7EB] dark:border-white/10">
                  <p className="text-xs font-semibold text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                    <span>Hỏi lại câu vừa làm sai trong Sổ tay lỗi</span>
                  </p>
                  <div className="space-y-2">
                    {recentWrongNotes.map((note) => (
                      <button
                        key={note.id}
                        type="button"
                        onClick={() => handleAskWrongNote(note)}
                        className="w-full min-h-[44px] text-left px-3.5 py-2.5 rounded-xl border border-amber-200 dark:border-amber-500/25 bg-amber-50/60 dark:bg-amber-500/10 hover:border-amber-400 text-xs sm:text-sm text-[#1F2937] dark:text-[#E2E8F0] transition-colors cursor-pointer"
                      >
                        <span
                          className="font-semibold mr-1.5"
                          style={{ color: SUBJECTS[note.subject].color }}
                        >
                          [{SUBJECTS[note.subject].shortName}]
                        </span>
                        <span className="line-clamp-2">{note.question}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            messages.map((msg, idx) => {
              const isStreamingThis = loading && streamingMsgId === msg.id;
              return (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[82%] rounded-2xl px-4 py-3 space-y-2 ${
                      msg.role === 'user'
                        ? 'bg-[#4F46E5] text-white'
                        : 'bg-[#F6F7FB] dark:bg-[#0B0F19] text-[#111827] dark:text-[#F1F5F9]'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <>
                        <div className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8] flex items-center justify-between gap-4">
                          <span style={{ color: SUBJECTS[msg.subject].color }}>
                            Gia sư {SUBJECTS[msg.subject].shortName}
                          </span>
                          {msg.content && !isStreamingThis && (
                            <button
                              type="button"
                              onClick={() => handleSaveReply(msg, idx)}
                              className="inline-flex items-center gap-1 hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] cursor-pointer"
                            >
                              <BookmarkPlus className="w-3.5 h-3.5" />
                              <span>Lưu sổ lỗi sai</span>
                            </button>
                          )}
                        </div>
                        {msg.content ? (
                          <MathMarkdown content={msg.content} isStreaming={isStreamingThis} />
                        ) : (
                          <div className="space-y-2 py-0.5 min-w-[160px]" aria-label="Đang trả lời">
                            <div className="inline-flex items-center gap-2 text-sm text-[#4B5563] dark:text-[#94A3B8]">
                              <Loader2 className="w-4 h-4 animate-spin text-[#4F46E5]" />
                              <span>Đang trả lời...</span>
                            </div>
                            <div className="space-y-1.5 animate-pulse" aria-hidden="true">
                              <div className="h-2.5 w-4/5 rounded bg-[#E5E7EB] dark:bg-white/10" />
                              <div className="h-2.5 w-3/5 rounded bg-[#E5E7EB] dark:bg-white/10" />
                            </div>
                          </div>
                        )}
                        {msg.truncated && !isStreamingThis && (
                          <div className="pt-2 border-t border-amber-200/70 dark:border-amber-500/25 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-800 dark:text-amber-200">
                            <span className="inline-flex items-center gap-1.5">
                              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                              <span>{msg.truncationNote ?? getTruncationMessage(msg.truncationReason)}</span>
                            </span>
                            <button
                              type="button"
                              disabled={loading}
                              onClick={() => void handleContinueReply(msg, idx)}
                              className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                            >
                              <Sparkles className="w-3.5 h-3.5" />
                              <span>Tiếp tục trả lời</span>
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })
          )}

          {error && (
            <div className="flex items-center gap-2 text-sm text-rose-700 dark:text-rose-400">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Gợi ý nhanh 1 chạm */}
        <div className="px-3 sm:px-4 pt-2.5 pb-1 border-t border-[#E5E7EB] dark:border-white/10 bg-[#FAFBFD] dark:bg-[#0F1523] overflow-x-auto">
          <div className="flex items-center gap-2 w-max">
            {TUTOR_SMART_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={loading}
                onClick={() => sendQuestion(chip.prompt)}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] hover:border-[#4F46E5]/60 hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] disabled:opacity-50 text-xs font-medium text-[#374151] dark:text-[#CBD5E1] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 text-[#4F46E5] dark:text-[#818CF8]" />
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Thanh nhập câu hỏi */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendQuestion(draft);
          }}
          className="p-3 sm:p-4 bg-[#FAFBFD] dark:bg-[#0F1523] flex items-end gap-2.5"
        >
          <textarea
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendQuestion(draft);
              }
            }}
            placeholder={`Hỏi bài môn ${SUBJECTS[subject].shortName}... (Enter để gửi)`}
            className="flex-1 min-h-[44px] max-h-32 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] text-sm text-[#111827] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#4F46E5] resize-none"
          />

          {loading ? (
            <button
              type="button"
              onClick={() => abortRef.current?.abort()}
              aria-label="Dừng tạo"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-rose-200 dark:border-rose-500/40 bg-white dark:bg-[#131A2A] text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Dừng tạo</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!draft.trim()}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-50 text-white text-sm font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Gửi câu hỏi</span>
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
