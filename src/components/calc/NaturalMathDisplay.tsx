import type { ReactNode, RefObject } from 'react';
import type { CursorState, ExprNode, ExprSlotName } from '../../utils/mathAst';

/**
 * Recursive Math AST renderer for the ClassWiz #c4d0bb monochrome LCD.
 * Guarantees at most ONE `<span ref={cursorRef} className="lcd-cursor" />`
 * matching the exact (parentId, slot, index) CursorState.
 */

interface RenderCtx {
  cursor: CursorState;
  showCursor: boolean;
  cursorRef?: RefObject<HTMLSpanElement | null>;
}

function CursorBar({ cursorRef }: { cursorRef?: RefObject<HTMLSpanElement | null> }) {
  return (
    <span
      ref={cursorRef}
      className="lcd-cursor inline-block w-[1.8px] h-[1.12em] bg-[#141c13] align-middle mx-[0.5px] shrink-0 animate-pulse"
      aria-hidden="true"
    />
  );
}

function EmptySlotBox({ active, cursorRef }: { active: boolean; cursorRef?: RefObject<HTMLSpanElement | null> }) {
  if (active) {
    return (
      <span className="inline-flex items-center justify-center min-w-[0.58em] h-[0.84em] border border-dashed border-[#141c13]/60 px-[1px] align-middle">
        <CursorBar cursorRef={cursorRef} />
      </span>
    );
  }
  return (
    <span
      className="inline-block w-[0.56em] h-[0.78em] border border-dashed border-[#141c13]/80 align-middle"
      aria-hidden="true"
    />
  );
}

function formatCharDisplay(val: string): string {
  switch (val) {
    case '*':
      return '×';
    case '-':
      return '−';
    case 'asin(':
      return 'sin⁻¹(';
    case 'acos(':
      return 'cos⁻¹(';
    case 'atan(':
      return 'tan⁻¹(';
    case 'RanInt#(':
      return 'RanInt(';
    case 'pi':
      return 'π';
    default:
      return val;
  }
}

/** Auto-stretching SVG radical sign that matches the exact rendered height of its body */
function StretchingRadicalSvg({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 24"
      preserveAspectRatio="none"
      className={`${small ? 'w-[7px]' : 'w-[9px]'} self-stretch shrink-0 -mr-[0.5px]`}
      aria-hidden="true"
    >
      <polyline
        points="0.5,14.5 2.4,13.2 5,22.8 11.6,0.9"
        fill="none"
        stroke="#141c13"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Auto-stretching SVG integral sign ∫ */
function StretchingIntegralSvg() {
  return (
    <svg
      viewBox="0 0 10 30"
      preserveAspectRatio="none"
      className="w-[8px] self-stretch shrink-0 min-h-[24px]"
      aria-hidden="true"
    >
      <path
        d="M8.6 2 C6.4 2 5.7 3.8 5.4 8.5 L4.6 21.5 C4.3 26.2 3.6 28 1.4 28"
        fill="none"
        stroke="#141c13"
        strokeWidth="1.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function renderSlot(
  nodes: ExprNode[],
  parentId: string | 'ROOT',
  slot: ExprSlotName,
  ctx: RenderCtx,
  depth: number,
  allowEmptyPlaceholder = true
): ReactNode {
  const isCursorInSlot =
    ctx.showCursor && ctx.cursor.parentId === parentId && ctx.cursor.slot === slot;

  if (nodes.length === 0) {
    if (isCursorInSlot) {
      return allowEmptyPlaceholder ? (
        <EmptySlotBox active cursorRef={ctx.cursorRef} />
      ) : (
        <CursorBar cursorRef={ctx.cursorRef} />
      );
    }
    return allowEmptyPlaceholder ? <EmptySlotBox active={false} /> : null;
  }

  const out: ReactNode[] = [];
  for (let i = 0; i < nodes.length; i += 1) {
    if (isCursorInSlot && ctx.cursor.index === i) {
      out.push(<CursorBar key={`cur-${parentId}-${slot}-${i}`} cursorRef={ctx.cursorRef} />);
    }
    out.push(renderNode(nodes[i], ctx, depth));
  }
  if (isCursorInSlot && ctx.cursor.index === nodes.length) {
    out.push(<CursorBar key={`cur-${parentId}-${slot}-end`} cursorRef={ctx.cursorRef} />);
  }
  return out;
}

function renderNode(node: ExprNode, ctx: RenderCtx, depth: number): ReactNode {
  switch (node.type) {
    case 'char':
      return (
        <span key={node.id} className="whitespace-pre leading-[1.15]">
          {formatCharDisplay(node.value)}
        </span>
      );

    case 'fraction':
      return (
        <span
          key={node.id}
          className="inline-flex flex-col items-center justify-center align-middle mx-[2px] leading-[1.05]"
          style={{ fontSize: depth > 1 ? '0.84em' : '0.82em' }}
        >
          <span className="inline-flex items-center justify-center px-[3px] pb-[1.5px] border-b-[1.25px] border-[#141c13] min-w-[12px] min-h-[12px]">
            {renderSlot(node.num, node.id, 'num', ctx, depth + 1, true)}
          </span>
          <span className="inline-flex items-center justify-center px-[3px] pt-[1.5px] min-w-[12px] min-h-[12px]">
            {renderSlot(node.den, node.id, 'den', ctx, depth + 1, true)}
          </span>
        </span>
      );

    case 'mixedFraction':
      return (
        <span
          key={node.id}
          className="inline-flex items-center align-middle mx-[2px] gap-[2px]"
        >
          <span className="inline-flex items-center">
            {renderSlot(node.whole, node.id, 'whole', ctx, depth + 1, true)}
          </span>
          <span
            className="inline-flex flex-col items-center justify-center leading-[1.05]"
            style={{ fontSize: depth > 1 ? '0.8em' : '0.78em' }}
          >
            <span className="inline-flex items-center justify-center px-[3px] pb-[1.5px] border-b-[1.25px] border-[#141c13] min-w-[12px] min-h-[11px]">
              {renderSlot(node.num, node.id, 'num', ctx, depth + 1, true)}
            </span>
            <span className="inline-flex items-center justify-center px-[3px] pt-[1.5px] min-w-[12px] min-h-[11px]">
              {renderSlot(node.den, node.id, 'den', ctx, depth + 1, true)}
            </span>
          </span>
        </span>
      );

    case 'sqrt':
      return (
        <span
          key={node.id}
          className="inline-flex items-stretch align-middle mx-[1px] pt-[1px]"
        >
          <StretchingRadicalSvg small={depth > 1} />
          <span className="inline-flex items-center border-t-[1.35px] border-[#141c13] px-[2px] pt-[1.5px] pb-[0.5px] min-w-[10px]">
            {renderSlot(node.body, node.id, 'body', ctx, depth + 1, true)}
          </span>
        </span>
      );

    case 'nthRoot':
      return (
        <span
          key={node.id}
          className="inline-flex items-stretch align-middle mx-[1px] pt-[2px]"
        >
          <span
            className="inline-flex items-start justify-end leading-none mr-[-2px] -mt-[1px] pr-[1px] font-semibold z-10"
            style={{ fontSize: '0.62em' }}
          >
            {renderSlot(node.degree, node.id, 'degree', ctx, depth + 1, true)}
          </span>
          <StretchingRadicalSvg small={depth > 1} />
          <span className="inline-flex items-center border-t-[1.35px] border-[#141c13] px-[2px] pt-[1.5px] pb-[0.5px] min-w-[10px]">
            {renderSlot(node.body, node.id, 'body', ctx, depth + 1, true)}
          </span>
        </span>
      );

    case 'power':
      return (
        <span
          key={node.id}
          className="inline-flex items-baseline align-baseline mx-[0.5px]"
        >
          <span className="inline-flex items-center leading-[1.1]">
            {renderSlot(node.base, node.id, 'base', ctx, depth + 1, true)}
          </span>
          <sup
            data-power-exp="true"
            className="inline-flex items-center leading-none font-bold ml-[0.5px]"
            style={{
              fontSize: depth === 0 ? '0.68em' : depth === 1 ? '0.78em' : '0.88em',
              verticalAlign: 'baseline',
              transform: 'translateY(-0.42em)',
            }}
          >
            {renderSlot(node.exp, node.id, 'exp', ctx, depth + 1, true)}
          </sup>
        </span>
      );

    case 'log':
      return (
        <span key={node.id} className="inline-flex items-center align-middle mx-[1px]">
          <span className="font-semibold leading-none">log</span>
          <sub
            className="inline-flex items-center leading-none font-semibold mx-[1px]"
            style={{ fontSize: '0.66em', verticalAlign: '-0.28em' }}
          >
            {renderSlot(node.base, node.id, 'base', ctx, depth + 1, true)}
          </sub>
          <span className="leading-none">(</span>
          <span className="inline-flex items-center">
            {renderSlot(node.body, node.id, 'body', ctx, depth + 1, true)}
          </span>
          <span className="leading-none">)</span>
        </span>
      );

    case 'integral':
      return (
        <span key={node.id} className="inline-flex items-stretch align-middle mx-[1px] gap-[1px]">
          <span className="inline-flex items-stretch">
            <StretchingIntegralSvg />
            <span className="inline-flex flex-col justify-between leading-none py-[0px] pl-[1px] min-h-[24px]" style={{ fontSize: '0.62em' }}>
              <span className="inline-flex items-center">
                {renderSlot(node.upper, node.id, 'upper', ctx, depth + 1, true)}
              </span>
              <span className="inline-flex items-center">
                {renderSlot(node.lower, node.id, 'lower', ctx, depth + 1, true)}
              </span>
            </span>
          </span>
          <span className="inline-flex items-center px-[1px]">
            {renderSlot(node.body, node.id, 'body', ctx, depth + 1, true)}
          </span>
          <span className="inline-flex items-center font-serif italic text-[0.86em] pl-[1px]">
            dx
          </span>
        </span>
      );

    case 'sum':
    case 'prod': {
      const symbol = node.type === 'sum' ? '∑' : '∏';
      return (
        <span key={node.id} className="inline-flex items-center align-middle mx-[1px] gap-[2px]">
          <span className="inline-flex flex-col items-center leading-none">
            <span className="inline-flex items-center justify-center mb-[1px]" style={{ fontSize: '0.6em' }}>
              {renderSlot(node.upper, node.id, 'upper', ctx, depth + 1, true)}
            </span>
            <span className="font-serif font-semibold text-[1.3em] leading-[0.88] text-[#141c13]">
              {symbol}
            </span>
            <span className="inline-flex items-center justify-center mt-[1px]" style={{ fontSize: '0.58em' }}>
              <span className="font-serif italic pr-[1px]">x=</span>
              {renderSlot(node.lower, node.id, 'lower', ctx, depth + 1, true)}
            </span>
          </span>
          <span className="leading-none">(</span>
          <span className="inline-flex items-center">
            {renderSlot(node.body, node.id, 'body', ctx, depth + 1, true)}
          </span>
          <span className="leading-none">)</span>
        </span>
      );
    }

    case 'abs':
      return (
        <span
          key={node.id}
          className="inline-flex items-center align-middle mx-[1px] px-[2px] border-l-[1.35px] border-r-[1.35px] border-[#141c13] min-w-[10px]"
        >
          {renderSlot(node.body, node.id, 'body', ctx, depth + 1, true)}
        </span>
      );

    case 'recurring':
      return (
        <span
          key={node.id}
          className="inline-flex items-baseline align-baseline mx-[0.5px]"
        >
          <span style={{ fontSize: '0.72em', verticalAlign: '0.12em', margin: '0 0.5px' }}>(</span>
          <span className="inline-flex items-center leading-none">
            {renderSlot(node.digits, node.id, 'digits', ctx, depth + 1, true)}
          </span>
          <span style={{ fontSize: '0.72em', verticalAlign: '0.12em', margin: '0 0.5px' }}>)</span>
        </span>
      );
  }
}

export function NaturalMathExpr({
  nodes,
  cursor,
  showCursor,
  cursorRef,
}: {
  nodes: ExprNode[];
  cursor: CursorState;
  showCursor: boolean;
  cursorRef?: RefObject<HTMLSpanElement | null>;
}) {
  return (
    <span className="inline-flex items-center font-mono text-[21px] font-bold leading-[1.3] tracking-[-0.025em] text-[#141c13] min-h-[26px] whitespace-nowrap">
      {renderSlot(nodes, 'ROOT', 'main', { cursor, showCursor, cursorRef }, 0, false)}
    </span>
  );
}

/** Stacked fraction, repeating decimal, scientific notation & exact radical renderer for LCD result area */
export function NaturalMathResult({ text }: { text: string }) {
  // Pure fraction: -96/5
  const fracMatch = text.match(/^(-?)(\d+)\/(\d+)$/);
  if (fracMatch) {
    const [, sign, num, den] = fracMatch;
    return (
      <span className="inline-flex items-center gap-[3px] font-mono font-bold text-[#141c13] text-[20px]">
        {sign && <span className="text-[20px] leading-none">−</span>}
        <span className="inline-flex flex-col items-center leading-[1.02] text-[15px]">
          <span className="px-[4px] pb-[1.5px] border-b-[1.8px] border-[#141c13]">{num}</span>
          <span className="px-[4px] pt-[1.5px]">{den}</span>
        </span>
      </span>
    );
  }

  // Exact radical fraction: -2√3/5 or √2/2
  const radFracMatch = text.match(/^(-?)(\d*)√(\d+)\/(\d+)$/);
  if (radFracMatch) {
    const [, sign, coeff, rad, den] = radFracMatch;
    return (
      <span className="inline-flex items-center gap-[3px] font-mono font-bold text-[#141c13] text-[20px]">
        {sign && <span className="text-[20px] leading-none">−</span>}
        <span className="inline-flex flex-col items-center leading-[1.02] text-[14px]">
          <span className="inline-flex items-center px-[4px] pb-[1.5px] border-b-[1.7px] border-[#141c13]">
            <span>{coeff}</span>
            <span className="inline-flex items-stretch">
              <StretchingRadicalSvg small />
              <span className="border-t-[1.6px] border-[#141c13] px-[2px] leading-none">{rad}</span>
            </span>
          </span>
          <span className="px-[4px] pt-[1.5px]">{den}</span>
        </span>
      </span>
    );
  }

  // Exact radical: 2√2 or -√3
  const radMatch = text.match(/^(-?)(\d*)√(\d+)$/);
  if (radMatch) {
    const [, sign, coeff, rad] = radMatch;
    return (
      <span className="inline-flex items-center font-mono font-bold text-[#141c13] text-[24px] leading-none">
        {sign && <span>−</span>}
        <span>{coeff}</span>
        <span className="inline-flex items-stretch ml-[1px]">
          <StretchingRadicalSvg />
          <span className="border-t-[2px] border-[#141c13] px-[2px] pt-[1px] leading-none">
            {rad}
          </span>
        </span>
      </span>
    );
  }

  // Mixed fraction: -1 2/3
  const mixedMatch = text.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mixedMatch) {
    const [, sign, whole, num, den] = mixedMatch;
    return (
      <span className="inline-flex items-center gap-[3px] font-mono font-bold text-[#141c13] text-[20px]">
        <span className="text-[20px] leading-none">
          {sign ? '−' : ''}
          {whole}
        </span>
        <span className="inline-flex flex-col items-center leading-[1.02] text-[14px]">
          <span className="px-[3px] pb-[1.5px] border-b-[1.7px] border-[#141c13]">{num}</span>
          <span className="px-[3px] pt-[1.5px]">{den}</span>
        </span>
      </span>
    );
  }

  // Scientific notation: 4.011991915×10^99 or 1.371742112×10^-3
  const sciMatch = text.match(/^(-?\d+(?:\.\d+)?)×10\^(-?\d+)$/);
  if (sciMatch) {
    const [, mant, exp] = sciMatch;
    return (
      <span className="inline-flex items-baseline font-mono font-bold tabular-nums tracking-[-0.04em] text-[#141c13] whitespace-nowrap leading-none text-[21px]">
        <span>{mant.replace(/-/g, '−')}</span>
        <span className="text-[0.82em] ml-[1px]">×10</span>
        <sup
          className="text-[0.64em] font-bold leading-none ml-[0.5px]"
          style={{ verticalAlign: '0.52em' }}
        >
          {exp.replace(/-/g, '−')}
        </sup>
      </span>
    );
  }

  // Repeating decimal: 9.(65) or 0.1(6) with elevated mini Casio parens
  const repMatch = text.match(/^(-?\d*\.\d*)\((\d+)\)$/);
  if (repMatch) {
    const [, head, period] = repMatch;
    const sizeCls =
      text.length > 15 ? 'text-[17px]' : text.length > 11 ? 'text-[22px]' : 'text-[28px]';
    return (
      <span
        className={`inline-flex items-baseline font-mono font-bold tabular-nums tracking-[-0.03em] text-[#141c13] whitespace-nowrap leading-none ${sizeCls}`}
      >
        <span>{head.replace(/-/g, '−')}</span>
        <span style={{ fontSize: '0.72em', verticalAlign: '0.12em', margin: '0 0.5px' }}>(</span>
        <span>{period}</span>
        <span style={{ fontSize: '0.72em', verticalAlign: '0.12em', margin: '0 0.5px' }}>)</span>
      </span>
    );
  }

  return (
    <span className="font-mono font-bold tabular-nums tracking-[-0.03em] text-[#141c13]">
      {text.replace(/-/g, '−')}
    </span>
  );
}
