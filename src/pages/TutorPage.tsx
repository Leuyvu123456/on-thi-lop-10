import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  BookOpen,
  BookmarkPlus,
  ImagePlus,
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
import {
  AttachedImage,
  MAX_ATTACHED_IMAGES,
  compressImageFile,
  extractClipboardImages,
  revokeAttachedImage,
  revokeAttachedImages,
} from '../utils/imageAttach';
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
  images?: AttachedImage[];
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
  const [attachedImages, setAttachedImages] = useState<AttachedImage[]>([]);
  const [attachingImage, setAttachingImage] = useState(false);
  const [loading, setLoading] = useState(false);
  const [streamingMsgId, setStreamingMsgId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sendingRef = useRef(false);
  const requestSeqRef = useRef(0);
  const isComposingRef = useRef(false);
  const abortRef = useRef<AbortController | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<ChatEntry[]>([]);
  const pendingImagesRef = useRef<AttachedImage[]>([]);

  messagesRef.current = messages;
  pendingImagesRef.current = attachedImages;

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
      requestSeqRef.current += 1;
      abortRef.current?.abort();
      revokeAttachedImages(pendingImagesRef.current);
      for (const msg of messagesRef.current) {
        if (msg.images?.length) revokeAttachedImages(msg.images);
      }
    };
  }, []);

  const clearInputField = useCallback(() => {
    setDraft('');
    if (textareaRef.current) {
      textareaRef.current.value = '';
    }
  }, []);

  const attachFiles = useCallback(async (files: File[]) => {
    if (files.length === 0) return;
    const remaining = MAX_ATTACHED_IMAGES - pendingImagesRef.current.length;
    if (remaining <= 0) {
      setError(`Chỉ đính kèm tối đa ${MAX_ATTACHED_IMAGES} ảnh mỗi lần gửi.`);
      return;
    }

    const slice = files.slice(0, remaining);
    setAttachingImage(true);
    setError(null);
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
      setError(err instanceof Error ? err.message : 'Không xử lý được ảnh đã chọn.');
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

  const recentWrongNotes = wrongNotes.slice(0, 2);

  const sendQuestion = async (
    text: string,
    options?: { overrideWrongNote?: WrongNote | null; useAttachedImages?: boolean }
  ) => {
    const cleaned = text.trim();
    const shouldAttach = options?.useAttachedImages !== false;
    const imagesToSend = shouldAttach ? [...pendingImagesRef.current] : [];

    if ((!cleaned && imagesToSend.length === 0) || sendingRef.current) return;

    if (!hasApiKey) {
      setError('Chưa có Gemini API Key. Hãy dán khóa cá nhân trong mục Cài đặt để hỏi Gia sư AI.');
      return;
    }

    const displayQuestion =
      cleaned || 'Chấm và sửa lỗi trình bày ảnh này theo thang điểm thi vào 10.';

    sendingRef.current = true;
    const seq = ++requestSeqRef.current;
    const activeWrong =
      options?.overrideWrongNote !== undefined ? options.overrideWrongNote : selectedWrongNote;
    const targetSubject = activeWrong?.subject ?? subject;

    // Xóa sạch ô nhập & danh sách ảnh chờ ngay khi gửi để tránh giữ chữ cuối khi gõ tiếng Việt
    clearInputField();
    if (shouldAttach && imagesToSend.length > 0) {
      setAttachedImages([]);
    }
    setError(null);

    const stamp = Date.now();
    const assistantId = `a_${stamp}_${seq}`;
    const userMsg: ChatEntry = {
      id: `u_${stamp}_${seq}`,
      role: 'user',
      content: displayQuestion,
      subject: targetSubject,
      images: imagesToSend.length > 0 ? imagesToSend : undefined,
    };
    const placeholderMsg: ChatEntry = {
      id: assistantId,
      role: 'assistant',
      content: '',
      subject: targetSubject,
      sourceQuestion: displayQuestion,
    };

    const historyWindow = messagesRef.current
      .slice(-6)
      .map((m) => ({ role: m.role, content: m.content }));

    setMessages((prev) => [...prev, userMsg, placeholderMsg]);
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
        images: imagesToSend.map((img) => ({ mimeType: img.mimeType, base64: img.base64 })),
        lessonContext: activeLessonContext,
        wrongQuestionContext: activeWrong ? noteToContext(activeWrong) : null,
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
                  ? getTruncationMessage(result.truncationReason, result.errorMessage)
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
      if (requestSeqRef.current === seq) {
        sendingRef.current = false;
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setStreamingMsgId(null);
        setLoading(false);
      }
    }
  };

  const handleContinueReply = async (entry: ChatEntry, idx: number) => {
    if (loading || sendingRef.current || !hasApiKey) return;
    sendingRef.current = true;
    const seq = ++requestSeqRef.current;

    const currentMessages = messagesRef.current;
    const prevUser =
      entry.sourceQuestion ??
      [...currentMessages.slice(0, idx)].reverse().find((m) => m.role === 'user')?.content ??
      'Tiếp tục giải thích câu hỏi trước đó.';

    const historyWindow = currentMessages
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
                  ? getTruncationMessage(result.truncationReason, result.errorMessage)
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
      if (requestSeqRef.current === seq) {
        sendingRef.current = false;
        if (abortRef.current === controller) {
          abortRef.current = null;
        }
        setStreamingMsgId(null);
        setLoading(false);
      }
    }
  };

  const handleStop = () => {
    abortRef.current?.abort();
  };

  const handleAskWrongNote = (note: WrongNote) => {
    setSelectedWrongNote(note);
    setSubject(note.subject);
    void sendQuestion(
      `Mình làm sai câu này, hãy phân tích lỗi nhầm lẫn và hướng dẫn cách làm chuẩn:\n"${note.question}"`,
      { overrideWrongNote: note, useAttachedImages: false }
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
    setError(null);
    setStreamingMsgId(null);
    setLoading(false);
  };

  const canSubmit = !loading && !attachingImage && (draft.trim().length > 0 || attachedImages.length > 0);

  return (
    <div className="space-y-3.5 flex flex-col h-[calc(100vh-8.5rem)] lg:h-[calc(100vh-5.5rem)] min-h-[540px]">
      {/* Đầu trang + nút reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
            Gia sư AI
          </h1>
          <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Hỏi bài 3 bước hoặc dán/chọn ảnh đề và bài làm để chấm theo thang điểm thi lớp 10.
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
                  Gõ đề bài, nhấn Ctrl/Cmd+V dán ảnh chụp bài làm hoặc chọn ảnh từ máy để AI chấm &amp; sửa.
                </p>
              </div>

              <div className="w-full space-y-2">
                {STARTER_PROMPTS[subject].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendQuestion(prompt, { useAttachedImages: false })}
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
                      <>
                        {msg.images && msg.images.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {msg.images.map((img) => (
                              <img
                                key={img.id}
                                src={img.previewUrl}
                                alt={img.name}
                                className="max-h-48 max-w-full rounded-xl object-contain bg-white/10"
                              />
                            ))}
                          </div>
                        )}
                        <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      </>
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
                onClick={() => void sendQuestion(chip.prompt, { useAttachedImages: false })}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] hover:border-[#4F46E5]/60 hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] disabled:opacity-50 text-xs font-medium text-[#374151] dark:text-[#CBD5E1] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3 text-[#4F46E5] dark:text-[#818CF8]" />
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Xem trước ảnh đính kèm */}
        {attachedImages.length > 0 && (
          <div className="px-3 sm:px-4 pt-2 bg-[#FAFBFD] dark:bg-[#0F1523] flex flex-wrap gap-2">
            {attachedImages.map((img) => (
              <div key={img.id} className="relative group">
                <img
                  src={img.previewUrl}
                  alt={img.name}
                  className="h-16 w-16 rounded-xl object-cover border border-[#E5E7EB] dark:border-white/15 bg-white dark:bg-[#131A2A]"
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

        {/* Thanh nhập câu hỏi */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (isComposingRef.current) return;
            const currentVal = textareaRef.current?.value ?? draft;
            void sendQuestion(currentVal);
          }}
          className="p-3 sm:p-4 bg-[#FAFBFD] dark:bg-[#0F1523] flex items-end gap-2"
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
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] text-[#4B5563] dark:text-[#CBD5E1] hover:border-[#4F46E5]/60 hover:text-[#4F46E5] dark:hover:text-[#A5B4FC] disabled:opacity-40 transition-colors shrink-0 cursor-pointer"
          >
            {attachingImage ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <ImagePlus className="w-4 h-4" />
            )}
          </button>

          <textarea
            ref={textareaRef}
            rows={1}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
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
                setDraft('');
                void sendQuestion(value);
              }
            }}
            placeholder={`Hỏi bài môn ${SUBJECTS[subject].shortName} hoặc dán ảnh (Ctrl+V)...`}
            className="flex-1 min-h-[44px] max-h-32 px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] text-sm text-[#111827] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#4F46E5] resize-none"
          />

          {loading ? (
            <button
              type="button"
              onClick={handleStop}
              aria-label="Dừng tạo"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-rose-200 dark:border-rose-500/40 bg-white dark:bg-[#131A2A] text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>Dừng tạo</span>
            </button>
          ) : (
            <button
              type="submit"
              disabled={!canSubmit}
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
