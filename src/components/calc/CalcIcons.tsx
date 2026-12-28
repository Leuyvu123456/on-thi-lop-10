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
        <svg viewBox="0 0 36 22" className="w-[34px] h-[20px]" fill="currentColor" aria-hidden="true">
          {/* × */}
          <path d="M5.2 2.4L7.2 0.4 10 3.2 12.8 0.4 14.8 2.4 12 5.2 14.8 8 12.8 10 10 7.2 7.2 10 5.2 8 8 5.2z" />
          {/* ÷ */}
          <circle cx="25.5" cy="2.1" r="1.7" />
          <rect x="20.4" y="4.3" width="10.2" height="2.1" />
          <circle cx="25.5" cy="8.6" r="1.7" />
          {/* + */}
          <rect x="8.8" y="12.2" width="2.4" height="9.2" />
          <rect x="5.4" y="15.6" width="9.2" height="2.4" />
          {/* − */}
          <rect x="20.4" y="15.6" width="10.2" height="2.4" />
        </svg>
      );
    case 'complex':
      return (
        <svg viewBox="0 0 38 22" className="w-[35px] h-[20px]" fill="none" stroke="currentColor" aria-hidden="true">
          {/* boxed bold i */}
          <rect x="2" y="2" width="13.5" height="18" strokeWidth="1.9" />
          <circle cx="8.8" cy="6.2" r="1.5" fill="currentColor" stroke="none" />
          <line x1="8.8" y1="9.6" x2="8.8" y2="16.5" strokeWidth="2.4" />
          <line x1="6.4" y1="16.5" x2="11.2" y2="16.5" strokeWidth="1.8" />
          {/* bold angle ∠ with arc */}
          <polyline points="35,4.2 19.5,18.5 35.8,18.5" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M26.8 18.5 A7 7 0 0 0 24.8 13.4" strokeWidth="1.8" />
        </svg>
      );
    case 'base':
      return (
        <svg viewBox="0 0 40 22" className="w-[36px] h-[20px]" fill="currentColor" aria-hidden="true">
          <text x="9" y="9.8" fontSize="10.5" fontWeight="800" fontFamily="monospace" textAnchor="middle">2</text>
          <text x="29" y="9.8" fontSize="10.5" fontWeight="800" fontFamily="monospace" textAnchor="middle">8</text>
          <text x="9.5" y="20.2" fontSize="9.8" fontWeight="800" fontFamily="monospace" textAnchor="middle">10</text>
          <text x="29.5" y="20.2" fontSize="9.8" fontWeight="800" fontFamily="monospace" textAnchor="middle">16</text>
        </svg>
      );
    case 'matrix':
      return (
        <svg viewBox="0 0 40 22" className="w-[36px] h-[20px]" fill="none" stroke="currentColor" aria-hidden="true">
          <polyline points="7.5,2 2.5,2 2.5,20 7.5,20" strokeWidth="2.1" />
          <polyline points="32.5,2 37.5,2 37.5,20 32.5,20" strokeWidth="2.1" />
          {/* bold 田 grid */}
          <rect x="11.2" y="3.5" width="17.6" height="15" strokeWidth="1.8" />
          <line x1="20" y1="3.5" x2="20" y2="18.5" strokeWidth="1.8" />
          <line x1="11.2" y1="11" x2="28.8" y2="11" strokeWidth="1.8" />
        </svg>
      );
    case 'vector':
      return (
        <svg viewBox="0 0 38 22" className="w-[35px] h-[20px]" fill="none" stroke="currentColor" aria-hidden="true">
          {/* axes & bold vector arrow */}
          <line x1="4" y1="18.8" x2="19.5" y2="3.2" strokeWidth="2.1" strokeLinecap="round" />
          <polyline points="13.8,3.2 19.8,2.9 19.5,8.8" strokeWidth="2" strokeLinejoin="round" />
          <line x1="4" y1="18.8" x2="21.5" y2="18.8" strokeWidth="1.8" />
          <line x1="4" y1="18.8" x2="4" y2="5.5" strokeWidth="1.8" />
          {/* bold italic v */}
          <text x="30" y="17.2" fontSize="16.5" fontWeight="800" fontStyle="italic" fontFamily="serif" fill="currentColor" stroke="none" textAnchor="middle">v</text>
        </svg>
      );
    case 'stats':
      return (
        <svg viewBox="0 0 38 22" className="w-[35px] h-[20px]" fill="currentColor" aria-hidden="true">
          <rect x="2" y="18.5" width="34" height="2.2" />
          <rect x="4" y="9" width="5.8" height="9.8" />
          <rect x="12" y="2.2" width="5.8" height="16.6" />
          <rect x="20" y="11.2" width="5.8" height="7.6" />
          <rect x="28" y="5.2" width="5.8" height="13.6" />
        </svg>
      );
    case 'dist':
      return (
        <svg viewBox="0 0 40 22" className="w-[36px] h-[20px]" fill="none" stroke="currentColor" aria-hidden="true">
          <line x1="1.5" y1="18.8" x2="38.5" y2="18.8" strokeWidth="1.8" />
          <line x1="20" y1="1.8" x2="20" y2="19.2" strokeWidth="1.6" strokeDasharray="2.2 1.4" />
          <path d="M2.5 18.4 C10 18.4, 13.4 2.8, 20 2.8 C26.6 2.8, 30 18.4, 37.5 18.4" strokeWidth="2.1" />
        </svg>
      );
    case 'spreadsheet':
      return (
        <svg viewBox="0 0 38 22" className="w-[35px] h-[20px]" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="2" y="2" width="34" height="18" strokeWidth="1.9" />
          <rect x="2" y="2" width="34" height="5.8" fill="currentColor" stroke="none" opacity="0.26" />
          <line x1="2" y1="8" x2="36" y2="8" strokeWidth="1.7" />
          <line x1="2" y1="14" x2="36" y2="14" strokeWidth="1.7" />
          <line x1="13.3" y1="2" x2="13.3" y2="20" strokeWidth="1.7" />
          <line x1="24.7" y1="2" x2="24.7" y2="20" strokeWidth="1.7" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 40 22" className="w-[36px] h-[20px]" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="2" y="1.8" width="36" height="18.4" strokeWidth="1.8" />
          <line x1="20" y1="1.8" x2="20" y2="20.2" strokeWidth="1.6" />
          <line x1="2" y1="10.8" x2="38" y2="10.8" strokeWidth="1.5" />
          <text x="11" y="8.6" fontSize="6.6" fontWeight="800" fontFamily="monospace" fill="currentColor" stroke="none" textAnchor="middle">f(x)</text>
          <text x="29" y="8.6" fontSize="6.6" fontWeight="800" fontFamily="monospace" fill="currentColor" stroke="none" textAnchor="middle">g(x)</text>
          <rect x="5" y="13.5" width="12" height="1.8" fill="currentColor" stroke="none" />
          <rect x="23" y="13.5" width="12" height="1.8" fill="currentColor" stroke="none" />
          <rect x="5" y="16.5" width="12" height="1.8" fill="currentColor" stroke="none" />
          <rect x="23" y="16.5" width="12" height="1.8" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'eqn':
      return (
        <svg viewBox="0 0 42 22" className="w-[37px] h-[20px]" fill="currentColor" aria-hidden="true">
          <text x="21" y="16.2" fontSize="14.2" fontWeight="800" fontFamily="serif" fontStyle="italic" textAnchor="middle" letterSpacing="-0.5">xy=0</text>
        </svg>
      );
    case 'ineq':
      return (
        <svg viewBox="0 0 42 22" className="w-[37px] h-[20px]" fill="currentColor" aria-hidden="true">
          <text x="21" y="16.5" fontSize="12.5" fontWeight="800" fontFamily="serif" textAnchor="middle" letterSpacing="-0.4">
            <tspan fontStyle="italic">ax</tspan>
            <tspan dy="-5.2" fontSize="8.2">2</tspan>
            <tspan dy="5.2">&gt;0</tspan>
          </text>
        </svg>
      );
    case 'ratio':
      return (
        <svg viewBox="0 0 42 22" className="w-[37px] h-[20px]" fill="currentColor" aria-hidden="true">
          <text x="21" y="9.6" fontSize="9.8" fontWeight="800" fontFamily="monospace" textAnchor="middle">a:b=</text>
          <text x="21" y="20.2" fontSize="9.8" fontWeight="800" fontFamily="monospace" textAnchor="middle">X:d</text>
        </svg>
      );
  }
}

/* ====== SVG KEYCAP TEMPLATES WITH HOLLOW/DASHED SQUARES □ ====== */

export function KeyIntegral() {
  return (
    <svg viewBox="0 0 34 20" className="w-[33px] h-[19.5px] pointer-events-none" aria-hidden="true">
      <path d="M8.5 2.4 C6.9 2.4 6.2 3.8 5.9 6.6 L4.6 13.8 C4.2 16.5 3.5 17.8 2 17.8" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <rect x="10.2" y="1.4" width="5.2" height="5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1.6 1" />
      <rect x="7.4" y="13.8" width="5.2" height="5" fill="none" stroke="currentColor" strokeWidth="1.1" strokeDasharray="1.6 1" />
      <rect x="12.2" y="7.2" width="6.2" height="5.8" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <text x="20.4" y="13" fontSize="8.6" fill="currentColor" fontFamily="'Times New Roman', serif" fontStyle="italic" fontWeight="700">dx</text>
    </svg>
  );
}

export function KeyFraction() {
  return (
    <svg viewBox="0 0 26 20" className="w-[24px] h-[19px] pointer-events-none" aria-hidden="true">
      <rect x="8" y="1.2" width="10" height="6.8" fill="none" stroke="currentColor" strokeWidth="1.35" />
      <line x1="2.5" y1="10" x2="23.5" y2="10" stroke="currentColor" strokeWidth="1.7" />
      <rect x="8" y="12" width="10" height="6.8" fill="none" stroke="currentColor" strokeWidth="1.35" strokeDasharray="2 1.2" />
    </svg>
  );
}

export function KeySqrt() {
  return (
    <svg viewBox="0 0 28 20" className="w-[26px] h-[19px] pointer-events-none" aria-hidden="true">
      <polyline points="1.8,11.6 5.2,11.6 8.4,18 13,3.2 26,3.2" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round" />
      <rect x="14.5" y="6.8" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 1.2" />
    </svg>
  );
}

export function KeyPowerBox() {
  return (
    <svg viewBox="0 0 28 20" className="w-[26px] h-[19px] pointer-events-none" aria-hidden="true">
      <text x="8.5" y="17" fontSize="16.5" fill="currentColor" fontFamily="'Times New Roman', serif" fontStyle="italic" fontWeight="700" textAnchor="middle">x</text>
      <rect x="14.8" y="1.8" width="8.6" height="7.8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeDasharray="1.8 1.1" />
    </svg>
  );
}

export function KeyLogBase() {
  return (
    <svg viewBox="0 0 40 20" className="w-[37px] h-[19px] pointer-events-none" aria-hidden="true">
      <text x="0.5" y="13.8" fontSize="11.2" fill="currentColor" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" letterSpacing="-0.3">log</text>
      {/* subscript hollow base square */}
      <rect x="19.6" y="11" width="5.8" height="5.8" fill="none" stroke="currentColor" strokeWidth="1.2" />
      {/* main argument hollow square */}
      <rect x="27.8" y="4.2" width="8.6" height="9.2" fill="none" stroke="currentColor" strokeWidth="1.25" strokeDasharray="1.8 1" />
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

export function LegendRecurringBox() {
  return (
    <svg viewBox="0 0 18 11" className="w-[16px] h-[9.5px] pointer-events-none" aria-hidden="true">
      <path d="M4.2 1.2 C2.2 3.2 2.2 7.8 4.2 9.8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="6" y="2.4" width="6" height="6.2" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1.5 0.9" />
      <path d="M13.8 1.2 C15.8 3.2 15.8 7.8 13.8 9.8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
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
