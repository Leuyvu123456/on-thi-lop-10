import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookmarkPlus,
  BookOpen,
  ImagePlus,
  Loader2,
  Send,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/subjects';
import { SubjectId } from '../types/knowledge';
import {
  askTutorAIStream,
  GeminiClientError,
  StreamTruncationReason,
  TutorMessage,
} from '../utils/gemini';
import {
  AttachedImage,
  MAX_ATTACHED_IMAGES,
  compressImageFile,
  extractClipboardImages,
  revokeAttachedImage,
  revokeAttachedImages,
} from '../utils/imageAttach';
import { MathMarkdown } from './MathMarkdown';

interface SidebarChatEntry extends TutorMessage {
  id: string;
  images?: AttachedImage[];
  truncated?: boolean;
  truncationReason?: StreamTruncationReason;
  truncationNote?: string;
  sourceQuestion?: string;
}

function getTruncationNote(reason?: StreamTruncationReason, custom?: string): string {
  if (custom) return custom;
  if (reason === 'MAX_TOKENS') return 'Phản hồi tạm dừng do đạt giới hạn độ dài.';
  if (reason === 'WATCHDOG_TIMEOUT') return 'Kết nối AI bị chững giữa chừng nên đã tạm dừng.';
  return 'Kết nối mạng bị gián đoạn giữa chừng.';
}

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

  const [messages, setMessages] = useState<SidebarChatEntry[]>([]);
  const [input, setInput] = useState('');
  const [attachedImages, setAttachedImages] = useState<AttachedImage[]>([]);
  const [attachingImage, setAttachingImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [subjectFallback, setSubjectFallback] = useState<SubjectId>('toan');

  const sendingRef = useRef(false);
  const requestSeqRef = useRef(0);
  const isComposingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const lastContextIdRef = useRef<string | null>(null);
  const messagesRef = useRef<SidebarChatEntry[]>([]);
  const pendingImagesRef = useRef<AttachedImage[]>([]);

  messagesRef.current = messages;
  pendingImagesRef.current = attachedImages;

  const activeSubject: SubjectId = activeLessonContext?.subject ?? subjectFallback;
  const activeSubjectMeta = SUBJECTS[activeSubject];

  const clearInputField = useCallback(() => {
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.value = '';
    }
  }, []);

  useEffect(() => {
    const nextId = activeLessonContext?.id ?? null;
    if (nextId !== lastContextIdRef.current) {
      lastContextIdRef.current = nextId;
      requestSeqRef.current += 1;
      sendingRef.current = false;
      abortRef.current?.abort();
      abortRef.current = null;
      setStreamingMsgId(null);
      setLoading(false);
      if (activeLessonContext) {
        setSubjectFallback(activeLessonContext.subject);
      }
      setErrorMsg(null);
    }
  }, [activeLessonContext]);

  useEffect(() => {
    if (!isAISidebarOpen) {
      requestSeqRef.current += 1;
      sendingRef.current = false;
      abortRef.current?.abort();
      abortRef.current = null;
      setStreamingMsgId(null);
      setLoading(false);
    }
  }, [isAISidebarOpen]);

  useEffect(() => {
    return () => {
      requestSeqRef.current += 1;
      abortRef.current?.abort();
      revokeAttachedImages(pendingImagesRef.current);
      for (const msg of messagesRef.current) {
        if (msg.images?.length) revokeAttachedImages(msg.images);
      }
    };
  }, []);

  useEffect(() => {
    if (isAISidebarOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading, isAISidebarOpen]);

  const attachFiles = useCallback(async (files: File[]) => {
    if (files.length === 0) return;
    const remaining = MAX_ATTACHED_IMAGES - pendingImagesRef.current.length;
    if (remaining <= 0) {
      setErrorMsg(`Chỉ đính kèm tối đa ${MAX_ATTACHED_IMAGES} ảnh mỗi lần gửi.`);
      return;
    }

    const slice = files.slice(0, remaining);
    setAttachingImage(true);
    setErrorMsg(null);
    const added: AttachedImage[] = [];
    try {
      for (const file of slice) {
        const compressed = await compressImageFile(file);
        added.push(compressed);
      }
      setAttachedImages((prev) => {
        const room = Math.max(0, MAX_ATTACHED_IMAGES - prev.length);
        const accepted = added.slice(0, room);
        const rejected = added.slice(room);
        if (rejected.length > 0) revokeAttachedImages(rejected);
        return [...prev, ...accepted];
      });
    } catch (err) {
      revokeAttachedImages(added);
      setErrorMsg(err instanceof Error ? err.message : 'Không xử lý được ảnh đã chọn.');
    } finally {
      setAttachingImage(false);
    }
  }, []);

  const removeAttachedImage = useCallback((id: string) => {
    setAttachedImages((prev) => {
      const target = prev.find((img) => img.id === id);
      if (target) revokeAttachedImage(target);
      return prev.filter((img) => img.id !== id);
    });
  }, []);

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const imageFiles = extractClipboardImages(e.clipboardData);
      if (imageFiles.length > 0) {
        e.preventDefault();
        void attachFiles(imageFiles);
      }
    },
    [attachFiles]
  );

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files ? Array.from(e.target.files) : [];
      e.target.value = '';
      if (files.length > 0) {
        void attachFiles(files);
      }
    },
    [attachFiles]
  );

  const sendQuestion = useCallback(
    async (questionText: string, useAttachedImages = true) => {
      const cleaned = questionText.trim();
      const imagesToSend = useAttachedImages ? [...pendingImagesRef.current] : [];

      if ((!cleaned && imagesToSend.length === 0) || sendingRef.current) return;

      if (!hasApiKey) {
        setErrorMsg('Bạn chưa dán Gemini API Key. Hãy mở Tiến độ & Cài đặt để cấu hình khóa cá nhân.');
        return;
      }

      const displayQuestion =
        cleaned || 'Chấm và sửa lỗi trình bày ảnh này theo thang điểm thi vào 10.';

      sendingRef.current = true;
      const seq = ++requestSeqRef.current;

      setErrorMsg(null);
      clearInputField();
      if (useAttachedImages && imagesToSend.length > 0) {
        setAttachedImages([]);
      }

      const historySnapshot = messagesRef.current
        .slice(-6)
        .map((m) => ({ role: m.role, content: m.content }));
      const stamp = Date.now();
      const userId = `su_${stamp}_${seq}`;
      const assistantId = `sa_${stamp}_${seq}`;

      setMessages((prev) => [
        ...prev,
        {
          id: userId,
          role: 'user',
          content: displayQuestion,
          images: imagesToSend.length > 0 ? imagesToSend : undefined,
        },
        { id: assistantId, role: 'assistant', content: '', sourceQuestion: displayQuestion },
      ]);
      setLoading(true);
      setStreamingMsgId(assistantId);

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      let hasReceivedChunk = false;

      try {
        const result = await askTutorAIStream({
          apiKey: settings.geminiApiKey,
          subject: activeSubject,
          history: historySnapshot,
          question: cleaned,
          images: imagesToSend.map((img) => ({ mimeType: img.mimeType, base64: img.base64 })),
          lessonContext: activeLessonContext,
          onChunk: (_delta, accumulated) => {
            if (requestSeqRef.current !== seq) return;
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

        if (requestSeqRef.current !== seq) return;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content: result.text,
                  truncated: result.truncated,
                  truncationReason: result.truncationReason,
                  truncationNote: result.truncated
                    ? getTruncationNote(result.truncationReason, result.errorMessage)
                    : undefined,
                }
              : m
          )
        );
        recordStudyActivity();
      } catch (err) {
        if (requestSeqRef.current !== seq) return;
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
                    ? getTruncationNote(
                        'NETWORK',
                        err instanceof GeminiClientError ? err.message : undefined
                      )
                    : undefined,
                }
              : m
          );
        });
        if (!controller.signal.aborted && !hasReceivedChunk) {
          setErrorMsg(
            err instanceof GeminiClientError
              ? err.message
              : 'Không thể gửi câu hỏi lúc này. Vui lòng thử lại.'
          );
        }
      } finally {
        if (requestSeqRef.current === seq) {
          sendingRef.current = false;
          if (abortRef.current === controller) {
            abortRef.current = null;
          }
          setStreamingMsgId(null);
          setLoading(false);
        }
      }
    },
    [
      activeLessonContext,
      activeSubject,
      clearInputField,
      hasApiKey,
      recordStudyActivity,
      settings.geminiApiKey,
    ]
  );

  const handleContinueReply = useCallback(
    async (entry: SidebarChatEntry, idx: number) => {
      if (loading || sendingRef.current || !hasApiKey) return;
      sendingRef.current = true;
      const seq = ++requestSeqRef.current;

      const currentMessages = messagesRef.current;
      const prevUser =
        entry.sourceQuestion ??
        [...currentMessages.slice(0, idx)].reverse().find((m) => m.role === 'user')?.content ??
        'Tiếp tục giải thích câu hỏi trước đó.';

      const historySnapshot = currentMessages
        .slice(Math.max(0, idx - 6), idx)
        .map((m) => ({ role: m.role, content: m.content }));

      setErrorMsg(null);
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
          subject: activeSubject,
          history: historySnapshot,
          question: prevUser,
          lessonContext: activeLessonContext,
          continueFrom: entry.content,
          onChunk: (_delta, accumulated) => {
            if (requestSeqRef.current !== seq) return;
            setMessages((prev) =>
              prev.map((m) => (m.id === entry.id ? { ...m, content: accumulated } : m))
            );
          },
          signal: controller.signal,
        });

        if (requestSeqRef.current !== seq) return;

        setMessages((prev) =>
          prev.map((m) =>
            m.id === entry.id
              ? {
                  ...m,
                  content: result.text,
                  truncated: result.truncated,
                  truncationReason: result.truncationReason,
                  truncationNote: result.truncated
                    ? getTruncationNote(result.truncationReason, result.errorMessage)
                    : undefined,
                }
              : m
          )
        );
        recordStudyActivity();
      } catch (err) {
        if (requestSeqRef.current !== seq) return;
        if (!controller.signal.aborted) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === entry.id
                ? {
                    ...m,
                    truncated: true,
                    truncationReason: 'NETWORK',
                    truncationNote: getTruncationNote(
                      'NETWORK',
                      err instanceof GeminiClientError ? err.message : undefined
                    ),
                  }
                : m
            )
          );
        }
      } finally {
        if (requestSeqRef.current === seq) {
          sendingRef.current = false;
          if (abortRef.current === controller) {
            abortRef.current = null;
          }
          setStreamingMsgId(null);
          setLoading(false);
        }
      }
    },
    [activeLessonContext, activeSubject, hasApiKey, loading, recordStudyActivity, settings.geminiApiKey]
  );

  useEffect(() => {
    if (isAISidebarOpen && pendingAIPrompt) {
      const prompt = pendingAIPrompt;
      clearPendingAIPrompt();
      if (hasApiKey) {
        void sendQuestion(prompt, false);
      } else {
        setInput(prompt);
      }
    }
  }, [clearPendingAIPrompt, hasApiKey, isAISidebarOpen, pendingAIPrompt, sendQuestion]);

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const handleClearChat = () => {
    requestSeqRef.current += 1;
    sendingRef.current = false;
    abortRef.current?.abort();
    abortRef.current = null;
    for (const msg of messagesRef.current) {
      if (msg.images?.length) revokeAttachedImages(msg.images);
    }
    revokeAttachedImages(pendingImagesRef.current);
    setAttachedImages([]);
    clearInputField();
    setMessages([]);
    setErrorMsg(null);
    setStreamingMsgId(null);
    setLoading(false);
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

  const canSubmit = !loading && !attachingImage && (input.trim().length > 0 || attachedImages.length > 0);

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
                Tính năng xem bài học, Flashcard và tự kiểm tra vẫn hoạt động bình thường. Để hỏi đáp AI hoặc chấm ảnh, hãy dán khóa cá nhân.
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
                  ? `Hỏi nhanh hoặc dán ảnh bài làm về "${activeLessonContext.name}".`
                  : 'Chọn câu gợi ý bên dưới, nhập câu hỏi hoặc dán ảnh chụp đề/bài làm (Ctrl+V).'}
              </p>
              <div className="grid grid-cols-1 gap-2">
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (hasApiKey) {
                        void sendQuestion(item.text, false);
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
            const isStreamingThis = loading && streamingMsgId === msg.id;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[15px] leading-relaxed space-y-2 ${
                    msg.role === 'user'
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-[#E2E8F0]'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <>
                      {msg.images && msg.images.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {msg.images.map((img) => (
                            <img
                              key={img.id}
                              src={img.previewUrl}
                              alt={img.name}
                              className="max-h-40 max-w-full rounded-xl object-contain bg-white/10"
                            />
                          ))}
                        </div>
                      )}
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    </>
                  ) : msg.content ? (
                    <MathMarkdown content={msg.content} isStreaming={isStreamingThis} />
                  ) : (
                    <div className="space-y-2 py-0.5 min-w-[160px]" aria-label="Đang soạn lời giải">
                      <div className="inline-flex items-center gap-2 text-sm text-[#6B7280] dark:text-[#94A3B8]">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#4F46E5]" />
                        <span>Đang trả lời...</span>
                      </div>
                      <div className="space-y-1.5 animate-pulse" aria-hidden="true">
                        <div className="h-2.5 w-4/5 rounded bg-[#E5E7EB] dark:bg-white/10" />
                        <div className="h-2.5 w-3/5 rounded bg-[#E5E7EB] dark:bg-white/10" />
                      </div>
                    </div>
                  )}
                  {msg.role === 'assistant' && msg.truncated && !isStreamingThis && (
                    <div className="mt-2.5 pt-2 border-t border-amber-200/70 dark:border-amber-500/25 flex flex-col gap-2 text-xs text-amber-800 dark:text-amber-200">
                      <span className="inline-flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span>{msg.truncationNote ?? getTruncationNote(msg.truncationReason)}</span>
                      </span>
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => void handleContinueReply(msg, idx)}
                        className="self-start inline-flex items-center gap-1.5 min-h-[32px] px-3 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>Tiếp tục trả lời</span>
                      </button>
                    </div>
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
                  onClick={() => void sendQuestion(item.text, false)}
                  className="px-2.5 min-h-[32px] rounded-lg border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] hover:border-[#4F46E5]/50 text-xs font-medium text-[#374151] dark:text-[#CBD5E1] whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {attachedImages.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {attachedImages.map((img) => (
                <div key={img.id} className="relative">
                  <img
                    src={img.previewUrl}
                    alt={img.name}
                    className="h-14 w-14 rounded-xl object-cover border border-[#E5E7EB] dark:border-white/15 bg-[#F6F7FB] dark:bg-[#0B0F19]"
                  />
                  <button
                    type="button"
                    onClick={() => removeAttachedImage(img.id)}
                    aria-label="Xóa ảnh"
                    className="absolute -top-1.5 -right-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#111827] text-white hover:bg-rose-600 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (isComposingRef.current) return;
              const currentVal = textareaRef.current?.value ?? input;
              void sendQuestion(currentVal);
            }}
            className="flex items-end gap-2"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={loading || attachingImage || attachedImages.length >= MAX_ATTACHED_IMAGES}
              onClick={() => fileInputRef.current?.click()}
              title="Chọn ảnh đề bài hoặc bài làm"
              aria-label="Chọn ảnh đề bài hoặc bài làm"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-[#4B5563] dark:text-[#CBD5E1] hover:border-[#4F46E5]/50 hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
            >
              {attachingImage ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <ImagePlus className="w-4 h-4" />
              )}
            </button>

            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onCompositionStart={() => {
                isComposingRef.current = true;
              }}
              onCompositionEnd={() => {
                isComposingRef.current = false;
              }}
              onPaste={handlePaste}
              onKeyDown={(e) => {
                if (
                  e.key === 'Enter' &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing &&
                  e.keyCode !== 229 &&
                  !isComposingRef.current
                ) {
                  e.preventDefault();
                  const value = e.currentTarget.value;
                  e.currentTarget.value = '';
                  setInput('');
                  void sendQuestion(value);
                }
              }}
              rows={2}
              placeholder="Nhập câu hỏi hoặc dán ảnh (Ctrl+V)..."
              className="flex-1 min-w-0 resize-none rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] px-3 py-2 text-[15px] text-[#111827] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#4F46E5]"
            />
            <button
              type="submit"
              disabled={!canSubmit}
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
