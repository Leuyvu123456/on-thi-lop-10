import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Atom,
  Calculator,
  Clock,
  Flag,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sigma,
  Zap,
  X,
} from 'lucide-react';
import {
  CHEMISTRY_FORMULAS,
  COMMON_SQRT,
  CUBES_1_12,
  ELEMENT_CATEGORY_META,
  GEOMETRY_3D_FORMULAS,
  KEY_PRECIPITATES,
  PERIODIC_ELEMENTS,
  PHYSICS_CONSTANTS,
  PHYSICS_FORMULAS,
  REACTIVITY_SERIES,
  SOLUBILITY_ANIONS,
  SOLUBILITY_CATIONS,
  SOLUBILITY_MATRIX,
  SQUARES_1_25,
  TRIG_VALUES,
  VALENCE_TABLE,
  type ChemicalElement,
  type SolubilityCell,
} from '../data/scienceData';
import { stripVietnameseTones } from '../utils/adapter';

type ToolTab = 'chemistry' | 'physics' | 'math' | 'timer';

const TIMER_STORAGE_KEY = 'onthi10_exam_timer_v1';

interface LapEntry {
  index: number;
  elapsedSec: number;
  splitSec: number;
}

interface ToolsPageProps {
  onOpenCalculator: () => void;
}

function matchSearch(text: string, query: string): boolean {
  if (!query) return true;
  const q = stripVietnameseTones(query.trim().toLowerCase());
  const hay = stripVietnameseTones(text.toLowerCase());
  return hay.includes(q);
}

function formatHMS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ToolsPage({ onOpenCalculator }: ToolsPageProps) {
  const [activeTab, setActiveTab] = useState<ToolTab>('chemistry');
  const [query, setQuery] = useState('');

  // Chemistry state
  const [selectedEl, setSelectedEl] = useState<ChemicalElement>(
    () => PERIODIC_ELEMENTS.find((e) => e.symbol === 'Fe') ?? PERIODIC_ELEMENTS[0]
  );
  const [selectedCell, setSelectedCell] = useState<{
    cation: string;
    anion: string;
    cell: SolubilityCell;
  } | null>(() => ({
    cation: 'Ba²⁺',
    anion: 'SO₄²⁻',
    cell: SOLUBILITY_MATRIX['Ba²⁺']['SO₄²⁻'],
  }));

  // Filtered matches count across tabs when searching
  const matchCounts = useMemo(() => {
    const q = query.trim();
    if (!q) return null;
    const chem =
      PERIODIC_ELEMENTS.filter((e) =>
        matchSearch(`${e.symbol} ${e.name} ${e.viName} ${e.z} ${e.properties} ${e.valence}`, q)
      ).length +
      VALENCE_TABLE.filter((v) =>
        matchSearch(`${v.kind} ${v.symbol} ${v.name} ${v.valence} ${v.mass} ${v.example}`, q)
      ).length +
      CHEMISTRY_FORMULAS.filter((f) => matchSearch(`${f.name} ${f.formula} ${f.note}`, q)).length +
      KEY_PRECIPITATES.filter((p) => matchSearch(`${p.formula} ${p.color} ${p.note}`, q)).length;

    const phys =
      PHYSICS_CONSTANTS.filter((c) => matchSearch(`${c.name} ${c.symbol} ${c.unit} ${c.value}`, q))
        .length +
      PHYSICS_FORMULAS.reduce(
        (acc, g) =>
          acc +
          g.items.filter((it) => matchSearch(`${g.topic} ${it.name} ${it.formula} ${it.note}`, q))
            .length,
        0
      );

    const math =
      TRIG_VALUES.filter((t) => matchSearch(`${t.angle} ${t.rad} ${t.sin} ${t.cos} ${t.tan}`, q))
        .length +
      GEOMETRY_3D_FORMULAS.filter((g) =>
        matchSearch(`${g.name} ${g.params} ${g.sxq} ${g.stp} ${g.vol}`, q)
      ).length +
      COMMON_SQRT.filter((s) => matchSearch(`${s.expr} ${s.val}`, q)).length;

    return { chemistry: chem, physics: phys, math };
  }, [query]);

  // Auto-switch tab when searching yields 0 in active tab but >0 in another
  useEffect(() => {
    if (!matchCounts || activeTab === 'timer') return;
    if (matchCounts[activeTab] > 0) return;
    if (matchCounts.chemistry > 0) setActiveTab('chemistry');
    else if (matchCounts.physics > 0) setActiveTab('physics');
    else if (matchCounts.math > 0) setActiveTab('math');
  }, [activeTab, matchCounts]);

  const TABS: { id: ToolTab; label: string; icon: typeof Atom; count?: number }[] = [
    { id: 'chemistry', label: 'Hóa học', icon: Atom, count: matchCounts?.chemistry },
    { id: 'physics', label: 'Vật lý & Đơn vị', icon: Zap, count: matchCounts?.physics },
    { id: 'math', label: 'Toán học', icon: Sigma, count: matchCounts?.math },
    { id: 'timer', label: 'Bấm giờ thi', icon: Clock },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827] dark:text-white">
            Công cụ &amp; Tra cứu KHTN – Toán
          </h1>
          <p className="text-sm text-[#4B5563] dark:text-[#94A3B8]">
            Bảng tuần hoàn chuẩn IUPAC GDPT 2018, tính tan, quy đổi đơn vị, công thức Toán – Lý và đồng hồ thi thử.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCalculator}
          className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
        >
          <Calculator className="w-4 h-4 shrink-0" />
          <span>Máy tính 580</span>
          <span className="font-mono text-[11px] opacity-80">Alt+C</span>
        </button>
      </div>

      {/* Instant Search + Segmented Tab Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-lg">
          <Search className="w-4 h-4 text-[#6B7280] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm nhanh nguyên tố, chất, công thức, đơn vị..."
            className="w-full h-11 pl-10 pr-9 rounded-xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 text-sm text-[#111827] dark:text-white placeholder:text-[#6B7280] dark:placeholder:text-[#94A3B8] focus:outline-none focus:border-[#4F46E5] transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Xóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 inline-flex items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F3F4F6] dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Nhóm công cụ tra cứu"
          className="flex items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-white/5 overflow-x-auto"
        >
          {TABS.map(({ id, label, icon: Icon, count }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white dark:bg-[#131A2A] text-[#111827] dark:text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[#94A3B8] hover:text-[#111827] dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
                {typeof count === 'number' && (
                  <span className="font-mono tabular-nums text-[11px] opacity-70">{count}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section Content */}
      {activeTab === 'chemistry' && (
        <ChemistrySection
          query={query}
          selectedEl={selectedEl}
          onSelectEl={setSelectedEl}
          selectedCell={selectedCell}
          onSelectCell={setSelectedCell}
        />
      )}

      {activeTab === 'physics' && <PhysicsSection query={query} />}

      {activeTab === 'math' && <MathSection query={query} />}

      {activeTab === 'timer' && <ExamTimerSection />}
    </div>
  );
}

/* ===========================
 * 1. HÓA HỌC (KHTN 8–9)
 * =========================== */
function ChemistrySection({
  query,
  selectedEl,
  onSelectEl,
  selectedCell,
  onSelectCell,
}: {
  query: string;
  selectedEl: ChemicalElement;
  onSelectEl: (el: ChemicalElement) => void;
  selectedCell: { cation: string; anion: string; cell: SolubilityCell } | null;
  onSelectCell: (v: { cation: string; anion: string; cell: SolubilityCell }) => void;
}) {
  const elementGridMap = useMemo(() => {
    const map = new Map<string, ChemicalElement>();
    for (const el of PERIODIC_ELEMENTS) {
      map.set(`${el.period}-${el.group}`, el);
    }
    return map;
  }, []);

  const filteredValences = useMemo(
    () =>
      VALENCE_TABLE.filter((v) =>
        matchSearch(`${v.kind} ${v.symbol} ${v.name} ${v.valence} ${v.mass} ${v.example}`, query)
      ),
    [query]
  );

  const filteredChemFormulas = useMemo(
    () => CHEMISTRY_FORMULAS.filter((f) => matchSearch(`${f.name} ${f.formula} ${f.note}`, query)),
    [query]
  );

  const filteredPrecipitates = useMemo(
    () =>
      KEY_PRECIPITATES.filter((p) => matchSearch(`${p.formula} ${p.color} ${p.note}`, query)),
    [query]
  );

  const lanthanides = useMemo(
    () => PERIODIC_ELEMENTS.filter((e) => e.period === 8).sort((a, b) => a.z - b.z),
    []
  );
  const actinides = useMemo(
    () => PERIODIC_ELEMENTS.filter((e) => e.period === 9).sort((a, b) => a.z - b.z),
    []
  );

  const [highlightBlock, setHighlightBlock] = useState<'la' | 'ac' | null>(null);

  const selectedMeta = ELEMENT_CATEGORY_META[selectedEl.category];

  const renderElementCell = (el: ChemicalElement) => {
    const meta = ELEMENT_CATEGORY_META[el.category];
    const isSelected = el.z === selectedEl.z;
    const matches =
      !query.trim() ||
      matchSearch(
        `${el.symbol} ${el.name} ${el.viName} ${el.z} ${el.properties} ${el.valence}`,
        query
      );
    const blockPulse =
      (highlightBlock === 'la' && el.period === 8) ||
      (highlightBlock === 'ac' && el.period === 9);
    return (
      <button
        key={el.z}
        type="button"
        onClick={() => onSelectEl(el)}
        className={`h-[48px] rounded-md border flex flex-col items-center justify-center px-0.5 transition-transform active:scale-95 cursor-pointer ${
          meta.bg
        } ${meta.border} ${meta.text} ${
          isSelected
            ? 'ring-2 ring-[#4F46E5] ring-offset-1 dark:ring-offset-[#131A2A] z-10'
            : blockPulse
              ? 'ring-1 ring-amber-500'
              : ''
        } ${el.highlight ? 'border-[1.5px] font-semibold' : 'opacity-92'} ${
          !matches ? 'opacity-20' : ''
        }`}
        title={`${el.z}. ${el.name} (${el.viName}) — ${el.mass}`}
      >
        <span className="font-mono text-[8px] leading-none tabular-nums opacity-75">{el.z}</span>
        <span className="text-[12.5px] font-bold leading-tight">{el.symbol}</span>
        <span className="font-mono text-[7.5px] leading-none tabular-nums opacity-80">{el.mass}</span>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      {/* Interactive Periodic Table + Element Detail Card */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
              Bảng tuần hoàn 118 nguyên tố (GDPT 2018)
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Đầy đủ 7 chu kỳ × 18 nhóm + Lanthanide (57–71) &amp; Actinide (89–103). Viền đậm đánh dấu nhóm trọng tâm KHTN 8–9.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
            <span>Phi kim</span>
            <span aria-hidden="true">·</span>
            <span>Kim loại kiềm</span>
            <span aria-hidden="true">·</span>
            <span>Kiềm thổ</span>
            <span aria-hidden="true">·</span>
            <span>Chuyển tiếp</span>
            <span aria-hidden="true">·</span>
            <span>Halogen</span>
            <span aria-hidden="true">·</span>
            <span>Khí hiếm</span>
          </div>
        </div>

        {/* Selected Element Detail Panel */}
        <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4 p-4 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 items-center">
          <div
            className={`w-24 h-24 rounded-xl border-2 flex flex-col items-center justify-center shrink-0 ${selectedMeta.bg} ${selectedMeta.border} ${selectedMeta.text}`}
          >
            <span className="font-mono text-[11px] tabular-nums opacity-80">Z = {selectedEl.z}</span>
            <span className="text-3xl font-bold leading-none my-0.5">{selectedEl.symbol}</span>
            <span className="font-mono text-[11px] tabular-nums font-medium">{selectedEl.mass}</span>
          </div>

          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h3 className="text-xl font-bold text-[#111827] dark:text-white">
                {selectedEl.name}
              </h3>
              <span className="text-sm text-[#6B7280] dark:text-[#94A3B8]">
                ({selectedEl.viName})
              </span>
              <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                · {selectedMeta.label} · Chu kì {selectedEl.period} · Nhóm {selectedEl.groupLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#374151] dark:text-[#CBD5E1] tabular-nums">
              <span>
                Nguyên tử khối: <strong className="font-mono">{selectedEl.mass} amu</strong>
              </span>
              <span>
                Hóa trị: <strong className="font-mono">{selectedEl.valence}</strong>
              </span>
              <span>
                Trạng thái: <strong>{selectedEl.state}</strong>
              </span>
            </div>

            <p className="text-sm text-[#4B5563] dark:text-[#94A3B8] leading-relaxed">
              {selectedEl.properties}
            </p>
          </div>
        </div>

        {/* Full 7 Periods × 18 Groups + Lanthanide / Actinide rows */}
        <div className="overflow-x-auto pb-2 space-y-2.5">
          <div className="min-w-[880px] grid grid-cols-18 gap-1">
            {[1, 2, 3, 4, 5, 6, 7].map((period) =>
              Array.from({ length: 18 }, (_, gi) => {
                const group = gi + 1;
                if (period === 6 && group === 3) {
                  return (
                    <button
                      key="la-marker"
                      type="button"
                      onClick={() => setHighlightBlock((b) => (b === 'la' ? null : 'la'))}
                      className="h-[48px] rounded-md border border-dashed border-fuchsia-400/80 bg-fuchsia-50/70 dark:bg-fuchsia-950/30 text-fuchsia-800 dark:text-fuchsia-300 flex flex-col items-center justify-center text-[8.5px] font-mono font-bold cursor-pointer hover:bg-fuchsia-100/80 dark:hover:bg-fuchsia-900/40"
                      title="Xem họ Lanthanide (57–71) bên dưới"
                    >
                      <span>57–71</span>
                      <span className="text-[7px] opacity-80">La–Lu</span>
                    </button>
                  );
                }
                if (period === 7 && group === 3) {
                  return (
                    <button
                      key="ac-marker"
                      type="button"
                      onClick={() => setHighlightBlock((b) => (b === 'ac' ? null : 'ac'))}
                      className="h-[48px] rounded-md border border-dashed border-orange-400/80 bg-orange-50/70 dark:bg-orange-950/30 text-orange-800 dark:text-orange-300 flex flex-col items-center justify-center text-[8.5px] font-mono font-bold cursor-pointer hover:bg-orange-100/80 dark:hover:bg-orange-900/40"
                      title="Xem họ Actinide (89–103) bên dưới"
                    >
                      <span>89–103</span>
                      <span className="text-[7px] opacity-80">Ac–Lr</span>
                    </button>
                  );
                }
                const el = elementGridMap.get(`${period}-${group}`);
                if (!el) {
                  return <div key={`${period}-${group}`} className="h-[48px]" />;
                }
                return renderElementCell(el);
              })
            )}
          </div>

          {/* Lanthanide (57–71) & Actinide (89–103) */}
          <div className="min-w-[880px] space-y-1 pt-1 border-t border-[#E5E7EB]/70 dark:border-white/10">
            <div className="grid grid-cols-18 gap-1 items-center">
              <div className="col-span-3 pr-2 text-right text-[10px] font-medium text-fuchsia-700 dark:text-fuchsia-300 whitespace-nowrap">
                Lanthanide (57–71)
              </div>
              {lanthanides.map((el) => renderElementCell(el))}
            </div>
            <div className="grid grid-cols-18 gap-1 items-center">
              <div className="col-span-3 pr-2 text-right text-[10px] font-medium text-orange-700 dark:text-orange-300 whitespace-nowrap">
                Actinide (89–103)
              </div>
              {actinides.map((el) => renderElementCell(el))}
            </div>
          </div>
        </div>
      </section>

      {/* GDPT 2018 Chemistry Calculation Formulas */}
      {filteredChemFormulas.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
              Công thức tính toán Hóa học (GDPT 2018)
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Lưu ý: thể tích mol khí ở điều kiện chuẩn (đkc: 25°C, 1 bar) là <span className="font-mono font-semibold">24,79 L/mol</span> (khác chuẩn cũ 22,4).
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {filteredChemFormulas.map((f) => (
              <div
                key={f.name}
                className="p-3.5 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 space-y-1"
              >
                <div className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">{f.name}</div>
                <div className="font-mono text-sm sm:text-[15px] font-bold text-[#059669] dark:text-emerald-400">
                  {f.formula}
                </div>
                <div className="text-[11px] text-[#6B7280] dark:text-[#94A3B8] leading-snug">
                  {f.note}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reactivity Series of Metals */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
        <div className="space-y-0.5">
          <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
            Dãy hoạt động hóa học của kim loại
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            Chiều giảm dần mức độ hoạt động hóa học từ trái sang phải.
          </p>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="min-w-[680px] flex items-stretch gap-1.5">
            {REACTIVITY_SERIES.map((item) => {
              const zoneStyle =
                item.zone === 'water'
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60 text-rose-800 dark:text-rose-300'
                  : item.zone === 'acid'
                    ? 'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/60 text-sky-800 dark:text-sky-300'
                    : item.symbol === '(H)'
                      ? 'bg-[#EAECEF] dark:bg-white/10 border-[#D1D5DB] dark:border-white/20 text-[#111827] dark:text-white'
                      : 'bg-amber-50 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300';
              return (
                <div
                  key={item.symbol}
                  className={`flex-1 min-w-[38px] rounded-xl border py-2 px-1 flex flex-col items-center text-center ${zoneStyle}`}
                >
                  <span className="text-sm font-bold leading-tight">{item.symbol}</span>
                  <span className="text-[9.5px] opacity-80 mt-0.5 truncate max-w-full">
                    {item.mnemonic}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-[#4B5563] dark:text-[#94A3B8] pt-1 border-t border-[#E5E7EB] dark:border-white/10">
          <p className="pt-2">
            <strong className="text-rose-700 dark:text-rose-400">K, Na, Ca (+ Ba):</strong> Phản ứng với nước ở nhiệt độ thường tạo dung dịch base và khí H₂.
          </p>
          <p className="pt-2">
            <strong className="text-sky-700 dark:text-sky-400">Trước (H) — Mg → Pb:</strong> Đẩy được H₂ khỏi dung dịch axit HCl, H₂SO₄ loãng.
          </p>
          <p className="pt-2">
            <strong className="text-amber-700 dark:text-amber-400">Sau (H) — Cu → Au:</strong> Không đẩy H₂ khỏi axit loãng; kim loại đứng trước đẩy kim loại đứng sau khỏi muối (trừ K, Na, Ca).
          </p>
        </div>
      </section>

      {/* Solubility Matrix + Valence & Acid Radicals */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_1fr] gap-6 items-start">
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
                Bảng tính tan &amp; màu kết tủa
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                T: Tan · K: Không tan (kết tủa) · I: Ít tan · -: Không tồn tại / thủy phân
              </p>
            </div>
          </div>

          {selectedCell && (
            <div className="p-3.5 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="font-mono text-base font-bold text-[#111827] dark:text-white">
                    {selectedCell.cell.formula}
                  </span>
                  <span className="text-sm font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                    {selectedCell.cell.iupacName}
                  </span>
                  <span className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    · ({selectedCell.cation} + {selectedCell.anion})
                  </span>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    selectedCell.cell.code === 'T'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : selectedCell.cell.code === 'K'
                        ? 'text-rose-700 dark:text-rose-400'
                        : selectedCell.cell.code === 'I'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-[#6B7280] dark:text-[#94A3B8]'
                  }`}
                >
                  {selectedCell.cell.code === 'T'
                    ? 'T — Tan tốt'
                    : selectedCell.cell.code === 'K'
                      ? 'K — Không tan (kết tủa)'
                      : selectedCell.cell.code === 'I'
                        ? 'I — Ít tan'
                        : '- — Không tồn tại / thủy phân'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4B5563] dark:text-[#94A3B8]">
                {selectedCell.cell.color && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#111827] dark:text-[#E2E8F0]">
                    <span
                      className="w-3 h-3 rounded-sm border border-black/20 shrink-0"
                      style={{ backgroundColor: selectedCell.cell.swatchHex ?? '#F1F5F9' }}
                    />
                    Màu kết tủa: {selectedCell.cell.color}
                  </span>
                )}
                {selectedCell.cell.note && <span>{selectedCell.cell.note}</span>}
              </div>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-xs text-center tabular-nums">
              <thead>
                <tr>
                  <th className="p-2 text-left font-medium text-[#6B7280] dark:text-[#94A3B8] border-b border-[#E5E7EB] dark:border-white/10">
                    Cation \ Anion
                  </th>
                  {SOLUBILITY_ANIONS.map((an) => (
                    <th
                      key={an}
                      className="p-1.5 font-mono font-semibold text-[#111827] dark:text-white border-b border-[#E5E7EB] dark:border-white/10"
                    >
                      {an}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-white/5">
                {SOLUBILITY_CATIONS.map((cat) => (
                  <tr key={cat}>
                    <th className="p-1.5 text-left font-mono font-semibold text-[#111827] dark:text-white bg-[#F9FAFB] dark:bg-white/[0.02]">
                      {cat}
                    </th>
                    {SOLUBILITY_ANIONS.map((an) => {
                      const cell = SOLUBILITY_MATRIX[cat][an];
                      const active = selectedCell?.cation === cat && selectedCell?.anion === an;
                      const style =
                        cell.code === 'T'
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                          : cell.code === 'K'
                            ? 'bg-rose-50/80 dark:bg-rose-950/35 text-rose-700 dark:text-rose-300 font-semibold'
                            : cell.code === 'I'
                              ? 'bg-amber-50/80 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300'
                              : 'text-[#9CA3AF] dark:text-[#64748B]';
                      return (
                        <td key={an} className="p-0.5">
                          <button
                            type="button"
                            onClick={() => onSelectCell({ cation: cat, anion: an, cell })}
                            className={`w-full h-8 rounded-md text-xs transition-colors cursor-pointer ${style} ${
                              active ? 'ring-2 ring-[#4F46E5]' : 'hover:opacity-80'
                            }`}
                            title={`${cell.formula}: ${cell.color ?? ''} ${cell.note ?? ''}`}
                          >
                            {cell.code}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPrecipitates.length > 0 && (
            <div className="pt-3 border-t border-[#E5E7EB] dark:border-white/10 space-y-2">
              <h3 className="text-sm font-semibold text-[#111827] dark:text-white">
                Kết tủa hay gặp trong đề thi
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {filteredPrecipitates.map((p) => (
                  <div
                    key={p.formula}
                    className="p-2.5 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 space-y-0.5"
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-3 h-3 rounded-sm border border-black/15 shrink-0"
                        style={{ backgroundColor: p.hex }}
                      />
                      <span className="font-mono text-xs font-bold text-[#111827] dark:text-white">
                        {p.formula}
                      </span>
                    </div>
                    <div className="text-[11px] font-medium text-[#374151] dark:text-[#CBD5E1]">
                      {p.color}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Valence & Acid Radicals */}
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
              Hóa trị &amp; Gốc axit thường gặp
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Quy tắc hóa trị: với hợp chất <span className="font-mono font-semibold">AₓBᵧ</span> thì <span className="font-mono font-semibold">x · a = y · b</span>.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[460px] text-xs border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-[#E5E7EB] dark:border-white/10 text-[#6B7280] dark:text-[#94A3B8]">
                  <th className="py-2 pr-2 text-left font-medium">Ký hiệu</th>
                  <th className="py-2 px-2 text-left font-medium">Tên (IUPAC)</th>
                  <th className="py-2 px-2 text-center font-medium whitespace-nowrap">Hóa trị</th>
                  <th className="py-2 px-2 text-right font-medium whitespace-nowrap">M (amu)</th>
                  <th className="py-2 pl-2 text-left font-medium">Ví dụ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-white/5">
                {filteredValences.map((row) => (
                  <tr key={`${row.kind}-${row.symbol}`}>
                    <td className="py-2 pr-2 font-mono font-semibold text-[#111827] dark:text-white whitespace-nowrap">
                      {row.symbol}
                    </td>
                    <td className="py-2 px-2 text-[#374151] dark:text-[#CBD5E1]">{row.name}</td>
                    <td className="py-2 px-2 text-center font-mono font-bold text-[#4F46E5] dark:text-[#818CF8] whitespace-nowrap">
                      {row.valence}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-[#111827] dark:text-[#E2E8F0] whitespace-nowrap">
                      {row.mass}
                    </td>
                    <td className="py-2 pl-2 text-[#6B7280] dark:text-[#94A3B8]">
                      {row.example}
                    </td>
                  </tr>
                ))}
                {filteredValences.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-[#6B7280] dark:text-[#94A3B8]">
                      Không tìm thấy hóa trị hoặc gốc axit phù hợp.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

/* ===========================
 * 2. VẬT LÝ & ĐƠN VỊ
 * =========================== */
type ConvKind = 'speed' | 'energy' | 'temp' | 'area' | 'volume';

function PhysicsSection({ query }: { query: string }) {
  const [convKind, setConvKind] = useState<ConvKind>('speed');
  const [valA, setValA] = useState('10');
  const [valB, setValB] = useState('36');
  const [valC, setValC] = useState(''); // Optional 3rd unit (kWh for energy)

  const handleConvSelect = (k: ConvKind) => {
    setConvKind(k);
    if (k === 'speed') {
      setValA('10');
      setValB('36');
    } else if (k === 'energy') {
      setValA('3600000');
      setValB('860420.65');
      setValC('1');
    } else if (k === 'temp') {
      setValA('25');
      setValB('298.15');
    } else if (k === 'area') {
      setValA('10000');
      setValB('1');
    } else if (k === 'volume') {
      setValA('1000');
      setValB('1');
    }
  };

  const fmt = (n: number) => (Number.isFinite(n) ? Number(n.toPrecision(8)).toString() : '');

  const onChangeA = (raw: string) => {
    setValA(raw);
    const num = Number(raw);
    if (!raw.trim() || Number.isNaN(num)) {
      setValB('');
      setValC('');
      return;
    }
    if (convKind === 'speed') setValB(fmt(num * 3.6));
    else if (convKind === 'energy') {
      setValB(fmt(num / 4.184));
      setValC(fmt(num / 3600000));
    } else if (convKind === 'temp') setValB(fmt(num + 273.15));
    else if (convKind === 'area') setValB(fmt(num / 10000));
    else if (convKind === 'volume') setValB(fmt(num / 1000));
  };

  const onChangeB = (raw: string) => {
    setValB(raw);
    const num = Number(raw);
    if (!raw.trim() || Number.isNaN(num)) {
      setValA('');
      setValC('');
      return;
    }
    if (convKind === 'speed') setValA(fmt(num / 3.6));
    else if (convKind === 'energy') {
      const j = num * 4.184;
      setValA(fmt(j));
      setValC(fmt(j / 3600000));
    } else if (convKind === 'temp') setValA(fmt(num - 273.15));
    else if (convKind === 'area') setValA(fmt(num * 10000));
    else if (convKind === 'volume') setValA(fmt(num * 1000));
  };

  const onChangeC = (raw: string) => {
    setValC(raw);
    const num = Number(raw);
    if (!raw.trim() || Number.isNaN(num)) {
      setValA('');
      setValB('');
      return;
    }
    const j = num * 3600000;
    setValA(fmt(j));
    setValB(fmt(j / 4.184));
  };

  const labels: Record<ConvKind, { a: string; b: string; c?: string; tab: string }> = {
    speed: { tab: 'm/s ↔ km/h', a: 'm/s', b: 'km/h' },
    energy: { tab: 'J ↔ cal ↔ kWh', a: 'Joule (J)', b: 'Calorie (cal)', c: 'kWh' },
    temp: { tab: '°C ↔ K', a: 'Độ C (°C)', b: 'Kelvin (K)' },
    area: { tab: 'cm² ↔ m²', a: 'cm²', b: 'm²' },
    volume: { tab: 'lít ↔ m³', a: 'Lít (dm³)', b: 'm³' },
  };

  const filteredConstants = useMemo(
    () =>
      PHYSICS_CONSTANTS.filter((c) => matchSearch(`${c.name} ${c.symbol} ${c.unit} ${c.value}`, query)),
    [query]
  );

  const filteredFormulaGroups = useMemo(
    () =>
      PHYSICS_FORMULAS.map((g) => ({
        ...g,
        items: g.items.filter((it) =>
          matchSearch(`${g.topic} ${it.name} ${it.formula} ${it.note}`, query)
        ),
      })).filter((g) => g.items.length > 0),
    [query]
  );

  return (
    <div className="space-y-6">
      {/* Live Unit Converter */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
              Quy đổi đơn vị nhanh
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Nhập vào bất kỳ ô nào để quy đổi tức thì hai chiều.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-white/5">
            {(Object.keys(labels) as ConvKind[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleConvSelect(k)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  convKind === k
                    ? 'bg-white dark:bg-[#131A2A] text-[#111827] dark:text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[#94A3B8]'
                }`}
              >
                {labels[k].tab}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid grid-cols-1 gap-3 items-end ${
            labels[convKind].c ? 'sm:grid-cols-3' : 'sm:grid-cols-[1fr_auto_1fr]'
          }`}
        >
          <label className="space-y-1">
            <span className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              {labels[convKind].a}
            </span>
            <input
              type="number"
              step="any"
              value={valA}
              onChange={(e) => onChangeA(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] font-mono tabular-nums text-base font-semibold text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </label>

          {!labels[convKind].c && (
            <div className="hidden sm:flex items-center justify-center h-11 px-2 text-[#6B7280]">
              <ArrowLeftRight className="w-4 h-4" />
            </div>
          )}

          <label className="space-y-1">
            <span className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              {labels[convKind].b}
            </span>
            <input
              type="number"
              step="any"
              value={valB}
              onChange={(e) => onChangeB(e.target.value)}
              className="w-full h-11 px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] font-mono tabular-nums text-base font-semibold text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </label>

          {labels[convKind].c && (
            <label className="space-y-1">
              <span className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
                {labels[convKind].c}
              </span>
              <input
                type="number"
                step="any"
                value={valC}
                onChange={(e) => onChangeC(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] font-mono tabular-nums text-base font-semibold text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
              />
            </label>
          )}
        </div>
      </section>

      {/* Constants & Densities + Core Formulas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
            Hằng số vật lý &amp; Khối lượng riêng
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm border-collapse tabular-nums">
              <thead>
                <tr className="border-b border-[#E5E7EB] dark:border-white/10 text-[#6B7280] dark:text-[#94A3B8]">
                  <th className="py-2 pr-2 text-left font-medium">Đại lượng</th>
                  <th className="py-2 px-2 text-center font-medium">KH</th>
                  <th className="py-2 pl-2 text-right font-medium">Giá trị</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-white/5">
                {filteredConstants.map((row) => (
                  <tr key={row.symbol}>
                    <td className="py-2 pr-2 text-[#111827] dark:text-[#E2E8F0]">{row.name}</td>
                    <td className="py-2 px-2 text-center font-mono text-[#4F46E5] dark:text-[#818CF8]">
                      {row.symbol}
                    </td>
                    <td className="py-2 pl-2 text-right font-mono font-semibold text-[#111827] dark:text-white whitespace-nowrap">
                      {row.value} <span className="font-normal text-[#6B7280]">{row.unit}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          {filteredFormulaGroups.map((group) => (
            <div
              key={group.topic}
              className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-5 space-y-3"
            >
              <h3 className="text-base font-semibold text-[#111827] dark:text-white">
                {group.topic}
              </h3>
              <div className="divide-y divide-[#E5E7EB]/70 dark:divide-white/5">
                {group.items.map((it) => (
                  <div
                    key={it.name}
                    className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <div>
                      <div className="text-sm font-medium text-[#111827] dark:text-white">
                        {it.name}
                      </div>
                      <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{it.note}</div>
                    </div>
                    <div className="font-mono text-xs sm:text-sm font-semibold text-[#0284C7] dark:text-sky-400 whitespace-nowrap">
                      {it.formula}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}

/* ===========================
 * 3. TOÁN HỌC NHANH
 * =========================== */
function MathSection({ query }: { query: string }) {
  const filteredTrig = TRIG_VALUES.filter((t) =>
    matchSearch(`${t.angle} ${t.rad} ${t.sin} ${t.cos} ${t.tan}`, query)
  );
  const filteredGeo = GEOMETRY_3D_FORMULAS.filter((g) =>
    matchSearch(`${g.name} ${g.params} ${g.sxq} ${g.stp} ${g.vol}`, query)
  );

  return (
    <div className="space-y-6">
      {/* Trig Values Table */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
            Bảng giá trị lượng giác góc đặc biệt
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            Gồm giá trị chính xác kèm xấp xỉ 3 chữ số thập phân.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-xs sm:text-sm tabular-nums text-center">
            <thead>
              <tr className="border-b border-[#E5E7EB] dark:border-white/10 text-[#6B7280] dark:text-[#94A3B8]">
                <th className="py-2 pr-3 text-left font-medium">Góc α</th>
                <th className="py-2 px-2 font-medium">Radian</th>
                <th className="py-2 px-2 font-medium">sin α</th>
                <th className="py-2 px-2 font-medium">cos α</th>
                <th className="py-2 px-2 font-medium">tan α</th>
                <th className="py-2 pl-2 font-medium">cot α</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]/70 dark:divide-white/5 font-mono">
              {filteredTrig.map((row) => (
                <tr key={row.angle}>
                  <td className="py-2.5 pr-3 text-left font-bold text-[#111827] dark:text-white">
                    {row.angle}
                  </td>
                  <td className="py-2.5 px-2 text-[#4F46E5] dark:text-[#818CF8]">{row.rad}</td>
                  <td className="py-2.5 px-2 text-[#111827] dark:text-[#E2E8F0]">{row.sin}</td>
                  <td className="py-2.5 px-2 text-[#111827] dark:text-[#E2E8F0]">{row.cos}</td>
                  <td className="py-2.5 px-2 text-[#111827] dark:text-[#E2E8F0]">{row.tan}</td>
                  <td className="py-2.5 pl-2 text-[#111827] dark:text-[#E2E8F0]">{row.cot}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3D Geometry Formulas with Clean SVG Diagrams */}
      {filteredGeo.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {filteredGeo.map((g) => (
            <div
              key={g.id}
              className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-[#111827] dark:text-white">
                    {g.name}
                  </h3>
                  <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">{g.params}</p>
                </div>
                <GeometrySVG kind={g.id} />
              </div>

              <div className="pt-2 border-t border-[#E5E7EB] dark:border-white/10 space-y-1.5 text-sm font-mono tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#6B7280] dark:text-[#94A3B8]">Sₓq</span>
                  <span className="font-semibold text-[#111827] dark:text-white">{g.sxq}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280] dark:text-[#94A3B8]">Sₜₚ</span>
                  <span className="font-semibold text-[#111827] dark:text-white">{g.stp}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280] dark:text-[#94A3B8]">V</span>
                  <span className="font-semibold text-[#4F46E5] dark:text-[#818CF8]">{g.vol}</span>
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Squares, Cubes & Common Roots */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
        <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
            Bảng bình phương (1² – 25²)
          </h2>
          <div className="grid grid-cols-5 gap-2 font-mono text-xs sm:text-sm tabular-nums">
            {SQUARES_1_25.map((item) => (
              <div
                key={item.n}
                className="p-2 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB]/80 dark:border-white/10 text-center"
              >
                <div className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">{item.n}²</div>
                <div className="font-bold text-[#111827] dark:text-white">{item.sq}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="space-y-6">
          <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Bảng lập phương (1³ – 12³)
            </h2>
            <div className="grid grid-cols-4 gap-2 font-mono text-xs tabular-nums">
              {CUBES_1_12.map((item) => (
                <div
                  key={item.n}
                  className="p-2 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB]/80 dark:border-white/10 text-center"
                >
                  <div className="text-[10.5px] text-[#6B7280] dark:text-[#94A3B8]">{item.n}³</div>
                  <div className="font-bold text-[#111827] dark:text-white">{item.cube}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-4 sm:p-5 space-y-3">
            <h2 className="text-base font-semibold text-[#111827] dark:text-white">
              Căn bậc hai &amp; hằng số hay dùng
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs tabular-nums">
              {COMMON_SQRT.map((item) => (
                <div
                  key={item.expr}
                  className="p-2 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB]/80 dark:border-white/10 text-center"
                >
                  <div className="text-[11px] text-[#4F46E5] dark:text-[#818CF8] font-semibold">
                    {item.expr}
                  </div>
                  <div className="font-bold text-[#111827] dark:text-white">{item.val}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function GeometrySVG({ kind }: { kind: 'cylinder' | 'cone' | 'sphere' }) {
  if (kind === 'cylinder') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 text-[#4F46E5] dark:text-[#818CF8]">
        <ellipse cx="32" cy="15" rx="20" ry="7" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 15v34c0 3.9 9 7 20 7s20-3.1 20-7V15" fill="none" stroke="currentColor" strokeWidth="2" />
        <line x1="32" y1="15" x2="52" y2="15" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="32" y1="15" x2="32" y2="49" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.65" />
      </svg>
    );
  }
  if (kind === 'cone') {
    return (
      <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 text-[#0D9488] dark:text-teal-400">
        <path d="M32 10L12 49c0 3.9 9 7 20 7s20-3.1 20-7L32 10z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 49c0-3.9 9-7 20-7s20 3.1 20 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.65" />
        <line x1="32" y1="10" x2="32" y2="49" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-14 h-14 shrink-0 text-[#D97706] dark:text-amber-400">
      <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeWidth="2" />
      <ellipse cx="32" cy="32" rx="22" ry="8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7" />
      <line x1="32" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/* ===========================
 * 4. ĐỒNG HỒ BẤM GIỜ THI THỬ
 * =========================== */
function ExamTimerSection() {
  const [durationSec, setDurationSec] = useState<number>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(TIMER_STORAGE_KEY) || '{}');
      return typeof saved.durationSec === 'number' ? saved.durationSec : 120 * 60;
    } catch {
      return 120 * 60;
    }
  });
  const [remainingSec, setRemainingSec] = useState<number>(durationSec);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<LapEntry[]>([]);
  const lastLapElapsedRef = useRef(0);

  // Time difference tool
  const [startTime, setStartTime] = useState('07:30');
  const [endTime, setEndTime] = useState('09:30');

  useEffect(() => {
    try {
      localStorage.setItem(TIMER_STORAGE_KEY, JSON.stringify({ durationSec }));
    } catch {
      // Ignore storage error
    }
  }, [durationSec]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const applyPreset = (minutes: number) => {
    const secs = minutes * 60;
    setRunning(false);
    setDurationSec(secs);
    setRemainingSec(secs);
    setLaps([]);
    lastLapElapsedRef.current = 0;
  };

  const handleLap = () => {
    const elapsed = durationSec - remainingSec;
    if (elapsed <= 0) return;
    const split = Math.max(0, elapsed - lastLapElapsedRef.current);
    lastLapElapsedRef.current = elapsed;
    setLaps((prev) => [{ index: prev.length + 1, elapsedSec: elapsed, splitSec: split }, ...prev]);
  };

  const handleReset = () => {
    setRunning(false);
    setRemainingSec(durationSec);
    setLaps([]);
    lastLapElapsedRef.current = 0;
  };

  // Shortcuts: Space = Start/Pause, L = Lap
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setRunning((r) => !r);
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        handleLap();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const timeDiff = useMemo(() => {
    const [sh, sm] = startTime.split(':').map(Number);
    const [eh, em] = endTime.split(':').map(Number);
    if ([sh, sm, eh, em].some((n) => Number.isNaN(n))) return null;
    let diff = eh * 60 + em - (sh * 60 + sm);
    if (diff < 0) diff += 24 * 60;
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return { totalMinutes: diff, h, m };
  }, [startTime, endTime]);

  const progressPct = durationSec > 0 ? Math.max(0, Math.min(100, (remainingSec / durationSec) * 100)) : 0;
  const avgLap = laps.length > 0 ? Math.round(laps.reduce((s, l) => s + l.splitSec, 0) / laps.length) : 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
      {/* Countdown Exam Timer */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
              Đồng hồ bấm giờ thi thử
            </h2>
            <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
              Phím tắt: <span className="font-mono font-semibold">Space</span> Bắt đầu/Tạm dừng ·{' '}
              <span className="font-mono font-semibold">L</span> Ngắt chặng (Lap)
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#EAECEF] dark:bg-white/5">
            {[120, 90, 60, 45].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => applyPreset(m)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium tabular-nums cursor-pointer transition-colors whitespace-nowrap ${
                  durationSec === m * 60
                    ? 'bg-white dark:bg-[#131A2A] text-[#111827] dark:text-white shadow-sm'
                    : 'text-[#4B5563] dark:text-[#94A3B8]'
                }`}
              >
                {m} phút
              </button>
            ))}
          </div>
        </div>

        <div className="text-center py-5 space-y-3">
          <div
            className={`font-mono tabular-nums text-5xl sm:text-6xl font-bold tracking-tight ${
              remainingSec === 0
                ? 'text-rose-600 dark:text-rose-400'
                : remainingSec <= 300
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-[#111827] dark:text-white'
            }`}
          >
            {formatHMS(remainingSec)}
          </div>
          <div className="h-2 rounded-full bg-[#EAECEF] dark:bg-white/10 overflow-hidden max-w-md mx-auto">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                remainingSec <= 300 ? 'bg-amber-500' : 'bg-[#4F46E5]'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8] tabular-nums">
            Đã làm: {formatHMS(durationSec - remainingSec)}
            {laps.length > 0 && ` · Trung bình ${formatHMS(avgLap)} / chặng`}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{running ? 'Tạm dừng' : 'Bắt đầu'}</span>
          </button>

          <button
            type="button"
            onClick={handleLap}
            disabled={durationSec - remainingSec <= 0}
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#111827] dark:text-white hover:border-[#4F46E5]/50 disabled:opacity-45 cursor-pointer whitespace-nowrap"
          >
            <Flag className="w-4 h-4" />
            <span>Ngắt chặng (L)</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-xl border border-[#E5E7EB] dark:border-white/10 text-sm font-medium text-[#4B5563] dark:text-[#CBD5E1] hover:text-[#111827] dark:hover:text-white cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại</span>
          </button>
        </div>

        {/* Lap Log */}
        {laps.length > 0 && (
          <div className="pt-4 border-t border-[#E5E7EB] dark:border-white/10 space-y-2">
            <h3 className="text-sm font-semibold text-[#111827] dark:text-white">
              Nhật ký chặng ({laps.length})
            </h3>
            <div className="max-h-56 overflow-y-auto divide-y divide-[#E5E7EB]/70 dark:divide-white/5 font-mono text-xs sm:text-sm tabular-nums">
              {laps.map((lap) => (
                <div key={lap.index} className="py-2 flex items-center justify-between">
                  <span className="text-[#6B7280] dark:text-[#94A3B8]">Chặng #{lap.index}</span>
                  <span className="font-semibold text-[#111827] dark:text-white">
                    +{formatHMS(lap.splitSec)}
                  </span>
                  <span className="text-[#6B7280] dark:text-[#94A3B8]">
                    Mốc {formatHMS(lap.elapsedSec)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Time Difference Calculator */}
      <section className="rounded-2xl bg-white dark:bg-[#131A2A] border border-[#E5E7EB] dark:border-white/10 p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-[#111827] dark:text-white">
            Tính chênh lệch giờ làm bài
          </h2>
          <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
            Xác định nhanh tổng số phút giữa giờ phát đề và giờ thu bài.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1">
            <span className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              Giờ bắt đầu
            </span>
            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] font-mono tabular-nums text-base text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </label>
          <label className="space-y-1">
            <span className="text-xs font-medium text-[#4B5563] dark:text-[#94A3B8]">
              Giờ kết thúc
            </span>
            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-[#E5E7EB] dark:border-white/10 bg-[#F6F7FB] dark:bg-[#0B0F19] font-mono tabular-nums text-base text-[#111827] dark:text-white focus:outline-none focus:border-[#4F46E5]"
            />
          </label>
        </div>

        {timeDiff && (
          <div className="p-4 rounded-xl bg-[#F6F7FB] dark:bg-[#0B0F19] border border-[#E5E7EB] dark:border-white/10 text-center space-y-1">
            <div className="text-xs text-[#6B7280] dark:text-[#94A3B8]">Tổng thời gian</div>
            <div className="font-mono tabular-nums text-3xl font-bold text-[#4F46E5] dark:text-[#818CF8]">
              {timeDiff.totalMinutes} phút
            </div>
            <div className="text-xs text-[#4B5563] dark:text-[#94A3B8] tabular-nums">
              {timeDiff.h} giờ {String(timeDiff.m).padStart(2, '0')} phút
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
