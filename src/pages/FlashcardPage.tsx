import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { useAutoAnimate } from '@formkit/auto-animate/react';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Edit3,
  KeyRound,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS } from '../data';
import { useApp } from '../context/AppContext';
import { GradeLevel, SubjectId } from '../types/knowledge';
import { MathMarkdown, normalizeFormulaLatex } from '../components/MathMarkdown';
import {
  AITheoryFlashcard,
  GeminiClientError,
  generateTheoryFlashcards,
} from '../utils/gemini';
import {
  loadAIFlashcardCache,
  makeAIFlashcardCacheKey,
  saveAIFlashcardCache,
} from '../utils/storage';

type FlashcardMode = 'builtin' | 'custom' | 'ai';
type TheoryKind = 'Công thức' | 'Định nghĩa' | 'Mẹo nhớ' | 'Bẫy lý thuyết';

const THEORY_KINDS: Array<{ id: TheoryKind | 'all'; label: string }> = [
  { id: 'all', label: 'Mọi dạng lý thuyết' },
  { id: 'Công thức', label: 'Công thức' },
  { id: 'Định nghĩa', label: 'Định nghĩa' },
  { id: 'Mẹo nhớ', label: 'Mẹo nhớ' },
  { id: 'Bẫy lý thuyết', label: 'Bẫy lý thuyết' },
];

interface DeckCard {
  id: string;
  subject: SubjectId;
  grade?: GradeLevel;
  deckName: string;
  front: string;
  back: string;
  tag: TheoryKind | 'Thẻ AI' | 'Tự tạo';
  theoryKind?: TheoryKind;
  isCustom?: boolean;
}

function shuffleList<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function FlashcardPage() {
  const {
    topics,
    customFlashcards,
    addCustomFlashcard,
    addManyCustomFlashcards,
    updateCustomFlashcard,
    deleteCustomFlashcard,
    masteredFlashcardIds,
    toggleFlashcardMastered,
    hasApiKey,
    settings,
    derived,
    showToast,
  } = useApp();

  const [mode, setMode] = useState<FlashcardMode>('builtin');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel | 'all'>('all');
  const [theoryFilter, setTheoryFilter] = useState<TheoryKind | 'all'>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  // Thứ tự & trạng thái lật thẻ
  const [shuffledSeed, setShuffledSeed] = useState(0);
  const [queueOrder, setQueueOrder] = useState<string[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [swipeDir, setSwipeDir] = useState<number>(0);

  // Form tự tạo thẻ mới
  const [newSubject, setNewSubject] = useState<SubjectId>('toan');
  const [newDeckName, setNewDeckName] = useState('Bộ thẻ lý thuyết cá nhân');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form AI tạo thẻ lý thuyết
  const [aiSubject, setAiSubject] = useState<SubjectId>('toan');
  const [aiGrade, setAiGrade] = useState<GradeLevel>(9);
  const [aiCount, setAiCount] = useState<number>(5);
  const [aiNotes, setAiNotes] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiCacheVersion, setAiCacheVersion] = useState(0);

  const aiAbortRef = useRef<AbortController | null>(null);
  const prefetchAbortRef = useRef<AbortController | null>(null);
  const prefetchedFocusRef = useRef<Set<string>>(new Set());
  const lastAIFocusRef = useRef<{ subject: SubjectId; grade: GradeLevel; focus: string } | null>(
    null
  );
  const [customListRef] = useAutoAnimate<HTMLDivElement>();

  useEffect(() => {
    return () => {
      aiAbortRef.current?.abort();
      prefetchAbortRef.current?.abort();
    };
  }, []);

  const activeFlashcardCacheKey = makeAIFlashcardCacheKey(aiSubject, aiGrade, aiNotes, aiCount);
  const cachedFlashcardDeck = useMemo(() => {
    if (!aiNotes.trim()) return null;
    const cache = loadAIFlashcardCache<AITheoryFlashcard>();
    return cache[activeFlashcardCacheKey]?.cards ?? null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeFlashcardCacheKey, aiNotes, aiCacheVersion]);

  // Trích xuất 100% LÝ THUYẾT từ kho 4 môn (tuyệt đối không lẫn bài tập/selfCheck dài)
  const builtinCards = useMemo<DeckCard[]>(() => {
    const cards: DeckCard[] = [];
    for (const topic of topics) {
      if (subjectFilter !== 'all' && topic.subject !== subjectFilter) continue;
      if (gradeFilter !== 'all' && topic.grade !== gradeFilter) continue;

      if (topic.definition && topic.definition.trim().length > 4) {
        cards.push({
          id: `bi_d_${topic.id}`,
          subject: topic.subject,
          grade: topic.grade,
          deckName: topic.name,
          front: `Khái niệm cốt lõi của **${topic.name}**?`,
          back: `${topic.definition.trim()}${
            topic.memoryTip && topic.memoryTip.trim().length > 4
              ? `\n\n**Mẹo nhớ:** ${topic.memoryTip.trim()}`
              : ''
          }`,
          tag: 'Định nghĩa',
          theoryKind: 'Định nghĩa',
        });
      }

      if (topic.formulas.length > 0 && topic.formulas[0].trim().length > 2) {
        cards.push({
          id: `bi_f_${topic.id}`,
          subject: topic.subject,
          grade: topic.grade,
          deckName: topic.name,
          front: `Công thức / quy tắc trọng tâm của **${topic.name}**?`,
          back: `${topic.formulas
            .map((f) => normalizeFormulaLatex(f).content)
            .filter(Boolean)
            .join('\n\n')}${
            topic.formulaExplain ? `\n\n${topic.formulaExplain.trim()}` : ''
          }${
            topic.memoryTip && topic.memoryTip.trim().length > 4
              ? `\n\n**Mẹo nhớ:** ${topic.memoryTip.trim()}`
              : ''
          }`,
          tag: 'Công thức',
          theoryKind: 'Công thức',
        });
      }

      if (topic.memoryTip && topic.memoryTip.trim().length > 4) {
        cards.push({
          id: `bi_m_${topic.id}`,
          subject: topic.subject,
          grade: topic.grade,
          deckName: topic.name,
          front: `Mẹo nhớ nhanh chuyên đề **${topic.name}**?`,
          back: topic.memoryTip.trim(),
          tag: 'Mẹo nhớ',
          theoryKind: 'Mẹo nhớ',
        });
      }

      if (topic.examTraps.length > 0 && topic.examTraps[0].trim().length > 4) {
        cards.push({
          id: `bi_t_${topic.id}`,
          subject: topic.subject,
          grade: topic.grade,
          deckName: topic.name,
          front: `Bẫy lý thuyết cần tránh ở **${topic.name}**?`,
          back: topic.examTraps.slice(0, 2).join('\n\n'),
          tag: 'Bẫy lý thuyết',
          theoryKind: 'Bẫy lý thuyết',
        });
      }
    }

    if (theoryFilter === 'all') return cards;
    return cards.filter((c) => c.theoryKind === theoryFilter);
  }, [topics, subjectFilter, gradeFilter, theoryFilter]);

  const customDeckCards = useMemo<DeckCard[]>(() => {
    return customFlashcards
      .filter((c) => subjectFilter === 'all' || c.subject === subjectFilter)
      .map((c) => ({
        id: c.id,
        subject: c.subject,
        grade: c.grade,
        deckName: c.deckName || 'Bộ thẻ cá nhân',
        front: c.front,
        back: c.back,
        tag: c.source === 'ai' ? 'Thẻ AI' : 'Tự tạo',
        isCustom: true,
      }));
  }, [customFlashcards, subjectFilter]);

  const activeSourceCards = useMemo(() => {
    const base = mode === 'custom' ? customDeckCards : builtinCards;
    const filtered = onlyUnmastered
      ? base.filter((card) => !masteredFlashcardIds.includes(card.id))
      : base;

    const ordered =
      shuffledSeed > 0 && queueOrder.length === 0 ? shuffleList(filtered) : filtered;

    if (queueOrder.length === 0) return ordered;
    const map = new Map(filtered.map((c) => [c.id, c]));
    const result: DeckCard[] = [];
    for (const id of queueOrder) {
      const card = map.get(id);
      if (card) {
        result.push(card);
        map.delete(id);
      }
    }
    map.forEach((c) => result.push(c));
    return result;
  }, [mode, customDeckCards, builtinCards, onlyUnmastered, masteredFlashcardIds, queueOrder, shuffledSeed]);

  const currentCard = activeSourceCards[0] ?? null;
  const totalInSource = (mode === 'custom' ? customDeckCards : builtinCards).length;
  const masteredInSource = (mode === 'custom' ? customDeckCards : builtinCards).filter((c) =>
    masteredFlashcardIds.includes(c.id)
  ).length;
  const progressRatio = totalInSource > 0 ? masteredInSource / totalInSource : 0;
  const progressPercent = Math.round(progressRatio * 100);

  const handleShuffle = () => {
    const shuffled = shuffleList(activeSourceCards).map((c) => c.id);
    setQueueOrder(shuffled);
    setShuffledSeed((s) => s + 1);
    setIsFlipped(false);
    showToast('Đã trộn ngẫu nhiên bộ thẻ.', 'info');
  };

  const advanceCard = (known: boolean) => {
    if (!currentCard) return;
    setSwipeDir(known ? 1 : -1);
    setIsFlipped(false);

    if (known) {
      toggleFlashcardMastered(currentCard.id, true);
      if (masteredInSource + 1 === totalInSource && totalInSource > 0) {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      }
    } else {
      toggleFlashcardMastered(currentCard.id, false);
    }

    const restIds = activeSourceCards.slice(1).map((c) => c.id);
    const nextOrder = [...restIds, currentCard.id];
    window.setTimeout(() => {
      setQueueOrder(nextOrder);
      setSwipeDir(0);
    }, 140);
  };

  const handleSaveCustomCard = (event: FormEvent) => {
    event.preventDefault();
    const f = newFront.trim();
    const b = newBack.trim();
    if (!f || !b) {
      showToast('Vui lòng nhập đầy đủ mặt trước và mặt sau.', 'error');
      return;
    }
    if (editingId) {
      updateCustomFlashcard(editingId, {
        subject: newSubject,
        deckName: newDeckName.trim() || 'Bộ thẻ lý thuyết cá nhân',
        front: f,
        back: b,
      });
      setEditingId(null);
    } else {
      addCustomFlashcard({
        subject: newSubject,
        deckName: newDeckName.trim() || 'Bộ thẻ lý thuyết cá nhân',
        front: f,
        back: b,
        source: 'manual',
      });
    }
    setNewFront('');
    setNewBack('');
  };

  const handleStartEdit = (card: DeckCard) => {
    setEditingId(card.id);
    setNewSubject(card.subject);
    setNewDeckName(card.deckName);
    setNewFront(card.front);
    setNewBack(card.back);
  };

  const saveFlashcardsToState = (
    cards: AITheoryFlashcard[],
    subject: SubjectId,
    grade: GradeLevel,
    focus: string
  ) => {
    addManyCustomFlashcards(
      cards.map((item) => ({
        deckName: (item.deckName || focus).slice(0, 36),
        subject,
        grade,
        front: item.front,
        back: item.memoryTip ? `${item.back}\n\n**Mẹo nhớ:** ${item.memoryTip}` : item.back,
        source: 'ai',
      }))
    );
  };

  const buildLocalTheoryFallback = (
    subject: SubjectId,
    grade: GradeLevel,
    count: number
  ): AITheoryFlashcard[] => {
    const out: AITheoryFlashcard[] = [];
    for (const t of topics) {
      if (t.subject !== subject) continue;
      if (t.grade !== grade && out.length >= count) continue;
      if (t.definition?.trim()) {
        out.push({
          deckName: `${SUBJECTS[subject].shortName} ${t.grade} · Có sẵn`,
          front: `Khái niệm **${t.name}**?`,
          back: t.definition.trim(),
          memoryTip: t.memoryTip?.trim() ?? '',
        });
      }
      if (out.length >= count) break;
    }
    return out.slice(0, count);
  };

  // Prefetch ngầm thêm 5 thẻ khi người dùng lật gần hết bộ thẻ AI tự tạo
  useEffect(() => {
    if (mode !== 'custom' || !hasApiKey || !lastAIFocusRef.current) return;
    if (activeSourceCards.length > 3) return;
    const last = lastAIFocusRef.current;
    const prefetchKey = `${last.subject}__${last.grade}__${last.focus.toLowerCase()}`;
    if (prefetchedFocusRef.current.has(prefetchKey)) return;
    prefetchedFocusRef.current.add(prefetchKey);

    prefetchAbortRef.current?.abort();
    const controller = new AbortController();
    prefetchAbortRef.current = controller;

    void generateTheoryFlashcards({
      apiKey: settings.geminiApiKey,
      subject: last.subject,
      grade: last.grade,
      topicFocus: last.focus,
      count: 5,
      avoidFronts: customFlashcards.slice(0, 10).map((c) => c.front),
      signal: controller.signal,
    })
      .then((cards) => {
        if (!controller.signal.aborted && cards.length > 0) {
          saveFlashcardsToState(cards, last.subject, last.grade, last.focus);
        }
      })
      .catch(() => {
        // Bỏ qua lặng lẽ nếu API bận khi tải ngầm
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, activeSourceCards.length, hasApiKey]);

  const handleGenerateWithAI = async (event?: FormEvent, forceNew = false) => {
    if (event) event.preventDefault();
    setAiError('');
    const focus = aiNotes.trim();
    if (!focus) {
      setAiError('Hãy nhập tên chủ đề lý thuyết, công thức hoặc từ vựng cần tạo thẻ.');
      return;
    }

    const cacheKey = makeAIFlashcardCacheKey(aiSubject, aiGrade, focus, aiCount);

    // Trả kết quả tức thì từ localStorage cache nếu đã có
    if (!forceNew && cachedFlashcardDeck && cachedFlashcardDeck.length > 0) {
      saveFlashcardsToState(cachedFlashcardDeck, aiSubject, aiGrade, focus);
      lastAIFocusRef.current = { subject: aiSubject, grade: aiGrade, focus };
      setMode('custom');
      setSubjectFilter(aiSubject);
      setQueueOrder([]);
      setIsFlipped(false);
      showToast(`Đã nạp nhanh ${cachedFlashcardDeck.length} thẻ từ bộ nhớ đệm.`, 'info');
      return;
    }

    if (!hasApiKey) {
      setAiError('Bạn chưa nhập khóa Gemini API. Vào Cài đặt để cấu hình hoặc dùng Bộ thẻ có sẵn.');
      return;
    }

    aiAbortRef.current?.abort();
    const controller = new AbortController();
    aiAbortRef.current = controller;

    setAiLoading(true);
    try {
      const cards = await generateTheoryFlashcards({
        apiKey: settings.geminiApiKey,
        subject: aiSubject,
        grade: aiGrade,
        topicFocus: focus,
        count: aiCount,
        signal: controller.signal,
      });

      if (cards.length === 0) {
        setAiError('AI chưa trả về thẻ nào. Bạn thử diễn đạt chủ đề rõ hơn nhé.');
      } else {
        const cache = loadAIFlashcardCache<AITheoryFlashcard>();
        cache[cacheKey] = {
          key: cacheKey,
          createdAt: new Date().toISOString(),
          cards,
        };
        saveAIFlashcardCache(cache);
        setAiCacheVersion((v) => v + 1);

        saveFlashcardsToState(cards, aiSubject, aiGrade, focus);
        lastAIFocusRef.current = { subject: aiSubject, grade: aiGrade, focus };
        confetti({ particleCount: 55, spread: 60, origin: { y: 0.65 } });
        setAiNotes('');
        setMode('custom');
        setSubjectFilter(aiSubject);
        setQueueOrder([]);
        setIsFlipped(false);
        showToast(`Đã tạo ${cards.length} thẻ lý thuyết mới.`, 'success');
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      const isKeyErr =
        error instanceof GeminiClientError &&
        (error.status === 401 || error.status === 403 || /API Key/i.test(error.message));
      if (isKeyErr) {
        setAiError(error.message);
        return;
      }
      // Fallback sang kho thẻ có sẵn khi gặp 429/503/timeout
      const fallbackCards = buildLocalTheoryFallback(aiSubject, aiGrade, aiCount);
      if (fallbackCards.length > 0) {
        saveFlashcardsToState(fallbackCards, aiSubject, aiGrade, focus);
        setMode('custom');
        setSubjectFilter(aiSubject);
        setQueueOrder([]);
        setIsFlipped(false);
        showToast(
          `AI đang bận, đã bổ sung ${fallbackCards.length} thẻ lý thuyết từ kho có sẵn.`,
          'info'
        );
      } else {
        setAiError(
          error instanceof GeminiClientError
            ? error.message
            : error instanceof Error
            ? error.message
            : 'Không thể kết nối AI lúc này.'
        );
      }
    } finally {
      if (aiAbortRef.current === controller) {
        setAiLoading(false);
        aiAbortRef.current = null;
      }
    }
  };

  return (
    <div className="space-y-5">
      {/* Tiêu đề & chuyển 3 chế độ */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white flex items-center gap-2.5">
            <Layers className="w-7 h-7 text-[#0D9488]" />
            <span>Flashcard Lý thuyết</span>
          </h1>
          <p className="mt-1 text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Khái niệm, công thức, mẹo nhớ và bẫy lý thuyết ngắn gọn — không lẫn bài tập dài.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 self-start sm:self-auto">
          {(
            [
              { id: 'builtin', label: 'Có sẵn' },
              { id: 'custom', label: 'Tự tạo' },
              { id: 'ai', label: 'AI lý thuyết' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                setQueueOrder([]);
                setIsFlipped(false);
              }}
              className={`min-h-[38px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                mode === tab.id
                  ? 'bg-[#4F46E5] text-white'
                  : 'text-[#4B5563] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bộ lọc Môn / Lớp / Loại lý thuyết / Chưa thuộc */}
      {mode !== 'ai' && (
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSubjectFilter('all');
                setQueueOrder([]);
                setIsFlipped(false);
              }}
              className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                subjectFilter === 'all'
                  ? 'bg-[#111827] text-white dark:bg-white dark:text-[#0B0F19]'
                  : 'bg-[#F3F4F6] dark:bg-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
              }`}
            >
              Tất cả môn
            </button>
            {SUBJECT_LIST.map((sid) => {
              const active = subjectFilter === sid;
              return (
                <button
                  key={sid}
                  type="button"
                  onClick={() => {
                    setSubjectFilter(sid);
                    setQueueOrder([]);
                    setIsFlipped(false);
                  }}
                  style={active ? { backgroundColor: SUBJECTS[sid].color } : undefined}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-[#F3F4F6] dark:bg-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
                  }`}
                >
                  {SUBJECTS[sid].shortName}
                </button>
              );
            })}
          </div>

          {mode === 'builtin' && (
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E5E7EB] dark:border-white/10">
              {THEORY_KINDS.map((kind) => (
                <button
                  key={kind.id}
                  type="button"
                  onClick={() => {
                    setTheoryFilter(kind.id);
                    setQueueOrder([]);
                    setIsFlipped(false);
                  }}
                  className={`min-h-[32px] px-2.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                    theoryFilter === kind.id
                      ? 'bg-[#0D9488] text-white'
                      : 'bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
                  }`}
                >
                  {kind.label}
                </button>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E5E7EB] dark:border-white/10">
            {mode === 'builtin' ? (
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 6, 7, 8, 9] as const).map((g) => (
                  <button
                    key={String(g)}
                    type="button"
                    onClick={() => {
                      setGradeFilter(g);
                      setQueueOrder([]);
                      setIsFlipped(false);
                    }}
                    className={`min-h-[32px] px-2.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      gradeFilter === g
                        ? 'bg-[#4F46E5] text-white'
                        : 'border border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
                    }`}
                  >
                    {g === 'all' ? 'Cả 4 lớp' : `Lớp ${g}`}
                  </button>
                ))}
              </div>
            ) : (
              <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                Đang hiển thị {customDeckCards.length} thẻ tự tạo / AI lý thuyết
              </span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setOnlyUnmastered((v) => !v);
                  setQueueOrder([]);
                  setIsFlipped(false);
                }}
                className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  onlyUnmastered
                    ? 'border-[#0D9488] bg-[#0D9488]/10 text-[#0D9488] dark:text-teal-300'
                    : 'border-[#E5E7EB] dark:border-white/10 text-[#4B5563] dark:text-[#CBD5E1]'
                }`}
              >
                {onlyUnmastered ? 'Đang lọc chưa thuộc' : 'Chỉ học chưa thuộc'}
              </button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 min-h-[34px] px-3 rounded-lg text-xs font-semibold border border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-[#F1F5F9] cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>Trộn thẻ</span>
              </motion.button>
            </div>
          </div>

          {/* Thanh tiến độ GPU-accelerated (scaleX) */}
          <div className="flex items-center gap-3 text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
            <div className="flex-1 h-2 rounded-full bg-[#EEF2FF] dark:bg-white/10 overflow-hidden">
              <div
                className="h-full w-full rounded-full bg-[#0D9488] origin-left transition-transform duration-300 ease-out will-change-transform"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
            <span>
              Đã thuộc {masteredInSource}/{totalInSource} ({progressPercent}%)
            </span>
          </div>
        </div>
      )}

      {/* KHU VỰC LẬT THẺ 3D & VUỐT */}
      {mode !== 'ai' && (
        <section className="flex flex-col items-center gap-4">
          {currentCard ? (
            <>
              <div className="w-full max-w-2xl perspective-1000">
                <motion.div
                  key={currentCard.id}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 95) {
                      advanceCard(true);
                    } else if (info.offset.x < -95) {
                      advanceCard(false);
                    }
                  }}
                  initial={{ opacity: 0, scale: 0.97, x: swipeDir * -22 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="cursor-grab active:cursor-grabbing touch-pan-y will-change-[transform,opacity]"
                >
                  <motion.div
                    onClick={() => setIsFlipped((f) => !f)}
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 250, damping: 24 }}
                    className="relative w-full min-h-[260px] sm:min-h-[300px] preserve-3d cursor-pointer will-change-transform"
                  >
                    {/* Mặt trước */}
                    <div className="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/15 shadow-sm p-6 sm:p-8 flex flex-col justify-between">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className="font-semibold px-2.5 py-1 rounded-full bg-[#F3F4F6] dark:bg-white/10"
                          style={{ color: SUBJECTS[currentCard.subject].color }}
                        >
                          {SUBJECTS[currentCard.subject].shortName}
                          {currentCard.grade ? ` · Lớp ${currentCard.grade}` : ''}
                        </span>
                        <span className="text-[#6B7280] dark:text-[#94A3B8] font-medium inline-flex items-center gap-1.5">
                          {derived.equippedStickerMeta.previewValue && (
                            <span className="text-base leading-none" aria-hidden="true">
                              {derived.equippedStickerMeta.previewValue}
                            </span>
                          )}
                          <span>{currentCard.tag}</span>
                        </span>
                      </div>

                      <div className="my-4 text-center text-base sm:text-xl font-semibold text-[#111827] dark:text-white leading-relaxed">
                        <MathMarkdown content={currentCard.front} compact />
                      </div>

                      <div className="text-center text-xs text-[#6B7280] dark:text-[#94A3B8]">
                        Chạm để lật xem lý thuyết · Vuốt phải nếu đã thuộc
                      </div>
                    </div>

                    {/* Mặt sau */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-[#EEF2FF] via-white to-[#F0FDFA] dark:from-[#1E293B] dark:via-[#131A2A] dark:to-[#0F172A] border border-[#4F46E5]/30 shadow-sm p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                      <div className="flex items-center justify-between text-xs gap-2">
                        <span className="font-semibold text-[#0D9488] dark:text-teal-400 truncate">
                          {currentCard.tag} · {currentCard.deckName}
                        </span>
                        {masteredFlashcardIds.includes(currentCard.id) && (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold shrink-0">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Đã thuộc</span>
                          </span>
                        )}
                      </div>

                      <div className="my-3 text-sm sm:text-base text-[#111827] dark:text-[#F1F5F9] leading-relaxed">
                        <MathMarkdown content={currentCard.back} />
                      </div>

                      <div className="text-center text-xs text-[#6B7280] dark:text-[#94A3B8]">
                        Chạm để quay lại mặt trước
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => advanceCard(false)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-4 sm:px-5 rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 text-sm font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Cần ôn lại</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setIsFlipped((f) => !f)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-4 sm:px-5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-white dark:bg-[#131A2A] text-[#111827] dark:text-white text-sm font-semibold cursor-pointer"
                >
                  <span>{isFlipped ? 'Mặt trước' : 'Lật thẻ'}</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => advanceCard(true)}
                  className="inline-flex items-center gap-2 min-h-[46px] px-4 sm:px-5 rounded-xl bg-[#0D9488] hover:bg-teal-700 text-white text-sm font-semibold cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Đã thuộc (+3đ)</span>
                </motion.button>
              </div>
            </>
          ) : (
            <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-8 text-center space-y-3">
              <p className="text-base font-semibold text-[#111827] dark:text-white">
                {onlyUnmastered
                  ? 'Tuyệt vời! Bạn đã thuộc hết thẻ trong bộ lọc này.'
                  : mode === 'custom'
                  ? 'Chưa có thẻ tự tạo nào. Hãy thêm thẻ đầu tiên bên dưới nhé!'
                  : 'Không có thẻ lý thuyết khớp bộ lọc hiện tại.'}
              </p>
              {onlyUnmastered && (
                <button
                  type="button"
                  onClick={() => setOnlyUnmastered(false)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#4F46E5] text-white text-sm font-medium cursor-pointer"
                >
                  Hiện lại tất cả thẻ
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {/* CHẾ ĐỘ 2: TỰ TẠO THẺ */}
      {mode === 'custom' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <form
            onSubmit={handleSaveCustomCard}
            className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-4"
          >
            <h2 className="text-base font-bold text-[#111827] dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-[#4F46E5]" />
              <span>{editingId ? 'Sửa thẻ lý thuyết' : 'Thêm thẻ lý thuyết mới'}</span>
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                <span>Môn học</span>
                <select
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value as SubjectId)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
                >
                  {SUBJECT_LIST.map((sid) => (
                    <option key={sid} value={sid}>
                      {SUBJECTS[sid].shortName}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                <span>Tên bộ thẻ</span>
                <input
                  value={newDeckName}
                  onChange={(e) => setNewDeckName(e.target.value)}
                  placeholder="Ví dụ: Công thức Hình 9"
                  className="w-full min-h-[42px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
                />
              </label>
            </div>

            <label className="block space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              <span>Mặt trước (tên khái niệm / công thức cần nhớ)</span>
              <textarea
                rows={2}
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="Ví dụ: Hệ thức Vi-ét cho $ax^2 + bx + c = 0$?"
                className="w-full p-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
              />
            </label>

            <label className="block space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              <span>Mặt sau (định nghĩa / công thức / mẹo nhớ)</span>
              <textarea
                rows={3}
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="Ví dụ: $S = x_1 + x_2 = -\frac{b}{a}$; $P = x_1x_2 = \frac{c}{a}$"
                className="w-full p-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
              />
            </label>

            <div className="flex items-center gap-2">
              <motion.button
                type="submit"
                whileTap={{ scale: 0.96 }}
                className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-semibold cursor-pointer"
              >
                {editingId ? 'Lưu cập nhật' : 'Thêm vào bộ thẻ'}
              </motion.button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setNewFront('');
                    setNewBack('');
                  }}
                  className="min-h-[44px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium cursor-pointer"
                >
                  Hủy
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-base font-bold text-[#111827] dark:text-white">
              Danh sách thẻ cá nhân ({customDeckCards.length})
            </h2>
            <div ref={customListRef} className="space-y-2.5">
              {customDeckCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                      <span
                        className="font-semibold"
                        style={{ color: SUBJECTS[card.subject].color }}
                      >
                        {SUBJECTS[card.subject].shortName}
                      </span>
                      <span>·</span>
                      <span className="truncate">{card.deckName}</span>
                      <span>·</span>
                      <span>{card.tag}</span>
                    </div>
                    <div className="text-sm font-semibold text-[#111827] dark:text-white">
                      <MathMarkdown content={card.front} />
                    </div>
                    <div className="text-xs text-[#4B5563] dark:text-[#CBD5E1]">
                      <MathMarkdown content={card.back} />
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleStartEdit(card)}
                      aria-label="Sửa thẻ"
                      className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-[#4B5563] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteCustomFlashcard(card.id)}
                      aria-label="Xóa thẻ"
                      className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {customDeckCards.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#D1D5DB] dark:border-white/15 p-6 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
                  Chưa có thẻ nào. Bạn có thể tự thêm bên trái hoặc chuyển sang mục AI lý thuyết.
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CHẾ ĐỘ 3: AI TẠO BỘ THẺ LÝ THUYẾT */}
      {mode === 'ai' && (
        <section className="max-w-2xl mx-auto">
          <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-6 space-y-5">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-[#111827] dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#4F46E5]" />
                <span>AI tạo bộ thẻ lý thuyết</span>
              </h2>
              <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
                Chỉ sinh thẻ khái niệm, công thức, từ vựng và cấu trúc ngữ pháp kèm mẹo nhớ nhanh (không sinh bài tập dài).
              </p>
            </div>

            {!hasApiKey && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 text-sm text-amber-800 dark:text-amber-200">
                  <KeyRound className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    Bạn chưa cấu hình khóa Gemini AI cá nhân. Hãy thêm khóa trong Cài đặt hoặc dùng ngay Bộ thẻ có sẵn!
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to="/settings"
                    className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold whitespace-nowrap"
                  >
                    Cài đặt khóa
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMode('builtin')}
                    className="px-3.5 py-2 rounded-lg border border-amber-300 dark:border-amber-500/40 text-amber-800 dark:text-amber-200 text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    Dùng thẻ có sẵn
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleGenerateWithAI} className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                  <span>Môn học</span>
                  <select
                    value={aiSubject}
                    onChange={(e) => setAiSubject(e.target.value as SubjectId)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
                  >
                    {SUBJECT_LIST.map((sid) => (
                      <option key={sid} value={sid}>
                        {SUBJECTS[sid].shortName}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                  <span>Khối lớp</span>
                  <select
                    value={aiGrade}
                    onChange={(e) => setAiGrade(Number(e.target.value) as GradeLevel)}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
                  >
                    {[6, 7, 8, 9].map((g) => (
                      <option key={g} value={g}>
                        Lớp {g}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                  <span>Số lượng thẻ</span>
                  <select
                    value={aiCount}
                    onChange={(e) => setAiCount(Number(e.target.value))}
                    className="w-full min-h-[42px] px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
                  >
                    {[4, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} thẻ
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1 text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                <span>Chủ đề lý thuyết, công thức hoặc từ vựng</span>
                <textarea
                  rows={4}
                  value={aiNotes}
                  onChange={(e) => setAiNotes(e.target.value)}
                  placeholder="Ví dụ: Công thức Vi-ét & điều kiện có nghiệm, 4 dấu hiệu tứ giác nội tiếp, cấu trúc câu điều kiện loại 1-2-3..."
                  className="w-full p-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white"
                />
              </label>

              <AnimatePresence>
                {aiError && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    {aiError}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2">
                {cachedFlashcardDeck && !aiLoading && (
                  <button
                    type="button"
                    onClick={() => void handleGenerateWithAI(undefined, true)}
                    className="min-h-[44px] px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-[#E2E8F0] hover:border-[#4F46E5]/60 inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Sinh bộ mới</span>
                  </button>
                )}
                <motion.button
                  type="submit"
                  disabled={aiLoading}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 min-h-[44px] px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  {aiLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Đang tạo thẻ lý thuyết...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>{cachedFlashcardDeck ? 'Nạp bộ đã lưu' : 'Tạo bộ thẻ lý thuyết'}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </div>
        </section>
      )}
    </div>
  );
}
