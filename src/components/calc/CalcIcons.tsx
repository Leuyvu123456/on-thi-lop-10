/**
 * Authentic CASIO fx-580VN X SVG keycap symbols (dashed/hollow squares □)
 * and 12 monochrome ClassWiz MENU mode icons.
 */

export type MenuIconKind =
  | 'calc'
  | 'complex'
  | 'base'
  | 'matrix'
  | 'vector'
  | 'stats'
  | 'dist'
  | 'spreadsheet'
  | 'table'
  | 'eqn'
  | 'ineq'
  | 'ratio';

export function ClassWizMenuIcon({ kind }: { kind: MenuIconKind }) {
  switch (kind) {
    case 'calc':
      return (
        <svg viewBox="0 0 22 18" className="w-[20px] h-[16px]" fill="currentColor" aria-hidden="true">
          {/* × */}
          <path d="M3.2 2.4L4.4 1.2 6 2.8 7.6 1.2 8.8 2.4 7.2 4 8.8 5.6 7.6 6.8 6 5.2 4.4 6.8 3.2 5.6 4.8 4z" />
          {/* ÷ */}
          <circle cx="15.5" cy="1.8" r="1.15" />
          <rect x="12.2" y="3.3" width="6.6" height="1.4" />
          <circle cx="15.5" cy="6.2" r="1.15" />
          {/* + */}
          <rect x="5.2" y="10.2" width="1.6" height="6.4" />
          <rect x="2.8" y="12.6" width="6.4" height="1.6" />
          {/* − */}
          <rect x="12.2" y="12.6" width="6.6" height="1.6" />
        </svg>
      );
    case 'complex':
      return (
        <svg viewBox="0 0 26 18" className="w-[22px] h-[15px]" fill="none" stroke="currentColor" aria-hidden="true">
          {/* boxed i */}
          <rect x="1.2" y="2.2" width="9.2" height="13.6" strokeWidth="1.4" />
          <circle cx="5.8" cy="5.6" r="1" fill="currentColor" stroke="none" />
          <line x1="5.8" y1="8.2" x2="5.8" y2="13.2" strokeWidth="1.8" />
          <line x1="4.4" y1="13.2" x2="7.2" y2="13.2" strokeWidth="1.3" />
          {/* angle ∠ with arc */}
          <polyline points="23.5,4.2 13.5,14.5 24,14.5" strokeWidth="1.6" />
          <path d="M18.2 14.5 A4.6 4.6 0 0 0 16.9 11.2" strokeWidth="1.2" />
        </svg>
      );
    case 'base':
      return (
        <svg viewBox="0 0 28 18" className="w-[25px] h-[16px]" fill="currentColor" aria-hidden="true">
          <text x="5.5" y="7.8" fontSize="8" fontWeight="700" fontFamily="monospace" textAnchor="middle">2</text>
          <text x="19" y="7.8" fontSize="8" fontWeight="700" fontFamily="monospace" textAnchor="middle">8</text>
          <text x="6.5" y="16" fontSize="7.4" fontWeight="700" fontFamily="monospace" textAnchor="middle">10</text>
          <text x="20.5" y="16" fontSize="7.4" fontWeight="700" fontFamily="monospace" textAnchor="middle">16</text>
        </svg>
      );
    case 'matrix':
      return (
        <svg viewBox="0 0 28 18" className="w-[24px] h-[16px]" fill="none" stroke="currentColor" aria-hidden="true">
          <polyline points="5.2,2.2 2,2.2 2,15.8 5.2,15.8" strokeWidth="1.6" />
          <polyline points="22.8,2.2 26,2.2 26,15.8 22.8,15.8" strokeWidth="1.6" />
          {/* 田 grid */}
          <rect x="8.2" y="3.5" width="11.6" height="11" strokeWidth="1.4" />
          <line x1="14" y1="3.5" x2="14" y2="14.5" strokeWidth="1.4" />
          <line x1="8.2" y1="9" x2="19.8" y2="9" strokeWidth="1.4" />
        </svg>
      );
    case 'vector':
      return (
        <svg viewBox="0 0 26 18" className="w-[22px] h-[15px]" fill="none" stroke="currentColor" aria-hidden="true">
          {/* two rays / axes ↗ */}
          <line x1="4" y1="14.5" x2="14" y2="3.5" strokeWidth="1.6" />
          <polyline points="10.2,3.5 14.3,3.2 14.2,7.2" strokeWidth="1.5" />
          <line x1="4" y1="14.5" x2="16.5" y2="14.5" strokeWidth="1.4" />
          <line x1="4" y1="14.5" x2="4" y2="5" strokeWidth="1.4" />
          {/* v */}
          <text x="20.5" y="13.5" fontSize="11.5" fontWeight="700" fontStyle="italic" fontFamily="serif" fill="currentColor" stroke="none" textAnchor="middle">v</text>
        </svg>
      );
    case 'stats':
      return (
        <svg viewBox="0 0 26 18" className="w-[22px] h-[15px]" fill="currentColor" aria-hidden="true">
          <rect x="2" y="14.5" width="22" height="1.4" />
          <rect x="3.5" y="7" width="3.6" height="7.5" />
          <rect x="8.8" y="2.5" width="3.6" height="12" />
          <rect x="14.1" y="9" width="3.6" height="5.5" />
          <rect x="19.4" y="4.5" width="3.6" height="10" />
        </svg>
      );
    case 'dist':
      return (
        <svg viewBox="0 0 28 18" className="w-[24px] h-[15px]" fill="none" stroke="currentColor" aria-hidden="true">
          <line x1="1.5" y1="14.5" x2="26.5" y2="14.5" strokeWidth="1.2" />
          <line x1="14" y1="1.8" x2="14" y2="15" strokeWidth="1" strokeDasharray="2 1.2" />
          <path d="M2.5 14.3 C7.2 14.3, 9.6 3, 14 3 C18.4 3, 20.8 14.3, 25.5 14.3" strokeWidth="1.7" />
        </svg>
      );
    case 'spreadsheet':
      return (
        <svg viewBox="0 0 26 18" className="w-[22px] h-[15px]" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="2" y="2" width="22" height="14" strokeWidth="1.5" />
          <rect x="2" y="2" width="22" height="4" fill="currentColor" stroke="none" opacity="0.28" />
          <line x1="2" y1="6.2" x2="24" y2="6.2" strokeWidth="1.2" />
          <line x1="2" y1="11.1" x2="24" y2="11.1" strokeWidth="1.2" />
          <line x1="9.3" y1="2" x2="9.3" y2="16" strokeWidth="1.2" />
          <line x1="16.7" y1="2" x2="16.7" y2="16" strokeWidth="1.2" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 28 18" className="w-[24px] h-[15px]" fill="currentColor" aria-hidden="true">
          <text x="14" y="8" fontSize="6.7" fontWeight="700" fontFamily="monospace" textAnchor="middle">f(x)</text>
          <text x="14" y="15.8" fontSize="6.7" fontWeight="700" fontFamily="monospace" textAnchor="middle">g(x)</text>
        </svg>
      );
    case 'eqn':
      return (
        <svg viewBox="0 0 28 18" className="w-[24px] h-[15px]" fill="currentColor" aria-hidden="true">
          <text x="14" y="12.5" fontSize="8.8" fontWeight="700" fontFamily="serif" fontStyle="italic" textAnchor="middle">xy=0</text>
        </svg>
      );
    case 'ineq':
      return (
        <svg viewBox="0 0 28 18" className="w-[24px] h-[15px]" fill="currentColor" aria-hidden="true">
          <text x="14" y="13" fontSize="8.4" fontWeight="700" fontFamily="serif" textAnchor="middle">
            <tspan fontStyle="italic">ax</tspan>
            <tspan dy="-3.5" fontSize="5.6">2</tspan>
            <tspan dy="3.5">&gt;0</tspan>
          </text>
        </svg>
      );
    case 'ratio':
      return (
        <svg viewBox="0 0 28 18" className="w-[25px] h-[15px]" fill="currentColor" aria-hidden="true">
          <text x="14" y="8.2" fontSize="7.4" fontWeight="700" fontFamily="monospace" textAnchor="middle">a:b=</text>
          <text x="14" y="16" fontSize="7.4" fontWeight="700" fontFamily="monospace" textAnchor="middle">X:d</text>
        </svg>
      );
  }
}

/* ====== SVG KEYCAP TEMPLATES WITH HOLLOW/DASHED SQUARES □ ====== */

export function KeyIntegral() {
  return (
    <svg viewBox="0 0 32 20" className="w-[27px] h-[17px] pointer-events-none" aria-hidden="true">
      <path d="M9 3.6 C7.6 3.6 7.1 4.6 6.8 7 L5.4 13.8 C5.1 16 4.4 17 3.1 17" stroke="currentColor" strokeWidth="1.45" fill="none" strokeLinecap="round" />
      <rect x="10.4" y="1.6" width="5" height="4.8" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1.6 1" />
      <rect x="7.4" y="13.8" width="5" height="4.8" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1.6 1" />
      <rect x="12.6" y="7.6" width="5.8" height="5.6" fill="none" stroke="currentColor" strokeWidth="1.15" />
      <text x="20.2" y="12.7" fontSize="7" fill="currentColor" fontFamily="serif" fontStyle="italic" fontWeight="600">dx</text>
    </svg>
  );
}

export function KeyFraction() {
  return (
    <svg viewBox="0 0 24 20" className="w-[19px] h-[16px] pointer-events-none" aria-hidden="true">
      <rect x="7.5" y="1.6" width="9" height="6.4" fill="none" stroke="currentColor" strokeWidth="1.15" />
      <line x1="3.5" y1="10" x2="20.5" y2="10" stroke="currentColor" strokeWidth="1.5" />
      <rect x="7.5" y="12" width="9" height="6.4" fill="none" stroke="currentColor" strokeWidth="1.15" strokeDasharray="2 1.2" />
    </svg>
  );
}

export function KeySqrt() {
  return (
    <svg viewBox="0 0 26 20" className="w-[22px] h-[16px] pointer-events-none" aria-hidden="true">
      <polyline points="2.5,11.5 5.2,11.5 8,17.2 12.2,4.2 23.2,4.2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="13.6" y="7" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="2 1.2" />
    </svg>
  );
}

export function KeyPowerBox() {
  return (
    <svg viewBox="0 0 26 20" className="w-[22px] h-[16px] pointer-events-none" aria-hidden="true">
      <text x="8" y="16" fontSize="14" fill="currentColor" fontFamily="serif" fontStyle="italic" fontWeight="600" textAnchor="middle">x</text>
      <rect x="13.6" y="2.8" width="7.2" height="6.6" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1.8 1.1" />
    </svg>
  );
}

export function KeyLogBase() {
  return (
    <svg viewBox="0 0 38 20" className="w-[33px] h-[17px] pointer-events-none" aria-hidden="true">
      <text x="1" y="13.2" fontSize="9.8" fill="currentColor" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="600">log</text>
      {/* subscript hollow base square */}
      <rect x="18.2" y="11" width="5.2" height="5.2" fill="none" stroke="currentColor" strokeWidth="1.05" />
      {/* main argument hollow square, clearly separated */}
      <rect x="25.8" y="5.2" width="7.2" height="7.8" fill="none" stroke="currentColor" strokeWidth="1.05" strokeDasharray="1.8 1" />
    </svg>
  );
}

export function LegendNthRootBox() {
  return (
    <svg viewBox="0 0 26 11" className="w-[23px] h-[9.5px] pointer-events-none" aria-hidden="true">
      {/* tiny raised hollow square/index ^□ */}
      <rect x="1" y="1.4" width="4.4" height="4" fill="none" stroke="currentColor" strokeWidth="0.95" />
      {/* radical sign */}
      <polyline points="4.5,6.8 6.4,6.8 8.3,10 11.4,2.1 22.8,2.1" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      {/* radicand hollow square */}
      <rect x="13.2" y="4.1" width="6.2" height="5.4" fill="none" stroke="currentColor" strokeWidth="0.95" />
    </svg>
  );
}

export function LegendPower10Box() {
  return (
    <svg viewBox="0 0 22 11" className="w-[19px] h-[9.5px] pointer-events-none" aria-hidden="true">
      <text x="0.5" y="9.8" fontSize="8.8" fill="currentColor" fontFamily="system-ui, sans-serif" fontWeight="700">10</text>
      <rect x="11.8" y="1.4" width="5.2" height="4.8" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function LegendAngle() {
  return (
    <svg viewBox="0 0 12 10" className="w-[10.5px] h-[8.5px] pointer-events-none" aria-hidden="true">
      <polyline points="10.2,1.6 1.8,8.5 10.6,8.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.6 8.5 A3.8 3.8 0 0 0 4.6 6" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function LegendApprox() {
  return (
    <svg viewBox="0 0 14 10" className="w-[12px] h-[8.5px] pointer-events-none" aria-hidden="true">
      <path d="M1.5 3.6 Q4.2 1.2 7 3.6 T12.5 3.6" fill="none" stroke="#e0a82e" strokeWidth="1.35" strokeLinecap="round" />
      <path d="M1.5 7.2 Q4.2 4.8 7 7.2 T12.5 7.2" fill="none" stroke="#e0a82e" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

export function LegendCubeRootBox() {
  return (
    <svg viewBox="0 0 24 11" className="w-[21px] h-[9.5px] pointer-events-none" aria-hidden="true">
      <text x="0.5" y="5.5" fontSize="6" fill="currentColor" fontFamily="system-ui, sans-serif" fontWeight="700">3</text>
      <polyline points="4.2,6.8 6,6.8 7.9,10 10.9,2.1 21.8,2.1" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round" />
      <rect x="12.6" y="4.1" width="6.2" height="5.4" fill="none" stroke="currentColor" strokeWidth="0.95" />
    </svg>
  );
}

export function LegendPowerEBox() {
  return (
    <svg viewBox="0 0 18 11" className="w-[16px] h-[9.5px] pointer-events-none" aria-hidden="true">
      <text x="1" y="9.8" fontSize="9.6" fill="currentColor" fontFamily="serif" fontStyle="italic" fontWeight="700">e</text>
      <rect x="8.8" y="1.4" width="5.2" height="4.8" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function LegendMixedFraction() {
  return (
    <svg viewBox="0 0 24 12" className="w-[21px] h-[10px] pointer-events-none" aria-hidden="true">
      {/* whole hollow dashed square */}
      <rect x="1" y="3.2" width="5.8" height="5.6" fill="none" stroke="currentColor" strokeWidth="0.95" strokeDasharray="1.5 0.9" />
      {/* numerator hollow dashed square */}
      <rect x="11.2" y="0.9" width="5.2" height="3.9" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="1.4 0.9" />
      {/* fraction bar */}
      <line x1="9.2" y1="6" x2="18.4" y2="6" stroke="currentColor" strokeWidth="1.05" />
      {/* denominator hollow dashed square */}
      <rect x="11.2" y="7.2" width="5.2" height="3.9" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="1.4 0.9" />
    </svg>
  );
}

export function KeyShiftIntegralDeriv() {
  return (
    <span className="inline-flex items-center font-serif leading-none pointer-events-none">
      <span className="text-[7px] font-bold">d/dx</span>
    </span>
  );
}
