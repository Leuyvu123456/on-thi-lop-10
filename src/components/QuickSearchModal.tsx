import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { SUBJECT_LIST, SUBJECTS, filterTopics } from '../data';
import { useApp } from '../context/AppContext';
import { SubjectId } from '../types/knowledge';

export function QuickSearchModal() {
  const { topics, isSearchOpen, setSearchOpen } = useApp();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState<SubjectId | 'all'>('all');
  const [activeIndex, setActiveIndex] = useState(0);

  const results = useMemo(
    () => filterTopics(topics, { subject, query }).slice(0, 10),
    [topics, subject, query]
  );

  useEffect(() => {
    if (isSearchOpen) {
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    } else {
      setQuery('');
      setSubject('all');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, subject]);

  if (!isSearchOpen) return null;

  const openTopic = (topicId: string) => {
    setSearchOpen(false);
    navigate(`/bai/${encodeURIComponent(topicId)}`);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      openTopic(results[activeIndex].id);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-[#0B0F19]/45 backdrop-blur-xs"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Tìm nhanh chuyên đề và công thức"
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 shadow-xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b border-[#E5E7EB] dark:border-white/10">
          <Search className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chuyên đề, công thức, mẹo nhớ..."
            className="flex-1 bg-transparent text-sm text-[#111827] dark:text-white placeholder:text-[#9CA3AF] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Đóng tìm kiếm"
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 py-2.5 border-b border-[#E5E7EB] dark:border-white/10 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubject('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              subject === 'all'
                ? 'bg-[#4F46E5] text-white'
                : 'text-[#4B5563] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/5'
            }`}
          >
            Tất cả
          </button>
          {SUBJECT_LIST.map((sid) => (
            <button
              key={sid}
              type="button"
              onClick={() => setSubject(sid)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                subject === sid
                  ? 'text-white'
                  : 'text-[#4B5563] dark:text-[#94A3B8] hover:bg-[#F3F4F6] dark:hover:bg-white/5'
              }`}
              style={subject === sid ? { backgroundColor: SUBJECTS[sid].color } : undefined}
            >
              {SUBJECTS[sid].shortName}
            </button>
          ))}
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-[#6B7280] dark:text-[#94A3B8]">
              Không tìm thấy chuyên đề phù hợp với &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {results.map((topic, index) => {
                const meta = SUBJECTS[topic.subject];
                const isActive = index === activeIndex;
                return (
                  <li key={topic.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => openTopic(topic.id)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F3F4F6] dark:bg-white/10'
                          : 'hover:bg-[#F6F7FB] dark:hover:bg-white/5'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#111827] dark:text-white truncate">
                          {topic.name}
                        </div>
                        <div className="text-xs text-[#6B7280] dark:text-[#94A3B8] flex items-center gap-1.5 mt-0.5">
                          <span className="font-medium" style={{ color: meta.color }}>
                            {meta.shortName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">Lớp {topic.grade}</span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{topic.subcategory}</span>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#E5E7EB] dark:border-white/10 flex items-center justify-between text-xs text-[#6B7280] dark:text-[#94A3B8]">
          <span>Dùng phím ↑ ↓ và Enter để mở nhanh</span>
          <span className="font-mono">Esc</span>
        </div>
      </div>
    </div>
  );
}
