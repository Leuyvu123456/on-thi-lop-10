import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Atom,
  BookOpen,
  BookText,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Dna,
  FlaskConical,
  Languages,
  LineChart,
  MessageCircle,
  PenTool,
  Search,
  Shapes,
  Sigma,
  Star,
  Volume2,
  X,
  type LucideIcon,
} from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS, filterTopics, getDisplayGroup } from '../data';
import { useApp } from '../context/AppContext';
import { GradeLevel, NormalizedTopic, SubjectId } from '../types/knowledge';

const GRADES_DESC: GradeLevel[] = [9, 8, 7, 6];

interface GroupVisual {
  icon: LucideIcon;
  color: string;
  softBg: string;
}

const GROUP_VISUALS: Record<string, GroupVisual> = {
  // KHTN
  'vat-li': {
    icon: Atom,
    color: '#2563EB',
    softBg: 'bg-blue-50 dark:bg-blue-500/10',
  },
  'hoa-hoc': {
    icon: FlaskConical,
    color: '#7C3AED',
    softBg: 'bg-violet-50 dark:bg-violet-500/10',
  },
  'sinh-hoc': {
    icon: Dna,
    color: '#059669',
    softBg: 'bg-emerald-50 dark:bg-emerald-500/10',
  },
  // Toán
  'dai-so': {
    icon: Sigma,
    color: '#2563EB',
    softBg: 'bg-blue-50 dark:bg-blue-500/10',
  },
  'hinh-hoc': {
    icon: Shapes,
    color: '#4F46E5',
    softBg: 'bg-indigo-50 dark:bg-indigo-500/10',
  },
  'so-hoc': {
    icon: Calculator,
    color: '#0284C7',
    softBg: 'bg-sky-50 dark:bg-sky-500/10',
  },
  'thong-ke': {
    icon: LineChart,
    color: '#0D9488',
    softBg: 'bg-teal-50 dark:bg-teal-500/10',
  },
  // Ngữ văn
  'doc-hieu': {
    icon: BookOpen,
    color: '#E11D48',
    softBg: 'bg-rose-50 dark:bg-rose-500/10',
  },
  'tieng-viet': {
    icon: BookText,
    color: '#DB2777',
    softBg: 'bg-pink-50 dark:bg-pink-500/10',
  },
  'ky-nang-viet': {
    icon: PenTool,
    color: '#C026D3',
    softBg: 'bg-fuchsia-50 dark:bg-fuchsia-500/10',
  },
  // Tiếng Anh
  'ngu-am': {
    icon: Volume2,
    color: '#0D9488',
    softBg: 'bg-teal-50 dark:bg-teal-500/10',
  },
  'ngu-phap': {
    icon: Languages,
    color: '#0891B2',
    softBg: 'bg-cyan-50 dark:bg-cyan-500/10',
  },
  'tu-vung': {
    icon: MessageCircle,
    color: '#0284C7',
    softBg: 'bg-sky-50 dark:bg-sky-500/10',
  },
};

function getGroupVisual(groupKey: string, subject: SubjectId): GroupVisual {
  return (
    GROUP_VISUALS[groupKey] ?? {
      icon: BookOpen,
      color: SUBJECTS[subject].color,
      softBg: 'bg-[#EEF2FF] dark:bg-white/10',
    }
  );
}

interface GroupedTopics {
  key: string;
  label: string;
  order: number;
  items: NormalizedTopic[];
  masteredCount: number;
}

export function KnowledgePage() {
  const { topics, stats, masteredIds } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialSubject = (searchParams.get('subject') as SubjectId) || 'toan';
  const validInitialSubject: SubjectId = SUBJECT_LIST.includes(initialSubject)
    ? initialSubject
    : 'toan';

  const gradeParam = Number(searchParams.get('grade'));
  const validInitialGrade: GradeLevel =
    gradeParam === 6 || gradeParam === 7 || gradeParam === 8 || gradeParam === 9
      ? (gradeParam as GradeLevel)
      : 9;

  const [subject, setSubject] = useState<SubjectId>(validInitialSubject);
  const [grade, setGrade] = useState<GradeLevel>(validInitialGrade);
  const [focusOnly, setFocusOnly] = useState<boolean>(searchParams.get('focus') === '1');
  const [query, setQuery] = useState('');
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  // Chuyển hướng liên kết cũ ?topic=... sang route riêng #/bai/:topicId
  useEffect(() => {
    const legacyTopic = searchParams.get('topic');
    if (legacyTopic) {
      navigate(`/bai/${encodeURIComponent(legacyTopic)}`, { replace: true });
    }
  }, [navigate, searchParams]);

  // Đồng bộ URL khi người dùng thay đổi môn / lớp / lọc trọng tâm
  useEffect(() => {
    const nextParams = new URLSearchParams();
    nextParams.set('subject', subject);
    nextParams.set('grade', String(grade));
    if (focusOnly) nextParams.set('focus', '1');
    setSearchParams(nextParams, { replace: true });
  }, [subject, grade, focusOnly, setSearchParams]);

  // Mở lại tất cả nhóm khi đổi môn hoặc lớp
  useEffect(() => {
    setCollapsedGroups({});
  }, [subject, grade]);

  const filteredTopics = useMemo(
    () =>
      filterTopics(topics, {
        subject,
        grade,
        examFocusOnly: focusOnly,
        query,
      }),
    [topics, subject, grade, focusOnly, query]
  );

  const grouped = useMemo<GroupedTopics[]>(() => {
    const map = new Map<string, GroupedTopics>();
    for (const topic of filteredTopics) {
      const g = getDisplayGroup(topic);
      const existing = map.get(g.key);
      const mastered = masteredIds.includes(topic.id) ? 1 : 0;
      if (existing) {
        existing.items.push(topic);
        existing.masteredCount += mastered;
      } else {
        map.set(g.key, {
          key: g.key,
          label: g.label,
          order: g.order,
          items: [topic],
          masteredCount: mastered,
        });
      }
    }
    return Array.from(map.values()).sort((a, b) => a.order - b.order);
  }, [filteredTopics, masteredIds]);

  const currentSubjectTopics = useMemo(
    () => topics.filter((t) => t.subject === subject && t.grade === grade),
    [topics, subject, grade]
  );

  const masteredInView = useMemo(
    () => currentSubjectTopics.filter((t) => masteredIds.includes(t.id)).length,
    [currentSubjectTopics, masteredIds]
  );

  const focusCountInView = useMemo(
    () => currentSubjectTopics.filter((t) => t.isExamFocus).length,
    [currentSubjectTopics]
  );

  const toggleGroup = (key: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeMeta = SUBJECTS[subject];

  return (
    <div className="space-y-5">
      {/* Tiêu đề trang */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
            Ôn kiến thức
          </h1>
          <p className="mt-1 text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Chọn môn, lớp và mở từng chuyên đề ở trang đọc riêng thoáng mắt.
          </p>
        </div>
        <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
          Tổng {stats.total} bài · {stats.examFocusCount} trọng tâm thi 10
        </div>
      </div>

      {/* Bộ chọn cấp 1: Môn học */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {SUBJECT_LIST.map((sid) => {
          const meta = SUBJECTS[sid];
          const active = subject === sid;
          const totalSub = stats.bySubject[sid];
          const doneSub = topics.filter(
            (t) => t.subject === sid && masteredIds.includes(t.id)
          ).length;

          return (
            <button
              key={sid}
              type="button"
              onClick={() => setSubject(sid)}
              className={`min-h-[60px] px-4 py-3 rounded-2xl border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                active
                  ? 'text-white border-transparent shadow-sm'
                  : 'bg-white dark:bg-[#131A2A] border-[#E5E7EB] dark:border-white/10 text-[#111827] dark:text-white hover:border-[#4F46E5]/40'
              }`}
              style={active ? { backgroundColor: meta.color } : undefined}
            >
              <span className="text-sm font-bold truncate">{meta.shortName}</span>
              <span
                className={`text-xs font-mono tabular-nums mt-0.5 ${
                  active ? 'text-white/90' : 'text-[#6B7280] dark:text-[#94A3B8]'
                }`}
              >
                {doneSub}/{totalSub} bài
              </span>
            </button>
          );
        })}
      </div>

      {/* Bộ chọn cấp 2: Lớp + Trọng tâm thi 10 + Tìm kiếm */}
      <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {GRADES_DESC.map((g) => {
              const active = grade === g;
              const count = stats.bySubjectGrade[subject][g];
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGrade(g)}
                  className={`min-h-[44px] px-3.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-[#4F46E5] text-white'
                      : 'bg-[#F6F7FB] dark:bg-[#0B0F19] text-[#374151] dark:text-[#CBD5E1] hover:bg-[#E5E7EB]/70 dark:hover:bg-white/10'
                  }`}
                >
                  Lớp {g} ({count})
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setFocusOnly((prev) => !prev)}
            className={`min-h-[44px] px-3.5 rounded-xl border text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              focusOnly
                ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300'
                : 'border-[#E5E7EB] dark:border-white/10 text-[#374151] dark:text-[#CBD5E1] hover:border-amber-300'
            }`}
          >
            <Star className={`w-4 h-4 ${focusOnly ? 'fill-amber-500 text-amber-500' : ''}`} />
            <span>Trọng tâm thi 10 ({focusCountInView})</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-[#E5E7EB] dark:border-white/10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Tìm bài học ${activeMeta.shortName} lớp ${grade}...`}
              className="w-full min-h-[44px] pl-9 pr-9 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] text-sm text-[#111827] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#4F46E5]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Xóa từ khóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
            {activeMeta.name} lớp {grade}: đã thuộc{' '}
            <strong className="text-[#111827] dark:text-white">{masteredInView}</strong>/
            {currentSubjectTopics.length} bài
          </div>
        </div>
      </div>

      {/* Danh sách thẻ nhóm phân mục đóng/mở */}
      {grouped.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-10 text-center space-y-3">
          <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Không tìm thấy bài học phù hợp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setFocusOnly(false);
              setQuery('');
            }}
            className="min-h-[44px] px-4 rounded-xl bg-[#4F46E5] text-white text-sm font-medium cursor-pointer"
          >
            Hiện lại toàn bộ lớp {grade}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {grouped.map((group) => {
            const visual = getGroupVisual(group.key, subject);
            const GroupIcon = visual.icon;
            const isCollapsed = Boolean(collapsedGroups[group.key]);
            const pct =
              group.items.length > 0
                ? Math.round((group.masteredCount / group.items.length) * 100)
                : 0;

            return (
              <section
                key={group.key}
                className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  aria-expanded={!isCollapsed}
                  className="w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F6F7FB]/80 dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${visual.softBg}`}
                      style={{ color: visual.color }}
                    >
                      <GroupIcon className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-[#111827] dark:text-white truncate">
                        {group.label}
                      </h2>
                      <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
                        Đã thuộc {group.masteredCount}/{group.items.length} bài · {pct}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="hidden sm:block w-24 h-1.5 rounded-full bg-[#F1F5F9] dark:bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${pct}%`, backgroundColor: visual.color }}
                      />
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#6B7280] dark:text-[#94A3B8] transition-transform duration-200 ${
                        isCollapsed ? '-rotate-90' : ''
                      }`}
                    />
                  </div>
                </button>

                {!isCollapsed && (
                  <div className="border-t border-[#E5E7EB] dark:border-white/10 p-3 sm:p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 bg-[#F6F7FB]/50 dark:bg-[#0B0F19]/40">
                    {group.items.map((topic) => {
                      const mastered = masteredIds.includes(topic.id);
                      return (
                        <Link
                          key={topic.id}
                          to={`/bai/${encodeURIComponent(topic.id)}`}
                          className="group min-h-[88px] rounded-xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 hover:border-[#4F46E5]/50 dark:hover:border-white/25 p-4 flex flex-col justify-between gap-2.5 transition-colors"
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                              <span className="truncate">{topic.subcategory || group.label}</span>
                              {topic.isExamFocus && (
                                <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 font-semibold shrink-0">
                                  <Star className="w-3 h-3 fill-current" />
                                  <span>Trọng tâm</span>
                                </span>
                              )}
                            </div>

                            <h3 className="text-[15px] font-semibold text-[#111827] dark:text-white leading-snug line-clamp-2 group-hover:text-[#4F46E5] dark:group-hover:text-[#818CF8] transition-colors">
                              {topic.name}
                            </h3>
                          </div>

                          <div className="flex items-center justify-between gap-2 text-xs pt-1">
                            {mastered ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Đã thuộc</span>
                              </span>
                            ) : (
                              <span className="text-[#6B7280] dark:text-[#94A3B8]">
                                Chưa đánh dấu
                              </span>
                            )}
                            <span className="inline-flex items-center gap-0.5 text-[#4F46E5] dark:text-[#818CF8] font-medium">
                              <span>Mở bài</span>
                              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                            </span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
