/**
 * Safe recursive-descent math expression evaluator (no eval / Function)
 * tailored for the ONTHI-10 Scientific 580 floating calculator.
 */

export type AngleUnit = 'DEG' | 'RAD' | 'GRAD';

export type VarName = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'x' | 'y' | 'M';
export const VAR_NAMES: VarName[] = ['A', 'B', 'C', 'D', 'E', 'F', 'x', 'y', 'M'];

export interface EvalContext {
  angleUnit: AngleUnit;
  ans: number;
  preAns?: number;
  memory: number;
  x?: number;
  vars?: Partial<Record<VarName, number>>;
}

export interface EvalResult {
  ok: boolean;
  value?: number;
  error?: string;
}

export interface QuadraticSolution {
  kind: 'linear' | 'infinite' | 'none' | 'two-real' | 'double-real' | 'complex';
  delta?: number;
  roots?: [number, number] | [number];
  realPart?: number;
  imagPart?: number;
  vertex?: { x: number; y: number };
  summary: string;
}

export interface CubicSolution {
  kind: 'quadratic' | 'one-real' | 'double-real' | 'triple-real' | 'three-real';
  roots: number[];
  complexNote?: string;
  summary: string;
}

export interface System2Solution {
  kind: 'unique' | 'infinite' | 'none';
  det: number;
  detX: number;
  detY: number;
  x?: number;
  y?: number;
  summary: string;
}

export interface System3Solution {
  kind: 'unique' | 'singular';
  det: number;
  x?: number;
  y?: number;
  z?: number;
  summary: string;
}

export type InequalityOp = '>' | '<' | '>=' | '<=';

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function factorial(n: number): number {
  if (!Number.isFinite(n) || n < 0) return NaN;
  if (Math.abs(n - Math.round(n)) > 1e-10) return NaN;
  const k = Math.round(n);
  if (k > 170) return Infinity;
  let res = 1;
  for (let i = 2; i <= k; i += 1) res *= i;
  return res;
}

export function cleanNumber(val: number): number {
  if (!Number.isFinite(val)) return val;
  if (Math.abs(val) < 1e-12) return 0;
  return Number(val.toPrecision(12));
}

export const MAX_CASIO_VALUE = 1e100;

function formatScientific10(val: number): string {
  const expStr = val.toExponential(9); // 1 non-zero int digit + 9 decimal digits = 10 sig figs
  const [rawMant, rawExp] = expStr.split('e');
  const exp = Number(rawExp);
  if (!Number.isFinite(exp) || exp >= 100) return 'Math ERROR';
  const mant = rawMant.includes('.') ? rawMant.replace(/\.?0+$/, '') : rawMant;
  return `${mant}×10^${exp}`;
}

export function formatCalcNumber(val: number): string {
  if (!Number.isFinite(val) || Math.abs(val) >= MAX_CASIO_VALUE) {
    return 'Math ERROR';
  }
  const c = cleanNumber(val);
  if (c === 0) return '0';
  const abs = Math.abs(c);
  if (abs >= 1e10 || abs < 1e-2) {
    return formatScientific10(c);
  }
  const p = c.toPrecision(10);
  if (p.includes('e') || p.includes('E')) {
    return formatScientific10(Number(p));
  }
  return p.includes('.') ? p.replace(/\.?0+$/, '') : p;
}

/**
 * Remainder-tracking long division to detect exact repeating decimals.
 * e.g. "956/99" -> "9.(65)", "1/6" -> "0.1(6)", "-1/3" -> "-0.(3)".
 * Returns null if terminating or period exceeds maxPeriod / display width.
 */
export function toRepeatingDecimalString(
  fracStr: string,
  maxPeriod = 15,
  maxTotalChars = 20
): string | null {
  const m = fracStr.match(/^(-?)(\d+)\/(\d+)$/);
  if (!m) return null;
  const sign = m[1];
  const num = Number(m[2]);
  const den = Number(m[3]);
  if (!Number.isSafeInteger(num) || !Number.isSafeInteger(den) || den <= 0) return null;

  const intPart = Math.floor(num / den);
  let rem = num % den;
  if (rem === 0) return null;

  const remPos = new Map<number, number>();
  const digits: string[] = [];
  let repeatStart = -1;

  while (rem !== 0) {
    if (remPos.has(rem)) {
      repeatStart = remPos.get(rem)!;
      break;
    }
    if (digits.length > 40) return null;
    remPos.set(rem, digits.length);
    rem *= 10;
    digits.push(String(Math.floor(rem / den)));
    rem %= den;
  }

  if (repeatStart === -1) return null;
  const nonRepeat = digits.slice(0, repeatStart).join('');
  const repeat = digits.slice(repeatStart).join('');
  if (repeat.length === 0 || repeat.length > maxPeriod) return null;

  const out = `${sign}${intPart}.${nonRepeat}(${repeat})`;
  if (out.length > maxTotalChars) return null;
  return out;
}

/**
 * Continued fraction approximation for S⇔D display.
 */
export function toFractionString(val: number, maxDen = 10000): string | null {
  if (!Number.isFinite(val)) return null;
  const c = cleanNumber(val);
  if (Math.abs(c - Math.round(c)) < 1e-11) return null;
  if (Math.abs(c) > 1e7) return null;

  const sign = c < 0 ? '-' : '';
  const x = Math.abs(c);
  let h1 = 1;
  let h2 = 0;
  let k1 = 0;
  let k2 = 1;
  let b = x;

  for (let iter = 0; iter < 24; iter += 1) {
    const a = Math.floor(b);
    const auxH = h1;
    h1 = a * h1 + h2;
    h2 = auxH;
    const auxK = k1;
    k1 = a * k1 + k2;
    k2 = auxK;
    if (k1 > maxDen) return null;
    if (Math.abs(x - h1 / k1) < 1e-9) {
      if (k1 === 1) return null;
      const g = gcd(h1, k1);
      return `${sign}${h1 / g}/${k1 / g}`;
    }
    const diff = b - a;
    if (diff < 1e-12) break;
    b = 1 / diff;
  }
  return null;
}

function lcm(a: number, b: number): number {
  const x = Math.abs(Math.round(a));
  const y = Math.abs(Math.round(b));
  if (x === 0 || y === 0) return 0;
  return (x / gcd(x, y)) * y;
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

function toSuperscript(n: number): string {
  return String(n).split('').map((ch) => SUPERSCRIPT_MAP[ch] ?? ch).join('');
}

/** Prime factorization for SHIFT + ° ' " (FACT), e.g., 360 -> "2³ × 3² × 5" */
export function factorizeInteger(val: number): string | null {
  if (!Number.isFinite(val)) return null;
  if (Math.abs(val - Math.round(val)) > 1e-9) return null;
  let n = Math.round(val);
  if (Math.abs(n) > 1e12) return null;
  const sign = n < 0 ? '-' : '';
  n = Math.abs(n);
  if (n <= 1) return `${sign}${n}`;

  const factors: Array<[number, number]> = [];
  let d = 2;
  while (d * d <= n) {
    if (n % d === 0) {
      let count = 0;
      while (n % d === 0) {
        n /= d;
        count += 1;
      }
      factors.push([d, count]);
    }
    d = d === 2 ? 3 : d + 2;
  }
  if (n > 1) factors.push([n, 1]);
  return sign + factors.map(([p, e]) => (e > 1 ? `${p}${toSuperscript(e)}` : `${p}`)).join(' × ');
}

/** Mixed fraction representation (a b/c) for SHIFT + S⇔D */
export function toMixedFractionString(val: number, maxDen = 10000): string | null {
  const frac = toFractionString(val, maxDen);
  if (!frac) return null;
  const sign = frac.startsWith('-') ? '-' : '';
  const body = sign ? frac.slice(1) : frac;
  const [numStr, denStr] = body.split('/');
  const num = Number(numStr);
  const den = Number(denStr);
  if (!den || num < den) return frac;
  const whole = Math.floor(num / den);
  const rem = num % den;
  return rem === 0 ? `${sign}${whole}` : `${sign}${whole} ${rem}/${den}`;
}

export function formatDMS(val: number): string {
  if (!Number.isFinite(val)) return 'Math ERROR';
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  const d = Math.floor(abs);
  const minFloat = (abs - d) * 60;
  const m = Math.floor(minFloat);
  const s = cleanNumber((minFloat - m) * 60);
  const secStr = s.toFixed(2).replace(/\.?0+$/, '') || '0';
  return `${sign}${d}° ${m}' ${secStr}"`;
}

export function formatENG(val: number): string {
  if (!Number.isFinite(val) || val === 0) return formatCalcNumber(val);
  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);
  const exp = Math.floor(Math.log10(abs));
  const engExp = Math.floor(exp / 3) * 3;
  const mantissa = cleanNumber(abs / Math.pow(10, engExp));
  return `${sign}${mantissa}×10^${engExp}`;
}

type TokenType = 'num' | 'id' | 'op' | 'lparen' | 'rparen' | 'comma';
interface Token {
  type: TokenType;
  value: string;
}

function preprocessExpression(raw: string): string {
  return raw
    .replace(/\s+/g, '')
    .replace(/×10\^/g, '*10^')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/–/g, '-')
    .replace(/π/g, 'pi')
    .replace(/RanInt#\(/gi, 'ranint(')
    .replace(/Ran#/gi, 'ranhash')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/⁻¹/g, '^(-1)')
    .replace(/√\(/g, 'sqrt(')
    .replace(/√([0-9.]+|[a-zA-Z]+)/g, 'sqrt($1)')
    .replace(/∛\(/g, 'cbrt(')
    .replace(/∛([0-9.]+|[a-zA-Z]+)/g, 'cbrt($1)');
}

function tokenize(input: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/[0-9.]/.test(ch)) {
      let num = ch;
      i += 1;
      while (i < input.length && /[0-9.]/.test(input[i])) {
        num += input[i];
        i += 1;
      }
      if (i < input.length && (input[i] === 'E' || input[i] === 'e') && /[0-9+-]/.test(input[i + 1] ?? '')) {
        num += 'e';
        i += 1;
        if (input[i] === '+' || input[i] === '-') {
          num += input[i];
          i += 1;
        }
        while (i < input.length && /[0-9]/.test(input[i])) {
          num += input[i];
          i += 1;
        }
      }
      tokens.push({ type: 'num', value: num });
    } else if (/[a-zA-Z_]/.test(ch)) {
      let id = ch;
      i += 1;
      while (i < input.length && /[a-zA-Z0-9_]/.test(input[i])) {
        id += input[i];
        i += 1;
      }
      tokens.push({ type: 'id', value: id });
    } else if (ch === '(') {
      tokens.push({ type: 'lparen', value: ch });
      i += 1;
    } else if (ch === ')') {
      tokens.push({ type: 'rparen', value: ch });
      i += 1;
    } else if (ch === ',') {
      tokens.push({ type: 'comma', value: ch });
      i += 1;
    } else if ('+-*/^!%°'.includes(ch)) {
      tokens.push({ type: 'op', value: ch });
      i += 1;
    } else {
      throw new Error(`Ký tự không hợp lệ: "${ch}"`);
    }
  }

  // Expand adjacent single-letter variable clusters (e.g. AB -> A B, 2xy -> 2 x y)
  const SINGLE_VARS = new Set(['A', 'B', 'C', 'D', 'E', 'F', 'M', 'x', 'y', 'X', 'Y', 'e']);
  const KNOWN_WORDS = new Set([
    'pi', 'Ans', 'ANS', 'ans', 'PreAns', 'preans', 'ranhash', 'ranint',
    'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'arcsin', 'arccos', 'arctan',
    'sqrt', 'cbrt', 'log', 'ln', 'exp', 'abs', 'gcd', 'lcm', 'npr', 'ncr',
    'int', 'intg', 'rnd', 'mod', 'pol', 'rec', 'floor', 'ceil',
  ]);
  const expanded: Token[] = [];
  for (const tok of tokens) {
    if (
      tok.type === 'id' &&
      tok.value.length > 1 &&
      !KNOWN_WORDS.has(tok.value) &&
      !KNOWN_WORDS.has(tok.value.toLowerCase()) &&
      tok.value.split('').every((c) => SINGLE_VARS.has(c))
    ) {
      for (const ch of tok.value) expanded.push({ type: 'id', value: ch });
    } else {
      expanded.push(tok);
    }
  }

  const CONSTS = new Set(['pi', 'e', 'Ans', 'ANS', 'ans', 'PreAns', 'preans', 'ranhash', 'A', 'B', 'C', 'D', 'E', 'F', 'M', 'x', 'y', 'X', 'Y']);
  const out: Token[] = [];
  for (let idx = 0; idx < expanded.length; idx += 1) {
    const cur = expanded[idx];
    const prev = out[out.length - 1];
    if (prev) {
      const prevIsValue =
        prev.type === 'num' ||
        prev.type === 'rparen' ||
        (prev.type === 'op' && (prev.value === '!' || prev.value === '%' || prev.value === '°')) ||
        (prev.type === 'id' && CONSTS.has(prev.value));
      const curStartsValue = cur.type === 'lparen' || cur.type === 'id' || cur.type === 'num';
      if (prevIsValue && curStartsValue) {
        out.push({ type: 'op', value: '*' });
      }
    }
    out.push(cur);
  }
  return out;
}

function autoCloseParens(expr: string): string {
  let depth = 0;
  for (const ch of expr) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth = Math.max(0, depth - 1);
  }
  return depth > 0 ? expr + ')'.repeat(depth) : expr;
}

export function evaluateExpression(rawExpr: string, ctx: EvalContext): EvalResult {
  const trimmed = rawExpr.trim();
  if (!trimmed) return { ok: true, value: 0 };

  try {
    const pre = autoCloseParens(preprocessExpression(trimmed));
    const tokens = tokenize(pre);
    if (tokens.length === 0) return { ok: true, value: 0 };

    let pos = 0;
    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const toRad = (v: number) =>
      ctx.angleUnit === 'DEG' ? (v * Math.PI) / 180 : ctx.angleUnit === 'GRAD' ? (v * Math.PI) / 200 : v;
    const fromRad = (v: number) =>
      ctx.angleUnit === 'DEG' ? (v * 180) / Math.PI : ctx.angleUnit === 'GRAD' ? (v * 200) / Math.PI : v;

    const parseAddSub = (): number => {
      let left = parseMulDiv();
      while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const right = parseMulDiv();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    };

    const parseMulDiv = (): number => {
      let left = parseUnary();
      while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/')) {
        const op = consume().value;
        const right = parseUnary();
        if (op === '/') {
          if (right === 0) throw new Error('Không thể chia cho 0');
          left /= right;
        } else {
          left *= right;
        }
      }
      return left;
    };

    const parseUnary = (): number => {
      if (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = consume().value;
        const val = parseUnary();
        return op === '-' ? -val : val;
      }
      return parsePower();
    };

    const parsePower = (): number => {
      const base = parsePostfix();
      if (peek()?.type === 'op' && peek().value === '^') {
        consume();
        const exp = parseUnary();
        return Math.pow(base, exp);
      }
      return base;
    };

    const parsePostfix = (): number => {
      let val = parsePrimary();
      while (peek()?.type === 'op' && (peek().value === '!' || peek().value === '%' || peek().value === '°')) {
        const op = consume().value;
        if (op === '!') {
          val = factorial(val);
        } else if (op === '%') {
          val /= 100;
        } else if (op === '°') {
          if (ctx.angleUnit === 'RAD') {
            val = (val * Math.PI) / 180;
          } else if (ctx.angleUnit === 'GRAD') {
            val = (val * 200) / 180;
          }
        }
      }
      return val;
    };

    const parsePrimary = (): number => {
      const t = peek();
      if (!t) throw new Error('Syntax ERROR');

      if (t.type === 'num') {
        consume();
        const n = Number(t.value);
        if (Number.isNaN(n)) throw new Error('Syntax ERROR');
        return n;
      }

      if (t.type === 'lparen') {
        consume();
        const val = parseAddSub();
        if (peek()?.type !== 'rparen') throw new Error('Syntax ERROR');
        consume();
        return val;
      }

      if (t.type === 'id') {
        consume();
        const name = t.value;
        const lower = name.toLowerCase();

        if (lower === 'pi') return Math.PI;
        if (name === 'e') return Math.E;
        if (lower === 'ans') return ctx.ans;
        if (lower === 'preans') return ctx.preAns ?? 0;
        if (lower === 'ranhash') return Math.random();
        if (name === 'M') return ctx.vars?.M ?? ctx.memory;
        if (name === 'A' || name === 'B' || name === 'C' || name === 'D' || name === 'E' || name === 'F') {
          return ctx.vars?.[name] ?? 0;
        }
        if (lower === 'y') return ctx.vars?.y ?? 0;
        if (lower === 'x') return ctx.x !== undefined ? ctx.x : (ctx.vars?.x ?? 0);

        const args: number[] = [];
        if (peek()?.type === 'lparen') {
          consume();
          if (peek()?.type !== 'rparen') {
            args.push(parseAddSub());
            while (peek()?.type === 'comma') {
              consume();
              args.push(parseAddSub());
            }
          }
          if (peek()?.type !== 'rparen') throw new Error('Syntax ERROR');
          consume();
        } else {
          args.push(parseUnary());
        }

        const a = args[0];
        if (a === undefined) throw new Error('Syntax ERROR');

        switch (lower) {
          case 'sin': {
            const rad = toRad(a);
            return Math.abs(Math.sin(rad)) < 1e-12 ? 0 : Math.sin(rad);
          }
          case 'cos': {
            const rad = toRad(a);
            return Math.abs(Math.cos(rad)) < 1e-12 ? 0 : Math.cos(rad);
          }
          case 'tan': {
            const rad = toRad(a);
            if (Math.abs(Math.cos(rad)) < 1e-12) throw new Error('Math ERROR');
            return Math.tan(rad);
          }
          case 'asin':
          case 'arcsin':
            if (a < -1 || a > 1) throw new Error('Math ERROR');
            return fromRad(Math.asin(a));
          case 'acos':
          case 'arccos':
            if (a < -1 || a > 1) throw new Error('Math ERROR');
            return fromRad(Math.acos(a));
          case 'atan':
          case 'arctan':
            return fromRad(Math.atan(a));
          case 'sqrt':
            if (a < 0) throw new Error('Math ERROR');
            return Math.sqrt(a);
          case 'cbrt':
            return Math.cbrt(a);
          case 'log':
            if (args.length === 2) {
              if (args[0] <= 0 || args[0] === 1 || args[1] <= 0) throw new Error('Math ERROR');
              return Math.log(args[1]) / Math.log(args[0]);
            }
            if (a <= 0) throw new Error('Math ERROR');
            return Math.log10(a);
          case 'ln':
            if (a <= 0) throw new Error('Math ERROR');
            return Math.log(a);
          case 'exp':
            return Math.exp(a);
          case 'abs':
            return Math.abs(a);
          case 'int':
            return Math.trunc(a);
          case 'intg':
          case 'floor':
            return Math.floor(a);
          case 'ceil':
            return Math.ceil(a);
          case 'rnd':
            return Number(a.toPrecision(10));
          case 'gcd':
            if (args.length < 2) throw new Error('Nhập GCD(a,b)');
            return args.reduce((acc, cur) => gcd(acc, cur));
          case 'lcm':
            if (args.length < 2) throw new Error('Nhập LCM(a,b)');
            return args.reduce((acc, cur) => lcm(acc, cur));
          case 'npr': {
            if (args.length < 2) throw new Error('Nhập nPr(n,r)');
            const n = Math.round(args[0]);
            const r = Math.round(args[1]);
            if (n < 0 || r < 0 || r > n) throw new Error('Math ERROR');
            return factorial(n) / factorial(n - r);
          }
          case 'ncr': {
            if (args.length < 2) throw new Error('Nhập nCr(n,r)');
            const n = Math.round(args[0]);
            const r = Math.round(args[1]);
            if (n < 0 || r < 0 || r > n) throw new Error('Math ERROR');
            return factorial(n) / (factorial(r) * factorial(n - r));
          }
          case 'ranint': {
            if (args.length < 2) throw new Error('Nhập RanInt#(a,b)');
            const lo = Math.ceil(Math.min(args[0], args[1]));
            const hi = Math.floor(Math.max(args[0], args[1]));
            if (hi < lo) throw new Error('Math ERROR');
            return lo + Math.floor(Math.random() * (hi - lo + 1));
          }
          case 'mod':
            if (args.length < 2 || args[1] === 0) throw new Error('Math ERROR');
            return args[0] % args[1];
          case 'pol': {
            if (args.length < 2) throw new Error('Nhập Pol(x,y)');
            return Math.hypot(args[0], args[1]);
          }
          case 'rec': {
            if (args.length < 2) throw new Error('Nhập Rec(r,θ)');
            return args[0] * Math.cos(toRad(args[1]));
          }
          default:
            throw new Error(`Không rõ hàm "${name}"`);
        }
      }

      throw new Error('Syntax ERROR');
    };

    const result = parseAddSub();
    if (pos < tokens.length) {
      throw new Error('Syntax ERROR');
    }
    if (Number.isNaN(result) || !Number.isFinite(result) || Math.abs(result) >= MAX_CASIO_VALUE) {
      return { ok: false, error: 'Math ERROR' };
    }
    return { ok: true, value: cleanNumber(result) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Syntax ERROR',
    };
  }
}

export function solveQuadratic(a: number, b: number, c: number): QuadraticSolution {
  if (![a, b, c].every(Number.isFinite)) {
    return { kind: 'none', summary: 'Hệ số không hợp lệ.' };
  }
  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) < 1e-12) {
      return Math.abs(c) < 1e-12
        ? { kind: 'infinite', summary: 'Vô số nghiệm (mọi x ∈ ℝ)' }
        : { kind: 'none', summary: 'Vô nghiệm' };
    }
    const x = cleanNumber(-c / b);
    return { kind: 'linear', roots: [x], summary: `PT bậc nhất: x = ${formatCalcNumber(x)}` };
  }

  const delta = cleanNumber(b * b - 4 * a * c);
  const xv = cleanNumber(-b / (2 * a));
  const yv = cleanNumber(a * xv * xv + b * xv + c);
  const vertex = { x: xv, y: yv };

  if (delta > 1e-12) {
    const s = Math.sqrt(delta);
    const x1 = cleanNumber((-b - s) / (2 * a));
    const x2 = cleanNumber((-b + s) / (2 * a));
    const [r1, r2] = x1 <= x2 ? [x1, x2] : [x2, x1];
    return {
      kind: 'two-real',
      delta,
      roots: [r1, r2],
      vertex,
      summary: `Δ = ${formatCalcNumber(delta)} > 0 · 2 nghiệm`,
    };
  }

  if (Math.abs(delta) <= 1e-12) {
    return {
      kind: 'double-real',
      delta: 0,
      roots: [xv],
      vertex,
      summary: `Δ = 0 · Nghiệm kép x = ${formatCalcNumber(xv)}`,
    };
  }

  const imagPart = cleanNumber(Math.sqrt(-delta) / Math.abs(2 * a));
  return {
    kind: 'complex',
    delta,
    realPart: xv,
    imagPart,
    vertex,
    summary: `Δ = ${formatCalcNumber(delta)} < 0 · Vô nghiệm thực`,
  };
}

/**
 * Solve cubic equation ax³ + bx² + cx + d = 0 (real roots sorted ascending).
 */
export function solveCubic(a: number, b: number, c: number, d: number): CubicSolution {
  if (Math.abs(a) < 1e-12) {
    const q = solveQuadratic(b, c, d);
    const roots = q.roots ? [...q.roots] : [];
    return { kind: 'quadratic', roots, summary: q.summary };
  }

  const p = (3 * a * c - b * b) / (3 * a * a);
  const q = (2 * b * b * b - 9 * a * b * c + 27 * a * a * d) / (27 * a * a * a);
  const disc = (q * q) / 4 + (p * p * p) / 27;
  const shift = -b / (3 * a);

  if (disc > 1e-12) {
    const sq = Math.sqrt(disc);
    const u = Math.cbrt(-q / 2 + sq);
    const v = Math.cbrt(-q / 2 - sq);
    const r1 = cleanNumber(u + v + shift);
    return {
      kind: 'one-real',
      roots: [r1],
      complexNote: '2 nghiệm phức còn lại',
      summary: `1 nghiệm thực: x₁ = ${formatCalcNumber(r1)}`,
    };
  }

  if (Math.abs(disc) <= 1e-12) {
    if (Math.abs(q) <= 1e-12) {
      const r = cleanNumber(shift);
      return { kind: 'triple-real', roots: [r], summary: `Nghiệm bội ba: x = ${formatCalcNumber(r)}` };
    }
    const r1 = cleanNumber(2 * Math.cbrt(-q / 2) + shift);
    const r2 = cleanNumber(-Math.cbrt(-q / 2) + shift);
    const sorted = [r1, r2].sort((m, n) => m - n);
    return {
      kind: 'double-real',
      roots: sorted,
      summary: `Nghiệm bội: ${sorted.map(formatCalcNumber).join('; ')}`,
    };
  }

  const r = Math.sqrt(-(p * p * p) / 27);
  const phi = Math.acos(Math.max(-1, Math.min(1, -q / (2 * r))));
  const m = 2 * Math.cbrt(r);
  const roots = [
    cleanNumber(m * Math.cos(phi / 3) + shift),
    cleanNumber(m * Math.cos((phi + 2 * Math.PI) / 3) + shift),
    cleanNumber(m * Math.cos((phi + 4 * Math.PI) / 3) + shift),
  ].sort((x, y) => x - y);

  return {
    kind: 'three-real',
    roots,
    summary: `3 nghiệm thực`,
  };
}

export function solveLinearSystem2(
  a1: number,
  b1: number,
  c1: number,
  a2: number,
  b2: number,
  c2: number
): System2Solution {
  const det = cleanNumber(a1 * b2 - a2 * b1);
  const detX = cleanNumber(c1 * b2 - c2 * b1);
  const detY = cleanNumber(a1 * c2 - a2 * c1);

  if (Math.abs(det) > 1e-12) {
    return {
      kind: 'unique',
      det,
      detX,
      detY,
      x: cleanNumber(detX / det),
      y: cleanNumber(detY / det),
      summary: 'Hệ có nghiệm duy nhất (D ≠ 0)',
    };
  }

  if (Math.abs(detX) <= 1e-12 && Math.abs(detY) <= 1e-12) {
    return { kind: 'infinite', det: 0, detX: 0, detY: 0, summary: 'Vô số nghiệm (D = Dx = Dy = 0)' };
  }

  return { kind: 'none', det: 0, detX, detY, summary: 'Vô nghiệm' };
}

function det3(m: number[][]): number {
  return (
    m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
    m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
    m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0])
  );
}

export function solveLinearSystem3(rows: number[][]): System3Solution {
  const A = rows.map((r) => [r[0], r[1], r[2]]);
  const C = rows.map((r) => r[3]);
  const D = cleanNumber(det3(A));
  if (Math.abs(D) <= 1e-12) {
    return { kind: 'singular', det: 0, summary: 'Vô nghiệm hoặc vô số nghiệm (D = 0)' };
  }
  const replaceCol = (col: number) =>
    A.map((row, i) => row.map((v, j) => (j === col ? C[i] : v)));
  return {
    kind: 'unique',
    det: D,
    x: cleanNumber(det3(replaceCol(0)) / D),
    y: cleanNumber(det3(replaceCol(1)) / D),
    z: cleanNumber(det3(replaceCol(2)) / D),
    summary: 'Nghiệm duy nhất',
  };
}

/**
 * Solve quadratic inequality ax² + bx + c [op] 0.
 */
export function solveQuadraticInequality(
  a: number,
  b: number,
  c: number,
  op: InequalityOp
): string {
  const strict = op === '>' || op === '<';
  const wantPositive = op === '>' || op === '>=';
  if (Math.abs(a) < 1e-12) {
    if (Math.abs(b) < 1e-12) {
      const ok =
        op === '>' ? c > 0 : op === '>=' ? c >= 0 : op === '<' ? c < 0 : c <= 0;
      return ok ? 'Tập nghiệm: Mọi x ∈ ℝ' : 'Vô nghiệm (S = ∅)';
    }
    const r = formatCalcNumber(cleanNumber(-c / b));
    const effectivePos = b > 0 ? wantPositive : !wantPositive;
    const sym = effectivePos ? (strict ? '>' : '≥') : strict ? '<' : '≤';
    return `x ${sym} ${r}`;
  }

  const sol = solveQuadratic(a, b, c);
  const open = strict ? '(' : '[';
  const close = strict ? ')' : ']';
  const sameSign = (a > 0) === wantPositive;

  if (sol.kind === 'complex') {
    return sameSign ? 'Mọi x ∈ ℝ' : 'Vô nghiệm (S = ∅)';
  }
  if (sol.kind === 'double-real' && sol.roots) {
    const r = formatCalcNumber(sol.roots[0]);
    if (sameSign) return strict ? `x ≠ ${r}` : 'Mọi x ∈ ℝ';
    return strict ? 'Vô nghiệm (S = ∅)' : `x = ${r}`;
  }
  if (sol.roots && sol.roots.length === 2) {
    const r1 = formatCalcNumber(sol.roots[0]);
    const r2 = formatCalcNumber(sol.roots[1]);
    if (sameSign) {
      return `x ${strict ? '<' : '≤'} ${r1} hoặc x ${strict ? '>' : '≥'} ${r2}`;
    }
    return `x ∈ ${open}${r1}; ${r2}${close}`;
  }
  return 'Không xác định';
}

/**
 * Numerical equation solver (Newton) for SOLVE button.
 */
export function solveEquationNumerical(
  equation: string,
  guess: number,
  angleUnit: AngleUnit
): EvalResult {
  const parts = equation.split('=');
  const expr = parts.length === 2 ? `(${parts[0]})-(${parts[1]})` : equation;
  const f = (x: number) => evaluateExpression(expr, { angleUnit, ans: 0, memory: 0, x });

  let x = Number.isFinite(guess) ? guess : 1;
  const h = 1e-6;
  for (let i = 0; i < 60; i += 1) {
    const fx = f(x);
    if (!fx.ok || fx.value === undefined) return { ok: false, error: fx.error ?? 'Math ERROR' };
    if (Math.abs(fx.value) < 1e-10) return { ok: true, value: cleanNumber(x) };
    const fxh = f(x + h);
    if (!fxh.ok || fxh.value === undefined) break;
    const deriv = (fxh.value - fx.value) / h;
    if (Math.abs(deriv) < 1e-12) {
      x += 0.37;
      continue;
    }
    const next = x - fx.value / deriv;
    if (!Number.isFinite(next)) break;
    if (Math.abs(next - x) < 1e-11) {
      const check = f(next);
      if (check.ok && Math.abs(check.value ?? 1) < 1e-6) {
        return { ok: true, value: cleanNumber(next) };
      }
      break;
    }
    x = next;
  }
  return { ok: false, error: 'Không tìm được nghiệm' };
}

/**
 * Definite integral via Composite Simpson's rule.
 */
export function computeIntegral(
  expr: string,
  a: number,
  b: number,
  angleUnit: AngleUnit
): EvalResult {
  const n = 200; // even
  const h = (b - a) / n;
  const f = (x: number) => evaluateExpression(expr, { angleUnit, ans: 0, memory: 0, x });
  const fa = f(a);
  const fb = f(b);
  if (!fa.ok || !fb.ok || fa.value === undefined || fb.value === undefined) {
    return { ok: false, error: 'Math ERROR' };
  }
  let sum = fa.value + fb.value;
  for (let i = 1; i < n; i += 1) {
    const fi = f(a + i * h);
    if (!fi.ok || fi.value === undefined) return { ok: false, error: 'Math ERROR' };
    sum += (i % 2 === 0 ? 2 : 4) * fi.value;
  }
  return { ok: true, value: cleanNumber((sum * h) / 3) };
}

/**
 * Central-difference numerical derivative d/dx at x0.
 */
export function computeDerivative(
  expr: string,
  x0: number,
  angleUnit: AngleUnit
): EvalResult {
  const h = 1e-5;
  const f1 = evaluateExpression(expr, { angleUnit, ans: 0, memory: 0, x: x0 + h });
  const f2 = evaluateExpression(expr, { angleUnit, ans: 0, memory: 0, x: x0 - h });
  if (!f1.ok || !f2.ok || f1.value === undefined || f2.value === undefined) {
    return { ok: false, error: 'Math ERROR' };
  }
  return { ok: true, value: cleanNumber((f1.value - f2.value) / (2 * h)) };
}

/**
 * Base-N conversion utilities (32-bit signed/unsigned display).
 */
export type BaseMode = 'DEC' | 'HEX' | 'BIN' | 'OCT';
export const BASE_RADIX: Record<BaseMode, number> = { DEC: 10, HEX: 16, BIN: 2, OCT: 8 };

export function parseBaseInput(raw: string, base: BaseMode): number | null {
  const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
  if (!cleaned) return 0;
  const pattern =
    base === 'DEC'
      ? /^-?[0-9]+$/
      : base === 'HEX'
        ? /^[0-9A-F]+$/
        : base === 'BIN'
          ? /^[01]+$/
          : /^[0-7]+$/;
  if (!pattern.test(cleaned)) return null;
  const n = parseInt(cleaned, BASE_RADIX[base]);
  return Number.isSafeInteger(n) ? n : null;
}

export function formatBase(val: number, base: BaseMode): string {
  if (!Number.isFinite(val)) return 'Math ERROR';
  const intVal = Math.trunc(val);
  if (base === 'DEC') return String(intVal);
  const unsigned = intVal < 0 ? intVal >>> 0 : intVal;
  return unsigned.toString(BASE_RADIX[base]).toUpperCase();
}

/**
 * Verify boolean expression (e.g., "2+3=5", "sqrt(16)>=4", "sin(30)≠0.5").
 */
export function verifyStatement(raw: string, angleUnit: AngleUnit): { ok: boolean; result?: boolean; lhs?: number; rhs?: number; error?: string } {
  const normalized = raw.replace(/≠/g, '!=').replace(/≤/g, '<=').replace(/≥/g, '>=');
  const match = normalized.match(/^(.+?)(!=|<=|>=|=|<|>)(.+)$/);
  if (!match) {
    return { ok: false, error: 'Nhập dạng A=B, A<B, A≥B...' };
  }
  const [, leftRaw, op, rightRaw] = match;
  const l = evaluateExpression(leftRaw, { angleUnit, ans: 0, memory: 0 });
  const r = evaluateExpression(rightRaw, { angleUnit, ans: 0, memory: 0 });
  if (!l.ok || !r.ok || l.value === undefined || r.value === undefined) {
    return { ok: false, error: 'Syntax ERROR' };
  }
  const eps = 1e-9;
  const diff = l.value - r.value;
  let result = false;
  if (op === '=') result = Math.abs(diff) <= eps;
  else if (op === '!=') result = Math.abs(diff) > eps;
  else if (op === '<') result = diff < -eps;
  else if (op === '<=') result = diff <= eps;
  else if (op === '>') result = diff > eps;
  else if (op === '>=') result = diff >= -eps;
  return { ok: true, result, lhs: l.value, rhs: r.value };
}

/**
 * Generate table of values f(x) from start to end with step.
 */
export function buildFunctionTable(
  expr: string,
  start: number,
  end: number,
  step: number,
  angleUnit: AngleUnit
): { ok: boolean; rows: { x: number; fx: string }[]; error?: string } {
  if (!expr.trim()) return { ok: false, rows: [], error: 'Chưa nhập hàm f(x)' };
  if (!Number.isFinite(start) || !Number.isFinite(end) || !Number.isFinite(step) || step <= 0) {
    return { ok: false, rows: [], error: 'Step phải > 0' };
  }
  const rows: { x: number; fx: string }[] = [];
  const maxRows = 41;
  for (let i = 0; i < maxRows; i += 1) {
    const x = cleanNumber(start + i * step);
    if (x > end + 1e-9) break;
    const res = evaluateExpression(expr, { angleUnit, ans: 0, memory: 0, x });
    rows.push({ x, fx: res.ok && res.value !== undefined ? formatCalcNumber(res.value) : 'ERROR' });
  }
  return { ok: true, rows };
}

/**
 * Extract used variable names (A–F, x, y, M) from an expression for the CALC prompt.
 */
export function extractVariables(rawExpr: string): VarName[] {
  const cleaned = rawExpr
    .replace(/RanInt#\(/gi, '')
    .replace(/Ran#/gi, '')
    .replace(/PreAns/gi, '')
    .replace(/Ans/gi, '')
    .replace(/\b(sin|cos|tan|asin|acos|atan|arcsin|arccos|arctan|sqrt|cbrt|log|ln|exp|abs|gcd|lcm|npr|ncr|int|intg|rnd|mod|pol|rec|pi|floor|ceil)\b/gi, '');
  const found = new Set<VarName>();
  for (const v of VAR_NAMES) {
    const regex = v === 'x' || v === 'y' ? new RegExp(`(?<![a-zA-Z])${v}(?![a-zA-Z])`, 'i') : new RegExp(`(?<![a-zA-Z])${v}(?![a-zA-Z])`);
    if (regex.test(cleaned)) found.add(v);
  }
  return VAR_NAMES.filter((v) => found.has(v));
}

/**
 * Evaluate multi-statement expressions separated by ':' (e.g., "A=3: B=4: sqrt(A^2+B^2)").
 */
export function executeMultiStatement(
  rawExpr: string,
  ctx: EvalContext
): { ok: boolean; value?: number; error?: string; updatedVars: Partial<Record<VarName, number>>; assignedNote?: string } {
  const statements = rawExpr.split(':').map((s) => s.trim()).filter(Boolean);
  if (statements.length === 0) return { ok: true, value: 0, updatedVars: {} };

  const localVars: Partial<Record<VarName, number>> = { ...(ctx.vars ?? {}) };
  let lastVal = ctx.ans;
  let assignedNote: string | undefined;

  for (const stmt of statements) {
    const assignMatch = stmt.match(/^([A-FMxy])\s*=\s*(.+)$/);
    if (assignMatch) {
      const targetVar = assignMatch[1] as VarName;
      const rhsRes = evaluateExpression(assignMatch[2], { ...ctx, vars: localVars, ans: lastVal });
      if (!rhsRes.ok || rhsRes.value === undefined) {
        return { ok: false, error: rhsRes.error ?? 'Syntax ERROR', updatedVars: localVars };
      }
      localVars[targetVar] = rhsRes.value;
      lastVal = rhsRes.value;
      assignedNote = `${targetVar} = ${formatCalcNumber(rhsRes.value)}`;
    } else {
      const res = evaluateExpression(stmt, { ...ctx, vars: localVars, ans: lastVal });
      if (!res.ok || res.value === undefined) {
        return { ok: false, error: res.error ?? 'Syntax ERROR', updatedVars: localVars };
      }
      lastVal = res.value;
    }
  }

  return { ok: true, value: cleanNumber(lastVal), updatedVars: localVars, assignedNote };
}

export interface ScientificConstant {
  symbol: string;
  name: string;
  value: string;
  unit: string;
}

export const SCIENTIFIC_CONSTANTS: ScientificConstant[] = [
  { symbol: 'π', name: 'Số Pi', value: '3.14159265359', unit: '' },
  { symbol: 'e', name: 'Số Euler', value: '2.71828182846', unit: '' },
  { symbol: 'g', name: 'Gia tốc trọng trường', value: '9.80665', unit: 'm/s²' },
  { symbol: 'c', name: 'Tốc độ ánh sáng', value: '299792458', unit: 'm/s' },
  { symbol: 'h', name: 'Hằng số Planck', value: '6.62607015e-34', unit: 'J·s' },
  { symbol: 'Nₐ', name: 'Hằng số Avogadro', value: '6.02214076e23', unit: 'mol⁻¹' },
  { symbol: 'R', name: 'Hằng số khí lý tưởng', value: '8.314462618', unit: 'J/(mol·K)' },
  { symbol: 'qₑ', name: 'Điện tích nguyên tố', value: '1.602176634e-19', unit: 'C' },
  { symbol: 'mₑ', name: 'Khối lượng electron', value: '9.1093837e-31', unit: 'kg' },
  { symbol: 'Vₘ', name: 'Thể tích mol khí (đkc)', value: '24.79', unit: 'L/mol' },
];

export interface QuickConversion {
  label: string;
  unit: string;
  convert: (v: number) => number;
}

export const UNIT_CONVERSIONS: QuickConversion[] = [
  { label: '°C → °F', unit: '°F', convert: (v) => (v * 9) / 5 + 32 },
  { label: '°F → °C', unit: '°C', convert: (v) => ((v - 32) * 5) / 9 },
  { label: 'km/h → m/s', unit: 'm/s', convert: (v) => v / 3.6 },
  { label: 'm/s → km/h', unit: 'km/h', convert: (v) => v * 3.6 },
  { label: 'in → cm', unit: 'cm', convert: (v) => v * 2.54 },
  { label: 'cm → in', unit: 'in', convert: (v) => v / 2.54 },
  { label: 'atm → kPa', unit: 'kPa', convert: (v) => v * 101.325 },
  { label: 'cal → J', unit: 'J', convert: (v) => v * 4.184 },
  { label: 'deg → rad', unit: 'rad', convert: (v) => (v * Math.PI) / 180 },
  { label: 'rad → deg', unit: '°', convert: (v) => (v * 180) / Math.PI },
];

export interface ComplexVal {
  re: number;
  im: number;
}

export interface ComplexEvalResult {
  ok: boolean;
  value?: ComplexVal;
  error?: string;
}

/** Format a complex number cleanly for LCD display (a+bi). */
export function formatComplex(z: ComplexVal): string {
  const re = Math.abs(z.re) < 1e-11 ? 0 : cleanNumber(z.re);
  const im = Math.abs(z.im) < 1e-11 ? 0 : cleanNumber(z.im);
  if (re === 0 && im === 0) return '0';
  if (im === 0) return formatCalcNumber(re);
  const imAbs = Math.abs(im);
  const imPart = Math.abs(imAbs - 1) < 1e-11 ? 'i' : `${formatCalcNumber(imAbs)}i`;
  if (re === 0) return im < 0 ? `-${imPart}` : imPart;
  return `${formatCalcNumber(re)}${im < 0 ? '−' : '+'}${imPart}`;
}

/** Format a complex number in polar form r∠θ. */
export function formatComplexPolar(z: ComplexVal, angleUnit: AngleUnit): string {
  const r = cleanNumber(Math.hypot(z.re, z.im));
  if (r === 0) return '0∠0';
  const rad = Math.atan2(z.im, z.re);
  const ang =
    angleUnit === 'DEG' ? (rad * 180) / Math.PI : angleUnit === 'GRAD' ? (rad * 200) / Math.PI : rad;
  return `${formatCalcNumber(r)}∠${formatCalcNumber(ang)}`;
}

/** Safe recursive-descent complex expression evaluator supporting i, ∠, +−×÷, ^, (), Ans, vars. */
export function evaluateComplexExpression(
  rawExpr: string,
  ctx: { angleUnit: AngleUnit; ans: ComplexVal; vars?: Partial<Record<VarName, number>> }
): ComplexEvalResult {
  const trimmed = rawExpr.trim();
  if (!trimmed) return { ok: true, value: { re: 0, im: 0 } };

  try {
    const pre = autoCloseParens(
      trimmed
        .replace(/\s+/g, '')
        .replace(/×10\^/g, '*10^')
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/–/g, '-')
        .replace(/π/g, 'pi')
        .replace(/²/g, '^2')
        .replace(/³/g, '^3')
        .replace(/⁻¹/g, '^(-1)')
        .replace(/√\(/g, 'sqrt(')
        .replace(/√([0-9.]+)/g, 'sqrt($1)')
    );

    const toRad = (v: number) =>
      ctx.angleUnit === 'DEG' ? (v * Math.PI) / 180 : ctx.angleUnit === 'GRAD' ? (v * Math.PI) / 200 : v;
    const fromRad = (v: number) =>
      ctx.angleUnit === 'DEG' ? (v * 180) / Math.PI : ctx.angleUnit === 'GRAD' ? (v * 200) / Math.PI : v;

    type CTok = { type: 'num' | 'id' | 'op' | 'lp' | 'rp' | 'comma' | 'angle'; value: string };
    const tokens: CTok[] = [];
    let i = 0;
    while (i < pre.length) {
      const ch = pre[i];
      if (/[0-9.]/.test(ch)) {
        let num = ch;
        i += 1;
        while (i < pre.length && /[0-9.]/.test(pre[i])) {
          num += pre[i];
          i += 1;
        }
        tokens.push({ type: 'num', value: num });
      } else if (/[a-zA-Z_]/.test(ch)) {
        let id = ch;
        i += 1;
        while (i < pre.length && /[a-zA-Z0-9_]/.test(pre[i])) {
          id += pre[i];
          i += 1;
        }
        // Split trailing 'i' on things like 2xi? No, keep known words intact
        tokens.push({ type: 'id', value: id });
      } else if (ch === '(') {
        tokens.push({ type: 'lp', value: ch });
        i += 1;
      } else if (ch === ')') {
        tokens.push({ type: 'rp', value: ch });
        i += 1;
      } else if (ch === ',') {
        tokens.push({ type: 'comma', value: ch });
        i += 1;
      } else if (ch === '∠') {
        tokens.push({ type: 'angle', value: ch });
        i += 1;
      } else if ('+-*/^'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i += 1;
      } else {
        throw new Error('Syntax ERROR');
      }
    }

    // Insert implicit multiplication (e.g. 3i -> 3*i, 2(1+i) -> 2*(1+i), (1+i)(1-i))
    const KNOWN_C = new Set(['i', 'pi', 'e', 'Ans', 'ans', 'A', 'B', 'C', 'D', 'E', 'F', 'x', 'y', 'M']);
    const out: CTok[] = [];
    for (const cur of tokens) {
      const prev = out[out.length - 1];
      if (prev) {
        const pv = prev.type === 'num' || prev.type === 'rp' || (prev.type === 'id' && KNOWN_C.has(prev.value));
        const cv = cur.type === 'lp' || cur.type === 'id' || cur.type === 'num';
        if (pv && cv) out.push({ type: 'op', value: '*' });
      }
      out.push(cur);
    }

    const cAdd = (a: ComplexVal, b: ComplexVal): ComplexVal => ({ re: a.re + b.re, im: a.im + b.im });
    const cSub = (a: ComplexVal, b: ComplexVal): ComplexVal => ({ re: a.re - b.re, im: a.im - b.im });
    const cMul = (a: ComplexVal, b: ComplexVal): ComplexVal => ({
      re: a.re * b.re - a.im * b.im,
      im: a.re * b.im + a.im * b.re,
    });
    const cDiv = (a: ComplexVal, b: ComplexVal): ComplexVal => {
      const d = b.re * b.re + b.im * b.im;
      if (d < 1e-24) throw new Error('Math ERROR');
      return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d };
    };
    const cPow = (a: ComplexVal, b: ComplexVal): ComplexVal => {
      if (Math.abs(b.im) < 1e-12 && Math.abs(b.re - Math.round(b.re)) < 1e-12) {
        const n = Math.round(b.re);
        if (n === 0) return { re: 1, im: 0 };
        let res: ComplexVal = { re: 1, im: 0 };
        let base = n < 0 ? cDiv({ re: 1, im: 0 }, a) : a;
        let k = Math.abs(n);
        while (k > 0) {
          if (k & 1) res = cMul(res, base);
          base = cMul(base, base);
          k >>= 1;
        }
        return res;
      }
      const r = Math.hypot(a.re, a.im);
      if (r === 0) return { re: 0, im: 0 };
      const theta = Math.atan2(a.im, a.re);
      const lnr = Math.log(r);
      const expRe = b.re * lnr - b.im * theta;
      const expIm = b.re * theta + b.im * lnr;
      const mag = Math.exp(expRe);
      return { re: mag * Math.cos(expIm), im: mag * Math.sin(expIm) };
    };

    let pos = 0;
    const peek = () => out[pos];
    const eat = () => out[pos++];

    const parseAdd = (): ComplexVal => {
      let left = parseMul();
      while (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = eat().value;
        const right = parseMul();
        left = op === '+' ? cAdd(left, right) : cSub(left, right);
      }
      return left;
    };

    const parseMul = (): ComplexVal => {
      let left = parseUnary();
      while (peek()?.type === 'op' && (peek().value === '*' || peek().value === '/')) {
        const op = eat().value;
        const right = parseUnary();
        left = op === '*' ? cMul(left, right) : cDiv(left, right);
      }
      return left;
    };

    const parseUnary = (): ComplexVal => {
      if (peek()?.type === 'op' && (peek().value === '+' || peek().value === '-')) {
        const op = eat().value;
        const v = parseUnary();
        return op === '-' ? { re: -v.re, im: -v.im } : v;
      }
      return parsePolar();
    };

    const parsePolar = (): ComplexVal => {
      const mag = parsePow();
      if (peek()?.type === 'angle') {
        eat();
        const ang = parsePow();
        const r = mag.re;
        const th = toRad(ang.re);
        return { re: r * Math.cos(th), im: r * Math.sin(th) };
      }
      return mag;
    };

    const parsePow = (): ComplexVal => {
      const base = parsePrimary();
      if (peek()?.type === 'op' && peek().value === '^') {
        eat();
        const exp = parseUnary();
        return cPow(base, exp);
      }
      return base;
    };

    const parsePrimary = (): ComplexVal => {
      const t = peek();
      if (!t) throw new Error('Syntax ERROR');
      if (t.type === 'num') {
        eat();
        const n = Number(t.value);
        if (!Number.isFinite(n)) throw new Error('Syntax ERROR');
        return { re: n, im: 0 };
      }
      if (t.type === 'lp') {
        eat();
        const v = parseAdd();
        if (peek()?.type !== 'rp') throw new Error('Syntax ERROR');
        eat();
        return v;
      }
      if (t.type === 'id') {
        eat();
        const name = t.value;
        const lower = name.toLowerCase();
        if (name === 'i') return { re: 0, im: 1 };
        if (lower === 'pi') return { re: Math.PI, im: 0 };
        if (name === 'e') return { re: Math.E, im: 0 };
        if (lower === 'ans') return ctx.ans;
        if (name === 'A' || name === 'B' || name === 'C' || name === 'D' || name === 'E' || name === 'F' || name === 'M' || name === 'x' || name === 'y') {
          return { re: ctx.vars?.[name as VarName] ?? 0, im: 0 };
        }
        let arg: ComplexVal;
        if (peek()?.type === 'lp') {
          eat();
          arg = parseAdd();
          if (peek()?.type !== 'rp') throw new Error('Syntax ERROR');
          eat();
        } else {
          arg = parseUnary();
        }
        switch (lower) {
          case 'abs':
            return { re: Math.hypot(arg.re, arg.im), im: 0 };
          case 'arg':
            return { re: fromRad(Math.atan2(arg.im, arg.re)), im: 0 };
          case 'conjg':
            return { re: arg.re, im: -arg.im };
          case 'rep':
            return { re: arg.re, im: 0 };
          case 'imp':
            return { re: arg.im, im: 0 };
          case 'sqrt': {
            const r = Math.hypot(arg.re, arg.im);
            const th = Math.atan2(arg.im, arg.re) / 2;
            return { re: Math.sqrt(r) * Math.cos(th), im: Math.sqrt(r) * Math.sin(th) };
          }
          case 'sin':
            return { re: Math.sin(toRad(arg.re)), im: 0 };
          case 'cos':
            return { re: Math.cos(toRad(arg.re)), im: 0 };
          case 'tan':
            return { re: Math.tan(toRad(arg.re)), im: 0 };
          default:
            throw new Error('Syntax ERROR');
        }
      }
      throw new Error('Syntax ERROR');
    };

    const res = parseAdd();
    if (pos < out.length) throw new Error('Syntax ERROR');
    if (!Number.isFinite(res.re) || !Number.isFinite(res.im)) return { ok: false, error: 'Math ERROR' };
    return { ok: true, value: { re: cleanNumber(res.re), im: cleanNumber(res.im) } };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Syntax ERROR' };
  }
}

/**
 * Solve quartic equation ax⁴ + bx³ + cx² + dx + e = 0 via Durand-Kerner method.
 * Returns sorted unique real roots.
 */
export function solveQuartic(a: number, b: number, c: number, d: number, e: number): number[] {
  if (Math.abs(a) < 1e-12) {
    return solveCubic(b, c, d, e).roots;
  }
  const B = b / a;
  const C = c / a;
  const D = d / a;
  const E = e / a;

  const evalP = (z: ComplexVal): ComplexVal => {
    // Horner: (((z + B)z + C)z + D)z + E
    const mul = (u: ComplexVal, v: ComplexVal): ComplexVal => ({
      re: u.re * v.re - u.im * v.im,
      im: u.re * v.im + u.im * v.re,
    });
    let r: ComplexVal = { re: z.re + B, im: z.im };
    r = mul(r, z); r = { re: r.re + C, im: r.im };
    r = mul(r, z); r = { re: r.re + D, im: r.im };
    r = mul(r, z); r = { re: r.re + E, im: r.im };
    return r;
  };

  // Starting guesses on circle in complex plane
  const roots: ComplexVal[] = [0, 1, 2, 3].map((k) => {
    const ang = (k * Math.PI) / 2 + 0.37;
    return { re: 1.3 * Math.cos(ang), im: 1.3 * Math.sin(ang) };
  });

  for (let iter = 0; iter < 120; iter += 1) {
    let maxStep = 0;
    for (let i = 0; i < 4; i += 1) {
      const zi = roots[i];
      const pz = evalP(zi);
      let denom: ComplexVal = { re: 1, im: 0 };
      for (let j = 0; j < 4; j += 1) {
        if (i === j) continue;
        const diff = { re: zi.re - roots[j].re, im: zi.im - roots[j].im };
        denom = { re: denom.re * diff.re - denom.im * diff.im, im: denom.re * diff.im + denom.im * diff.re };
      }
      const dm = denom.re * denom.re + denom.im * denom.im;
      if (dm < 1e-24) continue;
      const step = { re: (pz.re * denom.re + pz.im * denom.im) / dm, im: (pz.im * denom.re - pz.re * denom.im) / dm };
      roots[i] = { re: zi.re - step.re, im: zi.im - step.im };
      maxStep = Math.max(maxStep, Math.hypot(step.re, step.im));
    }
    if (maxStep < 1e-11) break;
  }

  const reals: number[] = [];
  for (const r of roots) {
    if (Math.abs(r.im) < 1e-6) {
      const val = cleanNumber(r.re);
      if (!reals.some((x) => Math.abs(x - val) < 1e-5)) {
        reals.push(val);
      }
    }
  }
  return reals.sort((x, y) => x - y);
}

/** Solve n×(n+1) linear system via Gaussian elimination with partial pivoting (supports 2–4 unknowns). */
export function solveLinearSystemN(matrix: number[][]): { kind: 'unique' | 'infinite' | 'none'; values?: number[] } {
  const n = matrix.length;
  const a = matrix.map((row) => row.map((v) => (Number.isFinite(v) ? v : 0)));
  for (let col = 0; col < n; col += 1) {
    let pivotRow = col;
    for (let r = col + 1; r < n; r += 1) {
      if (Math.abs(a[r][col]) > Math.abs(a[pivotRow][col])) pivotRow = r;
    }
    if (Math.abs(a[pivotRow][col]) < 1e-11) {
      // Check consistency
      const inconsistent = a.some((row) => row.slice(0, n).every((v) => Math.abs(v) < 1e-10) && Math.abs(row[n]) > 1e-9);
      return { kind: inconsistent ? 'none' : 'infinite' };
    }
    [a[col], a[pivotRow]] = [a[pivotRow], a[col]];
    const piv = a[col][col];
    for (let j = col; j <= n; j += 1) a[col][j] /= piv;
    for (let r = 0; r < n; r += 1) {
      if (r === col) continue;
      const factor = a[r][col];
      for (let j = col; j <= n; j += 1) a[r][j] -= factor * a[col][j];
    }
  }
  return { kind: 'unique', values: a.map((row) => cleanNumber(row[n])) };
}


