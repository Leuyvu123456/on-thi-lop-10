import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calculator, Minus, X } from 'lucide-react';
import {
  AngleUnit,
  BaseMode,
  InequalityOp,
  SCIENTIFIC_CONSTANTS,
  UNIT_CONVERSIONS,
  VAR_NAMES,
  VarName,
  buildFunctionTable,
  cleanNumber,
  computeDerivative,
  computeIntegral,
  evaluateExpression,
  executeMultiStatement,
  extractVariables,
  factorizeInteger,
  formatBase,
  formatCalcNumber,
  formatDMS,
  formatENG,
  parseBaseInput,
  solveCubic,
  solveEquationNumerical,
  solveLinearSystem2,
  solveLinearSystem3,
  solveQuadratic,
  solveQuadraticInequality,
  toFractionString,
  toMixedFractionString,
  verifyStatement,
} from '../utils/calcEngine';

export type CalcMode =
  | 'COMP'
  | 'MENU'
  | 'COMPLEX'
  | 'BASE'
  | 'MATRIX'
  | 'VECTOR'
  | 'STATS'
  | 'DIST'
  | 'TABLE'
  | 'EQN'
  | 'INEQ'
  | 'VERIFY'
  | 'RATIO'
  | 'INT'
  | 'DERIV'
  | 'OPTN'
  | 'RCL'
  | 'CONST'
  | 'CONV'
  | 'CALC_VAR'
  | 'RESET';

type EqnSubMode = 'MENU' | 'SYS2' | 'SYS3' | 'POLY2' | 'POLY3';
type DisplayFormat = 'DEC' | 'FRAC' | 'MIXED' | 'DMS' | 'ENG' | 'FACT';

interface MenuEntry {
  key: string;
  label: string;
  mode: CalcMode;
  icon: 'calc' | 'complex' | 'base' | 'matrix' | 'vector' | 'stats' | 'dist' | 'table' | 'eqn' | 'ineq' | 'verify' | 'ratio';
}

const MENU_ITEMS: MenuEntry[] = [
  { key: '1', label: 'Calculate', mode: 'COMP', icon: 'calc' },
  { key: '2', label: 'Complex', mode: 'COMPLEX', icon: 'complex' },
  { key: '3', label: 'Base-N', mode: 'BASE', icon: 'base' },
  { key: '4', label: 'Matrix', mode: 'MATRIX', icon: 'matrix' },
  { key: '5', label: 'Vector', mode: 'VECTOR', icon: 'vector' },
  { key: '6', label: 'Statistics', mode: 'STATS', icon: 'stats' },
  { key: '7', label: 'Distribution', mode: 'DIST', icon: 'dist' },
  { key: '8', label: 'Table', mode: 'TABLE', icon: 'table' },
  { key: '9', label: 'Equation/Func', mode: 'EQN', icon: 'eqn' },
  { key: 'A', label: 'Inequality', mode: 'INEQ', icon: 'ineq' },
  { key: 'B', label: 'Verify', mode: 'VERIFY', icon: 'verify' },
  { key: 'C', label: 'Ratio', mode: 'RATIO', icon: 'ratio' },
];

type CalcVars = Record<VarName, number>;
const DEFAULT_VARS: CalcVars = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, x: 0, y: 0, M: 0 };

interface HistoryItem {
  expr: string;
  result: string;
  value: number;
}

interface PersistedCalcState {
  x: number;
  y: number;
  angleUnit: AngleUnit;
  ans: number;
  preAns: number;
  memory: number;
  vars: CalcVars;
  history: HistoryItem[];
}

const STORAGE_KEY = 'onthi10_calc_v2';
const CALC_WIDTH = 400;

function getInitialPos(): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 24, y: 64 };
  const x = Math.max(8, window.innerWidth - CALC_WIDTH - 24);
  const y = Math.max(12, Math.min(64, window.innerHeight - 670));
  return { x, y };
}

function loadCalcState(): PersistedCalcState {
  const def = getInitialPos();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        x: def.x,
        y: def.y,
        angleUnit: 'DEG',
        ans: 0,
        preAns: 0,
        memory: 0,
        vars: { ...DEFAULT_VARS },
        history: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedCalcState>;
    const effectiveWidth = typeof window !== 'undefined' ? Math.min(CALC_WIDTH, window.innerWidth - 16) : CALC_WIDTH;
    const maxX = typeof window !== 'undefined' ? Math.max(8, window.innerWidth - effectiveWidth - 8) : 1000;
    const maxY = typeof window !== 'undefined' ? Math.max(8, window.innerHeight - 120) : 800;
    const loadedVars: CalcVars = { ...DEFAULT_VARS };
    if (parsed.vars && typeof parsed.vars === 'object') {
      for (const k of VAR_NAMES) {
        const val = (parsed.vars as Record<string, unknown>)[k];
        if (typeof val === 'number' && Number.isFinite(val)) loadedVars[k] = val;
      }
    }
    const memVal = typeof parsed.memory === 'number' && Number.isFinite(parsed.memory) ? parsed.memory : 0;
    loadedVars.M = typeof parsed.vars?.M === 'number' && Number.isFinite(parsed.vars.M) ? parsed.vars.M : memVal;
    return {
      x: typeof parsed.x === 'number' ? Math.min(maxX, Math.max(8, parsed.x)) : def.x,
      y: typeof parsed.y === 'number' ? Math.min(maxY, Math.max(8, parsed.y)) : def.y,
      angleUnit: parsed.angleUnit === 'RAD' ? 'RAD' : 'DEG',
      ans: typeof parsed.ans === 'number' && Number.isFinite(parsed.ans) ? parsed.ans : 0,
      preAns: typeof parsed.preAns === 'number' && Number.isFinite(parsed.preAns) ? parsed.preAns : 0,
      memory: memVal,
      vars: loadedVars,
      history: Array.isArray(parsed.history) ? parsed.history.slice(-25) : [],
    };
  } catch {
    return {
      x: def.x,
      y: def.y,
      angleUnit: 'DEG',
      ans: 0,
      preAns: 0,
      memory: 0,
      vars: { ...DEFAULT_VARS },
      history: [],
    };
  }
}

function formatExprForDisplay(expr: string): string {
  return expr
    .replace(/\*/g, '×')
    .replace(/\//g, '÷')
    .replace(/sqrt\(/g, '√(')
    .replace(/cbrt\(/g, '∛(')
    .replace(/asin\(/g, 'sin⁻¹(')
    .replace(/acos\(/g, 'cos⁻¹(')
    .replace(/atan\(/g, 'tan⁻¹(')
    .replace(/pi/g, 'π');
}

function renderNaturalExpr(expr: string, cursor: number, showCursor: boolean) {
  const before = formatExprForDisplay(expr.slice(0, cursor));
  const after = formatExprForDisplay(expr.slice(cursor));
  return (
    <span className="whitespace-pre font-mono tracking-tight">
      {before || (!after && !showCursor ? '0' : '')}
      {showCursor && (
        <span className="inline-block w-[2px] h-[1.05em] bg-[#142013] align-middle mx-[0.5px] animate-pulse" />
      )}
      {after}
    </span>
  );
}

/** Normal CDF approximation (Abramowitz & Stegun) for Mode 7 Distribution */
function normalCDF(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.39894228 * Math.exp((-z * z) / 2);
  const p =
    d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z > 0 ? 1 - p : p;
}

function normalPDF(z: number): number {
  return Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI);
}

interface ScientificCalculatorProps {
  open: boolean;
  onClose: () => void;
}

export function ScientificCalculator({ open, onClose }: ScientificCalculatorProps) {
  const initial = useMemo(() => loadCalcState(), []);

  const [minimized, setMinimized] = useState(false);
  const [pos, setPos] = useState({ x: initial.x, y: initial.y });
  const [mode, setMode] = useState<CalcMode>('COMP');
  const [menuIndex, setMenuIndex] = useState(0);
  const [angleUnit, setAngleUnit] = useState<AngleUnit>(initial.angleUnit);
  const [shift, setShift] = useState(false);
  const [alpha, setAlpha] = useState(false);
  const [stoPending, setStoPending] = useState(false);

  // COMP state
  const [expr, setExpr] = useState('');
  const [prevExprUndo, setPrevExprUndo] = useState<string>('');
  const [cursor, setCursor] = useState(0);
  const [lastValue, setLastValue] = useState<number>(initial.ans);
  const [resultText, setResultText] = useState<string>(formatCalcNumber(initial.ans));
  const [errorText, setErrorText] = useState<string | null>(null);
  const [displayFmt, setDisplayFmt] = useState<DisplayFormat>('DEC');
  const [ans, setAns] = useState<number>(initial.ans);
  const [preAns, setPreAns] = useState<number>(initial.preAns);
  const [vars, setVars] = useState<CalcVars>(initial.vars);
  const [history, setHistory] = useState<HistoryItem[]>(initial.history);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [optnNote, setOptnNote] = useState<string | null>(null);

  // CALC variable prompt inputs
  const [calcDraftVars, setCalcDraftVars] = useState<Partial<Record<VarName, string>>>({});
  const [calcVarResult, setCalcVarResult] = useState<string | null>(null);

  // Mode 2: Complex
  const [cplx, setCplx] = useState({ a: '3', b: '4', c: '1', d: '-2', op: '+' as '+' | '-' | '×' | '÷' });

  // Mode 3: Base-N
  const [baseMode, setBaseMode] = useState<BaseMode>('DEC');
  const [baseInput, setBaseInput] = useState('255');
  const [baseOp, setBaseOp] = useState<'NONE' | 'AND' | 'OR' | 'XOR'>('NONE');
  const [baseInput2, setBaseInput2] = useState('15');

  // Mode 4: Matrix 2x2
  const [mat, setMat] = useState({ a: '2', b: '1', c: '3', d: '4' });

  // Mode 5: Vector 3D
  const [vec, setVec] = useState({ ax: '1', ay: '2', az: '3', bx: '4', by: '-1', bz: '2' });

  // Mode 6: Statistics
  const [statsInput, setStatsInput] = useState('7, 8, 8.5, 9, 7.5');

  // Mode 7: Distribution
  const [zScore, setZScore] = useState('1.96');

  // Mode 8: Table
  const [tblExpr, setTblExpr] = useState('x^2-2x');
  const [tblStart, setTblStart] = useState('-1');
  const [tblEnd, setTblEnd] = useState('4');
  const [tblStep, setTblStep] = useState('1');

  // Mode 9: Equation / Func
  const [eqnSub, setEqnSub] = useState<EqnSubMode>('MENU');
  const [poly2, setPoly2] = useState({ a: '1', b: '-5', c: '6' });
  const [poly3, setPoly3] = useState({ a: '1', b: '-6', c: '11', d: '-6' });
  const [sys2, setSys2] = useState({ a1: '2', b1: '1', c1: '5', a2: '1', b2: '-1', c2: '1' });
  const [sys3, setSys3] = useState<string[][]>([
    ['1', '1', '1', '6'],
    ['2', '-1', '1', '3'],
    ['1', '2', '-1', '2'],
  ]);

  // Mode A: Inequality
  const [ineq, setIneq] = useState<{ a: string; b: string; c: string; op: InequalityOp }>({
    a: '1',
    b: '-5',
    c: '6',
    op: '<',
  });

  // Mode B: Verify
  const [verifyExpr, setVerifyExpr] = useState('sin(30)=1/2');
  const [verifyOut, setVerifyOut] = useState<string | null>(null);

  // Mode C: Ratio (A : B = X : D)
  const [ratio, setRatio] = useState({ a: '3', b: '4', d: '12' });

  // Integral / Derivative mini modes
  const [calcExpr, setCalcExpr] = useState('x^2');
  const [calcA, setCalcA] = useState('0');
  const [calcB, setCalcB] = useState('3');
  const [calcX0, setCalcX0] = useState('2');
  const [calcOut, setCalcOut] = useState<string | null>(null);

  const memory = vars.M;
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedCalcState = {
        x: pos.x,
        y: pos.y,
        angleUnit,
        ans,
        preAns,
        memory: vars.M,
        vars,
        history: history.slice(-25),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [pos, angleUnit, ans, preAns, vars, history]);

  useEffect(() => {
    const onResize = () => {
      const effectiveWidth = Math.min(CALC_WIDTH, window.innerWidth - 16);
      setPos((prev) => ({
        x: Math.max(8, Math.min(prev.x, Math.max(8, window.innerWidth - effectiveWidth - 8))),
        y: Math.max(8, Math.min(prev.y, Math.max(8, window.innerHeight - 90))),
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const flashNote = useCallback((msg: string) => {
    setOptnNote(msg);
    window.setTimeout(() => setOptnNote((cur) => (cur === msg ? null : cur)), 2000);
  }, []);

  const clearModifiers = useCallback(() => {
    setShift(false);
    setAlpha(false);
    setStoPending(false);
  }, []);

  const storeIntoVar = useCallback(
    (varName: VarName) => {
      let targetVal = lastValue;
      if (mode === 'COMP' && expr.trim() && !justEvaluated && !expr.includes('=')) {
        const res = executeMultiStatement(expr, { angleUnit, ans, preAns, memory, vars });
        if (res.ok && res.value !== undefined) {
          targetVal = res.value;
          setLastValue(res.value);
          setResultText(formatCalcNumber(res.value));
          setJustEvaluated(true);
        }
      }
      setVars((prev) => ({ ...prev, [varName]: targetVal }));
      setStoPending(false);
      setShift(false);
      setAlpha(false);
      setMode('COMP');
      flashNote(`${formatCalcNumber(targetVal)} → ${varName}`);
    },
    [angleUnit, ans, expr, flashNote, justEvaluated, lastValue, memory, mode, preAns, vars]
  );

  const openMode = useCallback(
    (target: CalcMode) => {
      setMode(target);
      clearModifiers();
      setErrorText(null);
      if (target === 'EQN') setEqnSub('MENU');
      if (target === 'INT') {
        const r = computeIntegral(calcExpr, Number(calcA), Number(calcB), angleUnit);
        setCalcOut(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'ERROR');
      }
      if (target === 'DERIV') {
        const r = computeDerivative(calcExpr, Number(calcX0), angleUnit);
        setCalcOut(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'ERROR');
      }
      if (target === 'VERIFY') {
        const v = verifyStatement(verifyExpr, angleUnit);
        setVerifyOut(v.ok ? (v.result ? 'True (Đúng)' : 'False (Sai)') : v.error ?? 'ERROR');
      }
    },
    [angleUnit, calcA, calcB, calcExpr, calcX0, clearModifiers, verifyExpr]
  );

  const insertText = useCallback(
    (token: string, replaceAfterEval = false) => {
      setErrorText(null);
      setShift(false);
      setAlpha(false);
      setStoPending(false);

      if (mode === 'MENU') {
        const hit = MENU_ITEMS.find((m) => m.key === token.toUpperCase());
        if (hit) {
          openMode(hit.mode);
          return;
        }
      }
      if (mode === 'EQN' && eqnSub === 'MENU') {
        if (token === '1') return setEqnSub('SYS2');
        if (token === '2') return setEqnSub('SYS3');
        if (token === '3') return setEqnSub('POLY2');
        if (token === '4') return setEqnSub('POLY3');
      }
      if (mode === 'VERIFY') {
        setVerifyExpr((prev) => prev + token);
        return;
      }
      if (mode === 'BASE') {
        setBaseInput((prev) => prev + token.toUpperCase());
        return;
      }
      if (mode !== 'COMP') {
        setMode('COMP');
      }

      setExpr((prev) => {
        setPrevExprUndo(prev);
        if (justEvaluated && replaceAfterEval) {
          setJustEvaluated(false);
          setCursor(token.length);
          return token;
        }
        if (justEvaluated && !replaceAfterEval) {
          const nextBase = `Ans${token}`;
          setJustEvaluated(false);
          setCursor(nextBase.length);
          return nextBase;
        }
        const safeCur = Math.min(Math.max(0, cursor), prev.length);
        const next = prev.slice(0, safeCur) + token + prev.slice(safeCur);
        setCursor(safeCur + token.length);
        return next;
      });
    },
    [cursor, eqnSub, justEvaluated, mode, openMode]
  );

  const handleVarKey = useCallback(
    (varName: VarName, normalAction: () => void) => {
      if (stoPending) {
        storeIntoVar(varName);
        return;
      }
      if (alpha) {
        insertText(varName, true);
        return;
      }
      normalAction();
    },
    [alpha, insertText, stoPending, storeIntoVar]
  );

  const handleClearAC = useCallback(() => {
    clearModifiers();
    setErrorText(null);
    if (mode === 'BASE') {
      setBaseInput('');
      return;
    }
    if (mode === 'VERIFY') {
      setVerifyExpr('');
      setVerifyOut(null);
      return;
    }
    if (mode !== 'COMP') {
      setMode('COMP');
      return;
    }
    setPrevExprUndo(expr);
    setExpr('');
    setCursor(0);
    setResultText('0');
    setDisplayFmt('DEC');
    setJustEvaluated(false);
    setHistoryIdx(-1);
  }, [clearModifiers, expr, mode]);

  const handleDelete = useCallback(() => {
    setErrorText(null);
    if (alpha) {
      // ALPHA + DEL = UNDO
      setAlpha(false);
      setExpr(prevExprUndo);
      setCursor(prevExprUndo.length);
      setJustEvaluated(false);
      flashNote('UNDO');
      return;
    }
    clearModifiers();
    if (mode === 'BASE') {
      setBaseInput((s) => s.slice(0, -1));
      return;
    }
    if (mode === 'VERIFY') {
      setVerifyExpr((s) => s.slice(0, -1));
      return;
    }
    if (justEvaluated) {
      setPrevExprUndo(expr);
      setExpr('');
      setCursor(0);
      setJustEvaluated(false);
      return;
    }
    setExpr((prev) => {
      if (prev.length === 0 || cursor <= 0) return prev;
      setPrevExprUndo(prev);
      const safeCur = Math.min(cursor, prev.length);
      const next = prev.slice(0, safeCur - 1) + prev.slice(safeCur);
      setCursor(safeCur - 1);
      return next;
    });
  }, [alpha, clearModifiers, cursor, expr, flashNote, justEvaluated, mode, prevExprUndo]);

  const handleEvaluate = useCallback(() => {
    clearModifiers();
    setErrorText(null);

    if (mode === 'MENU') {
      openMode(MENU_ITEMS[menuIndex].mode);
      return;
    }
    if (mode === 'VERIFY') {
      const v = verifyStatement(verifyExpr, angleUnit);
      setVerifyOut(v.ok ? (v.result ? 'True (Đúng)' : 'False (Sai)') : v.error ?? 'ERROR');
      return;
    }
    if (mode === 'INT') {
      const r = computeIntegral(calcExpr, Number(calcA), Number(calcB), angleUnit);
      setCalcOut(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'ERROR');
      return;
    }
    if (mode === 'DERIV') {
      const r = computeDerivative(calcExpr, Number(calcX0), angleUnit);
      setCalcOut(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'ERROR');
      return;
    }
    if (mode !== 'COMP') return;

    const source = expr.trim();
    if (!source) return;

    // Multi-statement with ':' or variable assignment like "A=5"
    const isAssignOnly = !source.includes(':') && /^[A-FMxy]\s*=\s*[^=]+$/.test(source);
    if (source.includes(':') || isAssignOnly) {
      const exec = executeMultiStatement(source, { angleUnit, ans, preAns, memory, vars });
      if (exec.ok && exec.value !== undefined) {
        const formatted = formatCalcNumber(exec.value);
        setPreAns(ans);
        setAns(exec.value);
        setLastValue(exec.value);
        setVars((prev) => ({ ...prev, ...exec.updatedVars }));
        setResultText(formatted);
        setDisplayFmt('DEC');
        setHistory((h) => [...h.slice(-24), { expr: source, result: formatted, value: exec.value! }]);
        setHistoryIdx(-1);
        setJustEvaluated(true);
        if (exec.assignedNote) flashNote(exec.assignedNote);
      } else {
        setErrorText(exec.error ?? 'Syntax ERROR');
      }
      return;
    }

    // Equation containing '=' (typed via ALPHA + CALC or keyboard)
    if (source.includes('=')) {
      const solved = solveEquationNumerical(source, vars.x || 1, angleUnit);
      if (solved.ok && solved.value !== undefined) {
        const formatted = formatCalcNumber(solved.value);
        setPreAns(ans);
        setAns(solved.value);
        setLastValue(solved.value);
        setVars((prev) => ({ ...prev, x: solved.value! }));
        setResultText(`x = ${formatted}`);
        setDisplayFmt('DEC');
        setHistory((h) => [...h.slice(-24), { expr: source, result: `x = ${formatted}`, value: solved.value! }]);
        setHistoryIdx(-1);
        setJustEvaluated(true);
      } else {
        setErrorText(solved.error ?? 'Không tìm được nghiệm');
      }
      return;
    }

    const res = evaluateExpression(source, { angleUnit, ans, preAns, memory, vars });
    if (res.ok && res.value !== undefined) {
      const formatted = formatCalcNumber(res.value);
      setPreAns(ans);
      setAns(res.value);
      setLastValue(res.value);
      setResultText(formatted);
      setDisplayFmt('DEC');
      setHistory((h) => [...h.slice(-24), { expr: source, result: formatted, value: res.value! }]);
      setHistoryIdx(-1);
      setJustEvaluated(true);
    } else {
      setErrorText(res.error ?? 'Syntax ERROR');
    }
  }, [angleUnit, ans, calcA, calcB, calcExpr, calcX0, clearModifiers, expr, flashNote, memory, menuIndex, mode, openMode, preAns, vars, verifyExpr]);

  const handleCalcButton = useCallback(() => {
    if (alpha) {
      insertText('=', false);
      return;
    }
    if (shift) {
      // SHIFT + CALC = SOLVE
      clearModifiers();
      if (mode !== 'COMP') setMode('COMP');
      if (!expr.trim()) {
        setExpr('2x-6=0');
        setCursor(6);
        flashNote('Nhập PT chứa x rồi bấm =');
        return;
      }
      const solved = solveEquationNumerical(expr, vars.x || 1, angleUnit);
      if (solved.ok && solved.value !== undefined) {
        const formatted = formatCalcNumber(solved.value);
        setPreAns(ans);
        setAns(solved.value);
        setLastValue(solved.value);
        setVars((prev) => ({ ...prev, x: solved.value! }));
        setResultText(`x = ${formatted}`);
        setDisplayFmt('DEC');
        setErrorText(null);
        setJustEvaluated(true);
        flashNote('SOLVE: Đã lưu vào x');
      } else {
        setErrorText(solved.error ?? 'Không tìm được nghiệm');
      }
      return;
    }

    // Plain CALC: prompt variable values for expression
    clearModifiers();
    const targetExpr = expr.trim() || '2A+3B';
    if (!expr.trim()) {
      setExpr(targetExpr);
      setCursor(targetExpr.length);
    }
    const used = extractVariables(targetExpr);
    if (used.length === 0) {
      handleEvaluate();
      return;
    }
    const draft: Partial<Record<VarName, string>> = {};
    for (const v of used) draft[v] = String(vars[v] ?? 0);
    setCalcDraftVars(draft);
    const evalVars: CalcVars = { ...vars };
    const r = evaluateExpression(targetExpr, { angleUnit, ans, preAns, memory, vars: evalVars });
    setCalcVarResult(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'ERROR');
    setMode('CALC_VAR');
  }, [alpha, angleUnit, ans, clearModifiers, expr, flashNote, handleEvaluate, memory, mode, preAns, shift, vars]);

  const handleToggleSD = useCallback(() => {
    if (stoPending) {
      storeIntoVar('y');
      return;
    }
    if (alpha) {
      insertText('y', true);
      return;
    }
    if (errorText || mode !== 'COMP') return;
    if (shift) {
      // SHIFT + S⇔D = a b/c mixed fraction
      clearModifiers();
      const mixed = toMixedFractionString(lastValue);
      if (mixed) {
        setDisplayFmt('MIXED');
        setResultText(mixed);
        flashNote('Hỗn số (a b/c)');
      } else {
        flashNote('Đã ở dạng tối giản');
      }
      return;
    }
    if (displayFmt === 'FRAC' || displayFmt === 'MIXED') {
      setDisplayFmt('DEC');
      setResultText(formatCalcNumber(lastValue));
      return;
    }
    const frac = toFractionString(lastValue);
    if (frac) {
      setDisplayFmt('FRAC');
      setResultText(frac);
    } else {
      setDisplayFmt('DEC');
      setResultText(formatCalcNumber(lastValue));
      flashNote('Đã ở dạng thập phân');
    }
  }, [alpha, clearModifiers, displayFmt, errorText, flashNote, insertText, lastValue, mode, shift, stoPending, storeIntoVar]);

  const handleDMSOrFact = useCallback(() => {
    if (stoPending) {
      storeIntoVar('B');
      return;
    }
    if (alpha) {
      insertText('B', true);
      return;
    }
    if (shift) {
      // SHIFT + ° ' " = FACT (Prime Factorization)
      clearModifiers();
      const targetVal =
        mode === 'COMP' && expr.trim() && !justEvaluated
          ? evaluateExpression(expr, { angleUnit, ans, preAns, memory, vars }).value ?? lastValue
          : lastValue;
      const fact = factorizeInteger(targetVal);
      if (fact) {
        setLastValue(Math.round(targetVal));
        setResultText(fact);
        setDisplayFmt('FACT');
        flashNote('Phân tích thừa số NT');
      } else {
        flashNote('Cần số nguyên (|n| ≤ 10¹²)');
      }
      return;
    }
    if (mode === 'COMP' && (justEvaluated || !expr.trim())) {
      if (displayFmt === 'DMS') {
        setDisplayFmt('DEC');
        setResultText(formatCalcNumber(lastValue));
      } else {
        setDisplayFmt('DMS');
        setResultText(formatDMS(lastValue));
      }
      return;
    }
    insertText('°', false);
  }, [alpha, angleUnit, ans, clearModifiers, displayFmt, expr, flashNote, insertText, justEvaluated, lastValue, memory, mode, preAns, shift, stoPending, storeIntoVar, vars]);

  const handleENG = useCallback(() => {
    if (alpha) {
      setAlpha(false);
      openMode('COMPLEX');
      flashNote('Chế độ số phức (i)');
      return;
    }
    if (errorText || mode !== 'COMP') return;
    if (displayFmt === 'ENG') {
      setDisplayFmt('DEC');
      setResultText(formatCalcNumber(lastValue));
    } else {
      setDisplayFmt('ENG');
      setResultText(formatENG(lastValue));
    }
  }, [alpha, displayFmt, errorText, flashNote, lastValue, mode, openMode]);

  const handleMemoryPlus = useCallback(() => {
    if (stoPending) {
      storeIntoVar('M');
      return;
    }
    if (alpha) {
      insertText('M', true);
      return;
    }
    const val =
      expr.trim() && !justEvaluated && mode === 'COMP'
        ? evaluateExpression(expr, { angleUnit, ans, preAns, memory, vars })
        : { ok: true, value: lastValue };
    if (val.ok && val.value !== undefined) {
      const nextM = cleanNumber(shift ? memory - val.value : memory + val.value);
      setVars((prev) => ({ ...prev, M: nextM }));
      flashNote(shift ? `M− → ${formatCalcNumber(nextM)}` : `M+ → ${formatCalcNumber(nextM)}`);
    }
    clearModifiers();
  }, [alpha, angleUnit, ans, clearModifiers, expr, flashNote, insertText, justEvaluated, lastValue, memory, mode, preAns, shift, stoPending, storeIntoVar, vars]);

  const handleSTO = useCallback(() => {
    if (shift) {
      openMode('RCL');
      return;
    }
    if (alpha) {
      setAlpha(false);
      openMode('RCL');
      return;
    }
    setStoPending((p) => !p);
    setShift(false);
    setAlpha(false);
    flashNote('STO: Chọn biến A–F, x, y, M');
  }, [alpha, flashNote, openMode, shift]);

  const handleDpad = useCallback(
    (dir: 'up' | 'down' | 'left' | 'right') => {
      if (mode === 'MENU') {
        setMenuIndex((idx) => {
          const row = Math.floor(idx / 4);
          const col = idx % 4;
          if (dir === 'left') return row * 4 + ((col + 3) % 4);
          if (dir === 'right') return row * 4 + ((col + 1) % 4);
          if (dir === 'up') return ((row + 2) % 3) * 4 + col;
          return ((row + 1) % 3) * 4 + col;
        });
        return;
      }
      if (mode !== 'COMP') return;
      if (dir === 'left') {
        setJustEvaluated(false);
        setCursor((c) => Math.max(0, c - 1));
      } else if (dir === 'right') {
        setJustEvaluated(false);
        setCursor((c) => Math.min(expr.length, c + 1));
      } else if (dir === 'up') {
        if (history.length === 0) return;
        const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        const item = history[nextIdx];
        setHistoryIdx(nextIdx);
        setExpr(item.expr);
        setCursor(item.expr.length);
        setResultText(item.result);
        setLastValue(item.value);
        setErrorText(null);
      } else if (dir === 'down') {
        if (history.length === 0 || historyIdx === -1) return;
        const nextIdx = historyIdx + 1;
        if (nextIdx >= history.length) {
          setHistoryIdx(-1);
          setExpr('');
          setCursor(0);
          return;
        }
        const item = history[nextIdx];
        setHistoryIdx(nextIdx);
        setExpr(item.expr);
        setCursor(item.expr.length);
        setResultText(item.result);
        setLastValue(item.value);
        setErrorText(null);
      }
    },
    [expr.length, history, historyIdx, mode]
  );

  // Keyboard support (now includes A–F, x, y, M, :, , =)
  useEffect(() => {
    if (!open || minimized) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)
      ) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const k = e.key;
      if (mode === 'MENU') {
        const hit = MENU_ITEMS.find((m) => m.key === k.toUpperCase());
        if (hit) { e.preventDefault(); openMode(hit.mode); return; }
        if (k === 'ArrowLeft') { e.preventDefault(); handleDpad('left'); return; }
        if (k === 'ArrowRight') { e.preventDefault(); handleDpad('right'); return; }
        if (k === 'ArrowUp') { e.preventDefault(); handleDpad('up'); return; }
        if (k === 'ArrowDown') { e.preventDefault(); handleDpad('down'); return; }
        if (k === 'Enter') { e.preventDefault(); openMode(MENU_ITEMS[menuIndex].mode); return; }
        if (k === 'Escape') { e.preventDefault(); setMode('COMP'); return; }
        return;
      }
      if (mode !== 'COMP') {
        if (k === 'Escape') { e.preventDefault(); setMode('COMP'); }
        return;
      }
      if (/^[0-9.]$/.test(k)) { e.preventDefault(); insertText(k, true); }
      else if (k === '+' || k === '-' || k === '*' || k === '/' || k === '^') {
        e.preventDefault();
        insertText(k === '*' ? '×' : k === '/' ? '÷' : k, false);
      } else if (k === '(' || k === ')' || k === ',' || k === ':') {
        e.preventDefault();
        insertText(k, k === '(');
      } else if (['a', 'b', 'c', 'd', 'e', 'f'].includes(k.toLowerCase()) && k !== 'e') {
        e.preventDefault();
        insertText(k.toUpperCase(), true);
      } else if (k === 'e') {
        e.preventDefault();
        insertText('e', true);
      } else if (k === 'E') {
        e.preventDefault();
        insertText('E', true);
      } else if (k === 'x' || k === 'X' || k === 'y' || k === 'Y') {
        e.preventDefault();
        insertText(k.toLowerCase(), true);
      } else if (k === 'M' || k === 'm') {
        e.preventDefault();
        insertText('M', true);
      } else if (k === 'Enter') { e.preventDefault(); handleEvaluate(); }
      else if (k === '=') {
        e.preventDefault();
        if (expr.includes('x') || /^[A-FMxy]$/.test(expr.trim()) || expr.includes(':')) insertText('=', false);
        else handleEvaluate();
      } else if (k === 'Backspace') { e.preventDefault(); handleDelete(); }
      else if (k === 'Escape') { e.preventDefault(); handleClearAC(); }
      else if (k === 'ArrowLeft') { e.preventDefault(); handleDpad('left'); }
      else if (k === 'ArrowRight') { e.preventDefault(); handleDpad('right'); }
      else if (k === 'ArrowUp') { e.preventDefault(); handleDpad('up'); }
      else if (k === 'ArrowDown') { e.preventDefault(); handleDpad('down'); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expr, handleClearAC, handleDelete, handleDpad, handleEvaluate, insertText, menuIndex, minimized, mode, open, openMode]);

  const onPointerDownHeader = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMoveHeader = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setPos({
      x: Math.max(4, Math.min(window.innerWidth - 160, dragRef.current.origX + dx)),
      y: Math.max(4, Math.min(window.innerHeight - 60, dragRef.current.origY + dy)),
    });
  };
  const onPointerUpHeader = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      dragRef.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Computed outputs for advanced modes
  const baseVal = parseBaseInput(baseInput, baseMode);
  const baseVal2 = parseBaseInput(baseInput2, baseMode);
  const baseComputed =
    baseOp === 'NONE' || baseVal === null || baseVal2 === null
      ? baseVal
      : baseOp === 'AND'
        ? (baseVal & baseVal2) >>> 0
        : baseOp === 'OR'
          ? (baseVal | baseVal2) >>> 0
          : (baseVal ^ baseVal2) >>> 0;

  const tableResult = useMemo(
    () => (mode === 'TABLE' ? buildFunctionTable(tblExpr, Number(tblStart), Number(tblEnd), Number(tblStep), angleUnit) : null),
    [angleUnit, mode, tblEnd, tblExpr, tblStart, tblStep]
  );
  const poly2Sol = useMemo(
    () => (mode === 'EQN' && eqnSub === 'POLY2' ? solveQuadratic(Number(poly2.a), Number(poly2.b), Number(poly2.c)) : null),
    [eqnSub, mode, poly2]
  );
  const poly3Sol = useMemo(
    () => (mode === 'EQN' && eqnSub === 'POLY3' ? solveCubic(Number(poly3.a), Number(poly3.b), Number(poly3.c), Number(poly3.d)) : null),
    [eqnSub, mode, poly3]
  );
  const sys2Sol = useMemo(
    () =>
      mode === 'EQN' && eqnSub === 'SYS2'
        ? solveLinearSystem2(Number(sys2.a1), Number(sys2.b1), Number(sys2.c1), Number(sys2.a2), Number(sys2.b2), Number(sys2.c2))
        : null,
    [eqnSub, mode, sys2]
  );
  const sys3Sol = useMemo(
    () =>
      mode === 'EQN' && eqnSub === 'SYS3'
        ? solveLinearSystem3(sys3.map((r) => r.map(Number)))
        : null,
    [eqnSub, mode, sys3]
  );
  const statsOut = useMemo(() => {
    if (mode !== 'STATS') return null;
    const nums = statsInput
      .split(/[\s,;]+/)
      .map(Number)
      .filter((n) => Number.isFinite(n));
    if (nums.length === 0) return null;
    const sorted = [...nums].sort((a, b) => a - b);
    const sum = nums.reduce((s, v) => s + v, 0);
    const mean = sum / nums.length;
    const variance = nums.reduce((s, v) => s + (v - mean) ** 2, 0) / nums.length;
    const sampleVar = nums.length > 1 ? nums.reduce((s, v) => s + (v - mean) ** 2, 0) / (nums.length - 1) : 0;
    const mid = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    return {
      n: nums.length,
      sum: cleanNumber(sum),
      mean: cleanNumber(mean),
      sd: cleanNumber(Math.sqrt(variance)),
      sampleSd: cleanNumber(Math.sqrt(sampleVar)),
      median: cleanNumber(median),
      min: sorted[0],
      max: sorted[sorted.length - 1],
    };
  }, [mode, statsInput]);

  if (!open) return null;

  if (minimized) {
    return (
      <div
        role="region"
        aria-label="Máy tính khoa học thu gọn"
        style={{ transform: `translate3d(${Math.max(8, pos.x)}px, ${Math.max(8, Math.min(pos.y, window.innerHeight - 56))}px, 0)` }}
        className="fixed top-0 left-0 z-50 flex items-center gap-2 px-3 h-11 rounded-full bg-[#1C1F26] text-white border border-white/15 shadow-xl select-none"
      >
        <div
          onPointerDown={onPointerDownHeader}
          onPointerMove={onPointerMoveHeader}
          onPointerUp={onPointerUpHeader}
          className="flex items-center gap-2 cursor-grab active:cursor-grabbing touch-none pr-1"
        >
          <Calculator className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs font-semibold tracking-tight whitespace-nowrap">ONTHI-10 · 580</span>
          <span className="font-mono text-xs text-emerald-300 tabular-nums max-w-[100px] truncate">
            {errorText ? 'ERR' : resultText}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-[11px] font-medium cursor-pointer whitespace-nowrap"
        >
          Mở
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng máy tính"
          className="inline-flex items-center justify-center w-7 h-7 rounded-md hover:bg-white/15 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="Máy tính khoa học ONTHI-10 Scientific 580"
      style={{
        width: CALC_WIDTH,
        maxWidth: 'calc(100vw - 16px)',
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      className="fixed top-0 left-0 z-50 select-none will-change-transform rounded-[26px] shadow-[0_24px_60px_rgba(0,0,0,0.44),0_4px_12px_rgba(0,0,0,0.28)] border border-[#4B5563]/60 overflow-hidden bg-gradient-to-b from-[#D4D8DD] via-[#1C1E23] to-[#C8CDD3] p-[3px]"
    >
      <div
        className="rounded-[23px] px-4 pt-2.5 pb-2.5 text-white"
        style={{
          backgroundColor: '#1E2025',
          backgroundImage:
            'linear-gradient(135deg, rgba(255,255,255,0.03) 25%, transparent 25%), linear-gradient(225deg, rgba(255,255,255,0.03) 25%, transparent 25%), linear-gradient(45deg, rgba(0,0,0,0.18) 25%, transparent 25%), linear-gradient(315deg, rgba(0,0,0,0.18) 25%, #1E2025 25%)',
          backgroundSize: '8px 8px',
        }}
      >
        {/* Draggable Branding Bar */}
        <div
          onPointerDown={onPointerDownHeader}
          onPointerMove={onPointerMoveHeader}
          onPointerUp={onPointerUpHeader}
          className="flex items-center justify-between gap-2 pb-1.5 cursor-grab active:cursor-grabbing touch-none"
        >
          <div className="flex items-baseline gap-1.5 whitespace-nowrap">
            <span className="text-[14px] font-bold tracking-[0.06em] text-white">ONTHI-10</span>
            <span className="text-white/35 text-xs">|</span>
            <span className="text-[11px] font-semibold tracking-[0.12em] text-[#CBD5E1]">
              SCIENTIFIC 580
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setMinimized(true)}
              aria-label="Thu gọn máy tính"
              title="Thu gọn"
              className="inline-flex items-center justify-center w-6.5 h-6.5 rounded-full bg-white/10 hover:bg-white/20 text-[#CBD5E1] cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng máy tính (Alt+C)"
              title="Đóng (Alt+C)"
              className="inline-flex items-center justify-center w-6.5 h-6.5 rounded-full bg-white/10 hover:bg-rose-500 text-[#CBD5E1] hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Glossy Bezel + High-Resolution Dot-Matrix LCD Screen */}
        <div className="rounded-[12px] bg-[#0B0D10] p-[6px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)] border border-white/10 mb-1.5">
          <div className="rounded-[6px] bg-gradient-to-b from-[#DFE8D9] to-[#CED9C7] text-[#142013] px-3 py-2 min-h-[168px] max-h-[240px] flex flex-col justify-between shadow-[inset_0_2px_5px_rgba(20,32,19,0.22)] overflow-hidden">
            {/* Status strip */}
            <div className="flex items-center justify-between text-[9.5px] font-mono font-bold tracking-tight leading-none pb-1.5 border-b border-[#142013]/15 shrink-0">
              <div className="flex items-center gap-1">
                <span className={`px-1 rounded-[2px] ${shift ? 'bg-[#CA8A04] text-white' : 'text-[#142013]/25'}`}>S</span>
                <span className={`px-1 rounded-[2px] ${alpha ? 'bg-[#E11D48] text-white' : 'text-[#142013]/25'}`}>A</span>
                <span className={`px-1 rounded-[2px] ${stoPending ? 'bg-[#142013] text-[#DFE8D9] animate-pulse' : 'text-[#142013]/25'}`}>STO</span>
                <span className={`px-1 rounded-[2px] ${memory !== 0 ? 'bg-[#142013] text-[#DFE8D9]' : 'text-[#142013]/25'}`}>M</span>
              </div>
              <div className="flex items-center gap-1.5">
                {mode !== 'COMP' && (
                  <button
                    type="button"
                    onClick={() => setMode('COMP')}
                    className="px-1 rounded-[2px] border border-[#142013]/40 text-[#142013] hover:bg-[#142013]/15 cursor-pointer"
                  >
                    COMP
                  </button>
                )}
                {mode !== 'MENU' && (
                  <button
                    type="button"
                    onClick={() => setMode('MENU')}
                    className="px-1 rounded-[2px] border border-[#142013]/40 text-[#142013] hover:bg-[#142013]/15 cursor-pointer"
                  >
                    MENU
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setAngleUnit((u) => (u === 'DEG' ? 'RAD' : 'DEG'))}
                  className="px-1 rounded-[2px] bg-[#142013] text-[#DFE8D9] cursor-pointer"
                >
                  {angleUnit}
                </button>
                <span>{mode === 'CALC_VAR' ? 'CALC' : mode}</span>
              </div>
            </div>

            {/* LCD Body */}
            <div className="flex-1 flex flex-col justify-between pt-1.5 overflow-y-auto min-h-0">
              {mode === 'COMP' && (
                <>
                  <div className="text-[15.5px] min-h-[28px] leading-snug overflow-x-auto text-left">
                    {renderNaturalExpr(expr, cursor, !justEvaluated)}
                  </div>
                  <div className="flex items-end justify-between gap-2 pt-2">
                    <span className="text-[10.5px] font-mono text-[#142013]/75 truncate">
                      {optnNote ?? (stoPending ? 'Chọn biến A–F, x, y, M' : alpha ? 'ALPHA: Chữ / Biến / =' : shift ? 'SHIFT: Hàm vàng' : displayFmt !== 'DEC' ? displayFmt : historyIdx !== -1 ? `H:${historyIdx + 1}/${history.length}` : '')}
                    </span>
                    <span className={`font-mono font-bold tabular-nums text-right ${displayFmt === 'FACT' ? 'text-[19px] leading-tight' : errorText ? 'text-[13px] text-[#7F1D1D]' : 'text-[28px] leading-none'} truncate`}>
                      {errorText ?? resultText}
                    </span>
                  </div>
                </>
              )}

              {/* 12-Mode ClassWiz MENU Grid (3 × 4) */}
              {mode === 'MENU' && (
                <div className="flex flex-col justify-between h-full gap-1.5">
                  <div className="grid grid-cols-4 gap-1.5">
                    {MENU_ITEMS.map((item, idx) => {
                      const active = idx === menuIndex;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => {
                            setMenuIndex(idx);
                            openMode(item.mode);
                          }}
                          className={`relative h-[34px] rounded-[4px] border flex items-center justify-center cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#142013] text-[#DFE8D9] border-[#142013]'
                              : 'bg-white/25 text-[#142013] border-[#142013]/30 hover:bg-[#142013]/15'
                          }`}
                          title={`${item.key}: ${item.label}`}
                        >
                          <ModeIcon kind={item.icon} />
                          <span className={`absolute bottom-[1.5px] right-[2.5px] text-[8.5px] font-mono font-bold leading-none ${active ? 'text-[#DFE8D9]' : 'text-[#142013]/80'}`}>
                            {item.key}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="text-[12px] font-mono font-bold leading-none pt-1.5 border-t border-[#142013]/20 flex items-center justify-between">
                    <span>{MENU_ITEMS[menuIndex].key}:{MENU_ITEMS[menuIndex].label}</span>
                    <span className="text-[9.5px] opacity-65">Bấm phím/ô</span>
                  </div>
                </div>
              )}

              {/* OPTN Quick Function Palette */}
              {mode === 'OPTN' && (
                <div className="space-y-1.5 font-mono text-[10px]">
                  <div className="font-bold text-[10.5px]">OPTN — Hàm mở rộng (fx-580VN X)</div>
                  <div className="grid grid-cols-4 gap-1">
                    {[
                      { label: 'GCD(', insert: 'GCD(' },
                      { label: 'LCM(', insert: 'LCM(' },
                      { label: 'nPr(', insert: 'nPr(' },
                      { label: 'nCr(', insert: 'nCr(' },
                      { label: 'Ran#', insert: 'Ran#' },
                      { label: 'RanInt(', insert: 'RanInt#(' },
                      { label: 'Abs(', insert: 'abs(' },
                      { label: 'Rnd(', insert: 'Rnd(' },
                      { label: 'Int(', insert: 'Int(' },
                      { label: 'Intg(', insert: 'Intg(' },
                      { label: 'mod(', insert: 'mod(' },
                      { label: 'log(a,b)', insert: 'log(' },
                      { label: 'Pol(', insert: 'Pol(' },
                      { label: 'Rec(', insert: 'Rec(' },
                      { label: 'FACT', action: () => { setMode('COMP'); const f = factorizeInteger(lastValue); if (f) { setResultText(f); setDisplayFmt('FACT'); } else flashNote('Cần số nguyên'); } },
                      { label: 'EQN', action: () => openMode('EQN') },
                    ].map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          if (opt.action) opt.action();
                          else if (opt.insert) { setMode('COMP'); insertText(opt.insert, true); }
                        }}
                        className="px-1 py-1 rounded border border-[#142013]/35 hover:bg-[#142013] hover:text-[#DFE8D9] font-bold cursor-pointer truncate"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* RCL: Variable Memory Viewer */}
              {mode === 'RCL' && (
                <div className="space-y-1.5 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">Biến nhớ (Bấm để chèn)</span>
                    <button
                      type="button"
                      onClick={() => { setVars({ ...DEFAULT_VARS }); flashNote('Đã xóa biến'); }}
                      className="underline cursor-pointer text-[9.5px]"
                    >
                      Xóa hết
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {VAR_NAMES.map((vn) => (
                      <button
                        key={vn}
                        type="button"
                        onClick={() => { setMode('COMP'); insertText(vn, true); }}
                        className="flex items-center justify-between px-1.5 py-1 rounded bg-[#142013]/10 hover:bg-[#142013] hover:text-[#DFE8D9] cursor-pointer tabular-nums"
                      >
                        <b>{vn}</b>
                        <span className="truncate ml-1">{formatCalcNumber(vars[vn])}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CONST: Scientific Constants */}
              {mode === 'CONST' && (
                <div className="space-y-1 font-mono text-[10px]">
                  <div className="font-bold">Hằng số khoa học (CONST)</div>
                  <div className="grid grid-cols-2 gap-1 max-h-[112px] overflow-y-auto">
                    {SCIENTIFIC_CONSTANTS.map((c) => (
                      <button
                        key={c.symbol}
                        type="button"
                        onClick={() => { setMode('COMP'); insertText(c.value, true); flashNote(`${c.symbol} (${c.unit || 'hằng số'})`); }}
                        className="flex items-center justify-between px-1.5 py-1 rounded border border-[#142013]/30 hover:bg-[#142013] hover:text-[#DFE8D9] cursor-pointer text-left"
                        title={c.name}
                      >
                        <span className="font-bold">{c.symbol}</span>
                        <span className="text-[9px] truncate ml-1">{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* CONV: Unit Conversions applied to lastValue */}
              {mode === 'CONV' && (
                <div className="space-y-1 font-mono text-[10px]">
                  <div className="font-bold">Đổi đơn vị từ {formatCalcNumber(lastValue)}</div>
                  <div className="grid grid-cols-2 gap-1 max-h-[112px] overflow-y-auto">
                    {UNIT_CONVERSIONS.map((cv) => {
                      const out = cleanNumber(cv.convert(lastValue));
                      return (
                        <button
                          key={cv.label}
                          type="button"
                          onClick={() => {
                            setPreAns(ans);
                            setAns(out);
                            setLastValue(out);
                            setResultText(formatCalcNumber(out));
                            setDisplayFmt('DEC');
                            setMode('COMP');
                            flashNote(`${cv.label} (${cv.unit})`);
                          }}
                          className="flex items-center justify-between px-1.5 py-1 rounded border border-[#142013]/30 hover:bg-[#142013] hover:text-[#DFE8D9] cursor-pointer"
                        >
                          <span className="font-bold">{cv.label}</span>
                          <span className="tabular-nums text-[9.5px]">{formatCalcNumber(out)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* CALC Variable Prompt */}
              {mode === 'CALC_VAR' && (
                <div className="space-y-1.5 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold truncate">CALC: {formatExprForDisplay(expr)}</span>
                    <button type="button" onClick={() => setMode('COMP')} className="underline cursor-pointer shrink-0 ml-1">Xong</button>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {(Object.keys(calcDraftVars) as VarName[]).map((vn) => (
                      <label key={vn} className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">
                        <b>{vn}=</b>
                        <input
                          type="number"
                          step="any"
                          value={calcDraftVars[vn] ?? '0'}
                          onChange={(e) => {
                            const nextDraft = { ...calcDraftVars, [vn]: e.target.value };
                            setCalcDraftVars(nextDraft);
                            const evalVars: CalcVars = { ...vars };
                            for (const k of Object.keys(nextDraft) as VarName[]) {
                              evalVars[k] = Number(nextDraft[k]) || 0;
                            }
                            setVars(evalVars);
                            const r = evaluateExpression(expr, { angleUnit, ans, preAns, memory: evalVars.M, vars: evalVars });
                            if (r.ok && r.value !== undefined) {
                              setCalcVarResult(formatCalcNumber(r.value));
                              setLastValue(r.value);
                              setResultText(formatCalcNumber(r.value));
                            } else {
                              setCalcVarResult(r.error ?? 'ERROR');
                            }
                          }}
                          className="w-full bg-transparent outline-none font-bold tabular-nums"
                        />
                      </label>
                    ))}
                  </div>
                  <div className="font-bold text-[14px] border-t border-[#142013]/20 pt-1">
                    = {calcVarResult ?? '0'}
                  </div>
                </div>
              )}

              {/* RESET Menu */}
              {mode === 'RESET' && (
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="font-bold">RESET (SHIFT + 9)</div>
                  <div className="grid grid-cols-1 gap-1">
                    <button
                      type="button"
                      onClick={() => { setVars({ ...DEFAULT_VARS }); setMode('COMP'); flashNote('Đã xóa biến A–F, x, y, M'); }}
                      className="p-1.5 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer"
                    >
                      1: Xóa bộ nhớ biến (A–F, x, y, M)
                    </button>
                    <button
                      type="button"
                      onClick={() => { setHistory([]); setHistoryIdx(-1); setMode('COMP'); flashNote('Đã xóa lịch sử phép tính'); }}
                      className="p-1.5 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer"
                    >
                      2: Xóa lịch sử phép tính
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVars({ ...DEFAULT_VARS });
                        setHistory([]);
                        setHistoryIdx(-1);
                        setAns(0);
                        setPreAns(0);
                        setLastValue(0);
                        setExpr('');
                        setCursor(0);
                        setResultText('0');
                        setAngleUnit('DEG');
                        setMode('COMP');
                        flashNote('Reset hoàn tất');
                      }}
                      className="p-1.5 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer"
                    >
                      3: Khởi tạo lại tất cả (All)
                    </button>
                  </div>
                </div>
              )}

              {/* Mode 2: Complex */}
              {mode === 'COMPLEX' && (() => {
                const a = Number(cplx.a) || 0, b = Number(cplx.b) || 0;
                const c = Number(cplx.c) || 0, d = Number(cplx.d) || 0;
                let re = 0, im = 0, err = false;
                if (cplx.op === '+') { re = a + c; im = b + d; }
                else if (cplx.op === '-') { re = a - c; im = b - d; }
                else if (cplx.op === '×') { re = a * c - b * d; im = a * d + b * c; }
                else {
                  const den = c * c + d * d;
                  if (den === 0) err = true;
                  else { re = (a * c + b * d) / den; im = (b * c - a * d) / den; }
                }
                const mod = Math.hypot(a, b);
                const argRad = Math.atan2(b, a);
                const arg = angleUnit === 'DEG' ? (argRad * 180) / Math.PI : argRad;
                return (
                  <div className="space-y-1.5 font-mono text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <input type="number" step="any" value={cplx.a} onChange={(e) => setCplx((p) => ({ ...p, a: e.target.value }))} className="w-12 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none tabular-nums" />
                      <span>+</span>
                      <input type="number" step="any" value={cplx.b} onChange={(e) => setCplx((p) => ({ ...p, b: e.target.value }))} className="w-12 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none tabular-nums" />
                      <span>i</span>
                      <button
                        type="button"
                        onClick={() => setCplx((p) => ({ ...p, op: p.op === '+' ? '-' : p.op === '-' ? '×' : p.op === '×' ? '÷' : '+' }))}
                        className="px-2 py-0.5 rounded bg-[#142013] text-[#DFE8D9] cursor-pointer font-bold"
                      >
                        {cplx.op}
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input type="number" step="any" value={cplx.c} onChange={(e) => setCplx((p) => ({ ...p, c: e.target.value }))} className="w-12 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none tabular-nums" />
                      <span>+</span>
                      <input type="number" step="any" value={cplx.d} onChange={(e) => setCplx((p) => ({ ...p, d: e.target.value }))} className="w-12 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none tabular-nums" />
                      <span>i</span>
                      <span className="ml-auto text-[9.5px]">|z₁|={formatCalcNumber(mod)} ∠{formatCalcNumber(arg)}{angleUnit === 'DEG' ? '°' : ''}</span>
                    </div>
                    <div className="font-bold text-[12.5px] border-t border-[#142013]/20 pt-1">
                      {err ? 'Math ERROR (chia 0)' : `= ${formatCalcNumber(re)} ${im >= 0 ? '+' : '-'} ${formatCalcNumber(Math.abs(im))}i`}
                    </div>
                  </div>
                );
              })()}

              {/* Mode 3: Base-N (+ bitwise AND/OR/XOR) */}
              {mode === 'BASE' && (
                <div className="space-y-1 font-mono text-[10.5px]">
                  <div className="flex items-center justify-between gap-1">
                    {(['DEC', 'HEX', 'BIN', 'OCT'] as BaseMode[]).map((bm) => (
                      <button
                        key={bm}
                        type="button"
                        onClick={() => {
                          if (baseVal !== null) setBaseInput(formatBase(baseVal, bm));
                          setBaseMode(bm);
                        }}
                        className={`flex-1 rounded text-[9.5px] font-bold py-0.5 cursor-pointer ${
                          baseMode === bm ? 'bg-[#142013] text-[#DFE8D9]' : 'border border-[#142013]/30'
                        }`}
                      >
                        {bm}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-1">
                    <input
                      type="text"
                      value={baseInput}
                      onChange={(e) => setBaseInput(e.target.value.toUpperCase())}
                      placeholder="A"
                      className="flex-1 bg-[#142013]/10 rounded px-1.5 py-0.5 text-[12px] font-bold outline-none tabular-nums min-w-0"
                    />
                    <button
                      type="button"
                      onClick={() => setBaseOp((o) => (o === 'NONE' ? 'AND' : o === 'AND' ? 'OR' : o === 'OR' ? 'XOR' : 'NONE'))}
                      className="px-1.5 py-0.5 rounded bg-[#142013] text-[#DFE8D9] text-[9.5px] font-bold cursor-pointer shrink-0"
                    >
                      {baseOp === 'NONE' ? 'Đổi hệ' : baseOp}
                    </button>
                    {baseOp !== 'NONE' && (
                      <input
                        type="text"
                        value={baseInput2}
                        onChange={(e) => setBaseInput2(e.target.value.toUpperCase())}
                        placeholder="B"
                        className="w-16 bg-[#142013]/10 rounded px-1.5 py-0.5 text-[12px] font-bold outline-none tabular-nums"
                      />
                    )}
                  </div>
                  {baseComputed === null ? (
                    <div className="text-[#7F1D1D] font-bold">Không hợp lệ với hệ {baseMode}</div>
                  ) : (
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[10px] font-semibold leading-snug tabular-nums">
                      <div>D: {formatBase(baseComputed, 'DEC')}</div>
                      <div>H: {formatBase(baseComputed, 'HEX')}</div>
                      <div className="col-span-2 break-all">B: {formatBase(baseComputed, 'BIN')}</div>
                      <div>O: {formatBase(baseComputed, 'OCT')}</div>
                    </div>
                  )}
                </div>
              )}

              {/* Mode 4: Matrix 2x2 */}
              {mode === 'MATRIX' && (() => {
                const a = Number(mat.a) || 0, b = Number(mat.b) || 0, c = Number(mat.c) || 0, d = Number(mat.d) || 0;
                const det = cleanNumber(a * d - b * c);
                return (
                  <div className="space-y-1.5 font-mono text-[10.5px]">
                    <div className="flex items-start gap-3">
                      <div className="grid grid-cols-2 gap-1 w-32 shrink-0">
                        {(['a', 'b', 'c', 'd'] as const).map((k) => (
                          <input key={k} type="number" step="any" value={mat[k]} onChange={(e) => setMat((p) => ({ ...p, [k]: e.target.value }))} className="bg-[#142013]/10 rounded px-1.5 py-1 outline-none tabular-nums text-center font-bold" />
                        ))}
                      </div>
                      <div className="text-[10px] space-y-0.5">
                        <div><b>Det(A):</b> {formatCalcNumber(det)}</div>
                        <div><b>Tr(A):</b> {formatCalcNumber(a + d)}</div>
                        <div><b>Aᵀ:</b> [{a},{c}; {b},{d}]</div>
                      </div>
                    </div>
                    {Math.abs(det) > 1e-12 && (
                      <div className="text-[10px] border-t border-[#142013]/20 pt-1">
                        <b>A⁻¹:</b> [{formatCalcNumber(d / det)}, {formatCalcNumber(-b / det)}; {formatCalcNumber(-c / det)}, {formatCalcNumber(a / det)}]
                      </div>
                    )}
                  </div>
                );
              })()}

              {/* Mode 5: Vector 3D (+ cross product & angle) */}
              {mode === 'VECTOR' && (() => {
                const ax = Number(vec.ax) || 0, ay = Number(vec.ay) || 0, az = Number(vec.az) || 0;
                const bx = Number(vec.bx) || 0, by = Number(vec.by) || 0, bz = Number(vec.bz) || 0;
                const dot = cleanNumber(ax * bx + ay * by + az * bz);
                const magA = cleanNumber(Math.hypot(ax, ay, az));
                const magB = cleanNumber(Math.hypot(bx, by, bz));
                const cx = cleanNumber(ay * bz - az * by);
                const cy = cleanNumber(az * bx - ax * bz);
                const cz = cleanNumber(ax * by - ay * bx);
                const cosT = magA > 0 && magB > 0 ? Math.max(-1, Math.min(1, dot / (magA * magB))) : 0;
                const ang = angleUnit === 'DEG' ? (Math.acos(cosT) * 180) / Math.PI : Math.acos(cosT);
                return (
                  <div className="space-y-1 font-mono text-[10.5px]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold">u:</span>
                      {(['ax', 'ay', 'az'] as const).map((k) => (
                        <input key={k} type="number" step="any" value={vec[k]} onChange={(e) => setVec((p) => ({ ...p, [k]: e.target.value }))} className="w-16 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none tabular-nums font-bold" />
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold">v:</span>
                      {(['bx', 'by', 'bz'] as const).map((k) => (
                        <input key={k} type="number" step="any" value={vec[k]} onChange={(e) => setVec((p) => ({ ...p, [k]: e.target.value }))} className="w-16 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none tabular-nums font-bold" />
                      ))}
                    </div>
                    <div className="border-t border-[#142013]/20 pt-1 tabular-nums text-[9.5px] space-y-0.5">
                      <div><b>u·v</b>={formatCalcNumber(dot)} · <b>|u|</b>={formatCalcNumber(magA)} · <b>|v|</b>={formatCalcNumber(magB)}</div>
                      <div><b>[u,v]</b>=({cx}; {cy}; {cz}) · <b>∠(u,v)</b>={formatCalcNumber(ang)}{angleUnit === 'DEG' ? '°' : ''}</div>
                    </div>
                  </div>
                );
              })()}

              {/* Mode 6: Statistics */}
              {mode === 'STATS' && (
                <div className="space-y-1 font-mono text-[10.5px]">
                  <input
                    type="text"
                    value={statsInput}
                    onChange={(e) => setStatsInput(e.target.value)}
                    placeholder="VD: 7, 8, 9, 10"
                    className="w-full bg-[#142013]/10 rounded px-2 py-1 text-[11px] font-bold outline-none tabular-nums"
                  />
                  {statsOut ? (
                    <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 font-semibold tabular-nums leading-snug text-[10px]">
                      <div>n = {statsOut.n}</div>
                      <div>∑x = {formatCalcNumber(statsOut.sum)}</div>
                      <div>x̄ = {formatCalcNumber(statsOut.mean)}</div>
                      <div>Med = {formatCalcNumber(statsOut.median)}</div>
                      <div>σ = {formatCalcNumber(statsOut.sd)}</div>
                      <div>s = {formatCalcNumber(statsOut.sampleSd)}</div>
                      <div>min = {statsOut.min}</div>
                      <div>max = {statsOut.max}</div>
                    </div>
                  ) : (
                    <div>Nhập các số cách nhau bởi dấu phẩy</div>
                  )}
                </div>
              )}

              {/* Mode 7: Distribution */}
              {mode === 'DIST' && (
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="font-bold">Phân phối chuẩn N(0, 1)</div>
                  <label className="flex items-center gap-2">
                    <span>z =</span>
                    <input type="number" step="0.01" value={zScore} onChange={(e) => setZScore(e.target.value)} className="w-24 bg-[#142013]/10 rounded px-2 py-1 font-bold outline-none tabular-nums" />
                  </label>
                  <div className="font-bold text-[11.5px] border-t border-[#142013]/20 pt-1 tabular-nums space-y-0.5">
                    <div>P(Z ≤ {zScore || 0}) = {normalCDF(Number(zScore) || 0).toFixed(5)}</div>
                    <div className="text-[10px] font-normal">φ({zScore || 0}) = {normalPDF(Number(zScore) || 0).toFixed(5)}</div>
                  </div>
                </div>
              )}

              {/* Mode 8: Table f(x) */}
              {mode === 'TABLE' && (
                <div className="space-y-1.5 font-mono text-[10.5px]">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold">f(x)=</span>
                    <input type="text" value={tblExpr} onChange={(e) => setTblExpr(e.target.value)} className="flex-1 bg-[#142013]/10 rounded px-1.5 py-0.5 outline-none font-bold" />
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    <label className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">S<input type="number" step="any" value={tblStart} onChange={(e) => setTblStart(e.target.value)} className="w-full bg-transparent outline-none tabular-nums font-bold" /></label>
                    <label className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">E<input type="number" step="any" value={tblEnd} onChange={(e) => setTblEnd(e.target.value)} className="w-full bg-transparent outline-none tabular-nums font-bold" /></label>
                    <label className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">Δ<input type="number" step="any" value={tblStep} onChange={(e) => setTblStep(e.target.value)} className="w-full bg-transparent outline-none tabular-nums font-bold" /></label>
                  </div>
                  <div className="border-t border-[#142013]/20 pt-1 max-h-[112px] overflow-y-auto grid grid-cols-2 gap-x-3 gap-y-0.5 tabular-nums leading-snug">
                    {tableResult?.ok
                      ? tableResult.rows.map((r, i) => (
                          <div key={i} className="flex justify-between">
                            <span>x={r.x}</span>
                            <span className="font-bold">{r.fx}</span>
                          </div>
                        ))
                      : <div className="col-span-2 text-[#7F1D1D]">{tableResult?.error}</div>}
                  </div>
                </div>
              )}

              {/* Mode 9: Equation / Func */}
              {mode === 'EQN' && (
                <div className="font-mono text-[10.5px] space-y-1.5">
                  {eqnSub === 'MENU' && (
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      <button type="button" onClick={() => setEqnSub('SYS2')} className="p-2 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer">1: Hệ PT 2 ẩn</button>
                      <button type="button" onClick={() => setEqnSub('SYS3')} className="p-2 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer">2: Hệ PT 3 ẩn</button>
                      <button type="button" onClick={() => setEqnSub('POLY2')} className="p-2 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer">3: PT bậc 2</button>
                      <button type="button" onClick={() => setEqnSub('POLY3')} className="p-2 rounded border border-[#142013]/40 hover:bg-[#142013] hover:text-[#DFE8D9] text-left font-bold cursor-pointer">4: PT bậc 3</button>
                    </div>
                  )}

                  {eqnSub === 'POLY2' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">ax² + bx + c = 0</span>
                        <button type="button" onClick={() => setEqnSub('MENU')} className="underline cursor-pointer">Đổi</button>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['a', 'b', 'c'] as const).map((k) => (
                          <label key={k} className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">
                            <b>{k}:</b>
                            <input type="number" step="any" value={poly2[k]} onChange={(e) => setPoly2((p) => ({ ...p, [k]: e.target.value }))} className="w-full bg-transparent outline-none font-bold tabular-nums" />
                          </label>
                        ))}
                      </div>
                      {poly2Sol && (
                        <div className="font-bold text-[11.5px] border-t border-[#142013]/20 pt-1">
                          {poly2Sol.roots && poly2Sol.roots.length === 2
                            ? `x₁ = ${formatCalcNumber(poly2Sol.roots[0])};  x₂ = ${formatCalcNumber(poly2Sol.roots[1])}`
                            : poly2Sol.roots && poly2Sol.roots.length === 1
                              ? `x = ${formatCalcNumber(poly2Sol.roots[0])}`
                              : poly2Sol.summary}
                          {poly2Sol.vertex && <div className="text-[10px] font-normal opacity-80 pt-0.5">Δ = {formatCalcNumber(poly2Sol.delta ?? 0)} · I({formatCalcNumber(poly2Sol.vertex.x)}; {formatCalcNumber(poly2Sol.vertex.y)})</div>}
                        </div>
                      )}
                    </>
                  )}

                  {eqnSub === 'POLY3' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">ax³ + bx² + cx + d = 0</span>
                        <button type="button" onClick={() => setEqnSub('MENU')} className="underline cursor-pointer">Đổi</button>
                      </div>
                      <div className="grid grid-cols-4 gap-1">
                        {(['a', 'b', 'c', 'd'] as const).map((k) => (
                          <label key={k} className="flex items-center gap-0.5 bg-[#142013]/10 rounded px-1 py-0.5">
                            <b>{k}</b>
                            <input type="number" step="any" value={poly3[k]} onChange={(e) => setPoly3((p) => ({ ...p, [k]: e.target.value }))} className="w-full bg-transparent outline-none font-bold tabular-nums" />
                          </label>
                        ))}
                      </div>
                      {poly3Sol && (
                        <div className="font-bold text-[11px] border-t border-[#142013]/20 pt-1">
                          {poly3Sol.roots.map((r, i) => `x${i + 1}=${formatCalcNumber(r)}`).join('; ')}
                          {poly3Sol.complexNote && <span className="block text-[10px] font-normal opacity-75">{poly3Sol.complexNote}</span>}
                        </div>
                      )}
                    </>
                  )}

                  {eqnSub === 'SYS2' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">Hệ 2 ẩn (aᵢx + bᵢy = cᵢ)</span>
                        <button type="button" onClick={() => setEqnSub('MENU')} className="underline cursor-pointer">Đổi</button>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5">
                        {(['a1', 'b1', 'c1'] as const).map((k) => (
                          <input key={k} type="number" step="any" value={sys2[k]} onChange={(e) => setSys2((p) => ({ ...p, [k]: e.target.value }))} className="bg-[#142013]/10 rounded px-1.5 py-0.5 font-bold outline-none tabular-nums" />
                        ))}
                        {(['a2', 'b2', 'c2'] as const).map((k) => (
                          <input key={k} type="number" step="any" value={sys2[k]} onChange={(e) => setSys2((p) => ({ ...p, [k]: e.target.value }))} className="bg-[#142013]/10 rounded px-1.5 py-0.5 font-bold outline-none tabular-nums" />
                        ))}
                      </div>
                      {sys2Sol && (
                        <div className="font-bold text-[12px] border-t border-[#142013]/20 pt-1">
                          {sys2Sol.kind === 'unique' ? `x = ${formatCalcNumber(sys2Sol.x ?? 0)} ;  y = ${formatCalcNumber(sys2Sol.y ?? 0)}` : sys2Sol.summary}
                        </div>
                      )}
                    </>
                  )}

                  {eqnSub === 'SYS3' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-bold">Hệ 3 ẩn (x, y, z = c)</span>
                        <button type="button" onClick={() => setEqnSub('MENU')} className="underline cursor-pointer">Đổi</button>
                      </div>
                      <div className="space-y-1">
                        {sys3.map((row, rIdx) => (
                          <div key={rIdx} className="grid grid-cols-4 gap-1">
                            {row.map((val, cIdx) => (
                              <input
                                key={cIdx}
                                type="number"
                                step="any"
                                value={val}
                                onChange={(e) => {
                                  const next = sys3.map((r) => [...r]);
                                  next[rIdx][cIdx] = e.target.value;
                                  setSys3(next);
                                }}
                                className="bg-[#142013]/10 rounded px-1 py-0.5 font-bold outline-none tabular-nums text-[10px]"
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                      {sys3Sol && (
                        <div className="font-bold text-[11px] border-t border-[#142013]/20 pt-1">
                          {sys3Sol.kind === 'unique'
                            ? `x=${formatCalcNumber(sys3Sol.x ?? 0)}; y=${formatCalcNumber(sys3Sol.y ?? 0)}; z=${formatCalcNumber(sys3Sol.z ?? 0)}`
                            : sys3Sol.summary}
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Mode A: Inequality */}
              {mode === 'INEQ' && (
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold">BPT bậc 2: ax²+bx+c</span>
                    <select
                      value={ineq.op}
                      onChange={(e) => setIneq((p) => ({ ...p, op: e.target.value as InequalityOp }))}
                      className="bg-[#142013] text-[#DFE8D9] rounded px-1.5 py-0.5 font-bold outline-none cursor-pointer"
                    >
                      <option value=">">&gt; 0</option>
                      <option value="<">&lt; 0</option>
                      <option value=">=">≥ 0</option>
                      <option value="<=">≤ 0</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['a', 'b', 'c'] as const).map((k) => (
                      <label key={k} className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">
                        <b>{k}:</b>
                        <input type="number" step="any" value={ineq[k]} onChange={(e) => setIneq((p) => ({ ...p, [k]: e.target.value }))} className="w-full bg-transparent outline-none font-bold tabular-nums" />
                      </label>
                    ))}
                  </div>
                  <div className="font-bold border-t border-[#142013]/20 pt-1 text-[11.5px]">
                    {solveQuadraticInequality(Number(ineq.a), Number(ineq.b), Number(ineq.c), ineq.op)}
                  </div>
                </div>
              )}

              {/* Mode B: Verify */}
              {mode === 'VERIFY' && (
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold">Kiểm tra Đúng / Sai</span>
                    <div className="flex gap-1">
                      {['=', '≠', '<', '>', '≤', '≥'].map((sym) => (
                        <button key={sym} type="button" onClick={() => setVerifyExpr((s) => s + sym)} className="px-1.5 py-0.5 bg-[#142013]/15 hover:bg-[#142013] hover:text-[#DFE8D9] rounded cursor-pointer font-bold">
                          {sym}
                        </button>
                      ))}
                    </div>
                  </div>
                  <input type="text" value={verifyExpr} onChange={(e) => setVerifyExpr(e.target.value)} className="w-full bg-[#142013]/10 rounded px-2 py-1 font-bold outline-none" />
                  <div className="font-bold text-[13.5px] border-t border-[#142013]/20 pt-1">
                    {verifyOut ?? 'Bấm = để kiểm tra'}
                  </div>
                </div>
              )}

              {/* Mode C: Ratio */}
              {mode === 'RATIO' && (() => {
                const a = Number(ratio.a), b = Number(ratio.b), d = Number(ratio.d);
                const xVal = b !== 0 ? cleanNumber((a * d) / b) : NaN;
                return (
                  <div className="space-y-1.5 font-mono text-[11px]">
                    <div className="font-bold">Tỉ lệ thức: A : B = X : D</div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(['a', 'b', 'd'] as const).map((k) => (
                        <label key={k} className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">
                          <b>{k.toUpperCase()}:</b>
                          <input type="number" step="any" value={ratio[k]} onChange={(e) => setRatio((p) => ({ ...p, [k]: e.target.value }))} className="w-full bg-transparent outline-none font-bold tabular-nums" />
                        </label>
                      ))}
                    </div>
                    <div className="font-bold text-[14px] border-t border-[#142013]/20 pt-1">
                      X = {Number.isFinite(xVal) ? formatCalcNumber(xVal) : 'Math ERROR'}
                    </div>
                  </div>
                );
              })()}

              {/* Integral & Derivative mini modes */}
              {(mode === 'INT' || mode === 'DERIV') && (
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="font-bold">{mode === 'INT' ? 'Tích phân ∫[a→b] f(x)dx' : 'Đạo hàm d/dx tại x₀'}</div>
                  <div className="flex items-center gap-1.5">
                    <span>f(x)=</span>
                    <input type="text" value={calcExpr} onChange={(e) => setCalcExpr(e.target.value)} className="flex-1 bg-[#142013]/10 rounded px-1.5 py-0.5 font-bold outline-none" />
                  </div>
                  {mode === 'INT' ? (
                    <div className="grid grid-cols-2 gap-1.5">
                      <label className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">a=<input type="number" step="any" value={calcA} onChange={(e) => setCalcA(e.target.value)} className="w-full bg-transparent outline-none font-bold tabular-nums" /></label>
                      <label className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5">b=<input type="number" step="any" value={calcB} onChange={(e) => setCalcB(e.target.value)} className="w-full bg-transparent outline-none font-bold tabular-nums" /></label>
                    </div>
                  ) : (
                    <label className="flex items-center gap-1 bg-[#142013]/10 rounded px-1.5 py-0.5 w-32">x₀=<input type="number" step="any" value={calcX0} onChange={(e) => setCalcX0(e.target.value)} className="w-full bg-transparent outline-none font-bold tabular-nums" /></label>
                  )}
                  <div className="font-bold text-[13px] border-t border-[#142013]/20 pt-1">
                    = {calcOut ?? 'Bấm = để tính'}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Control Row: SHIFT / ALPHA — Metallic Diamond D-Pad — MENU/SETUP / ON */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 mb-1 px-0.5">
          <div className="flex items-center justify-around">
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[8.5px] font-bold tracking-wider text-[#FACC15]">SHIFT</span>
              <button
                type="button"
                onClick={() => { setShift((s) => !s); setAlpha(false); setStoPending(false); }}
                aria-label="SHIFT"
                aria-pressed={shift}
                className={`w-8 h-[21px] rounded-full border transition-transform active:scale-95 cursor-pointer shadow-[0_2px_3px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.8)] ${
                  shift
                    ? 'bg-gradient-to-b from-[#FDE047] to-[#CA8A04] border-[#FACC15] ring-2 ring-[#FACC15]/40'
                    : 'bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] border-[#6B7280]'
                }`}
              />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[8.5px] font-bold tracking-wider text-[#FB7185]">ALPHA</span>
              <button
                type="button"
                onClick={() => { setAlpha((a) => !a); setShift(false); setStoPending(false); }}
                aria-label="ALPHA"
                aria-pressed={alpha}
                className={`w-8 h-[21px] rounded-full border transition-transform active:scale-95 cursor-pointer shadow-[0_2px_3px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.8)] ${
                  alpha
                    ? 'bg-gradient-to-b from-[#FDA4AF] to-[#E11D48] border-[#FB7185] ring-2 ring-[#FB7185]/40'
                    : 'bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] border-[#6B7280]'
                }`}
              />
            </div>
          </div>

          <div className="relative w-[86px] h-[50px] flex items-center justify-center">
            <div className="w-[82px] h-[48px] rounded-[24px] bg-gradient-to-b from-[#4B5563] via-[#1F2937] to-[#111827] border border-[#9CA3AF]/50 shadow-[0_3px_6px_rgba(0,0,0,0.65),inset_0_1px_2px_rgba(255,255,255,0.3)] relative">
              <button type="button" onClick={() => handleDpad('up')} aria-label="Lên" className="absolute top-[1px] left-1/2 -translate-x-1/2 w-9 h-4 flex items-center justify-center text-[9.5px] text-[#E5E7EB] hover:text-amber-300 cursor-pointer">▲</button>
              <button type="button" onClick={() => handleDpad('down')} aria-label="Xuống" className="absolute bottom-[1px] left-1/2 -translate-x-1/2 w-9 h-4 flex items-center justify-center text-[9.5px] text-[#E5E7EB] hover:text-amber-300 cursor-pointer">▼</button>
              <button type="button" onClick={() => handleDpad('left')} aria-label="Trái" className="absolute left-[4px] top-1/2 -translate-y-1/2 w-5 h-7 flex items-center justify-center text-[9.5px] text-[#E5E7EB] hover:text-amber-300 cursor-pointer">◀</button>
              <button type="button" onClick={() => handleDpad('right')} aria-label="Phải" className="absolute right-[4px] top-1/2 -translate-y-1/2 w-5 h-7 flex items-center justify-center text-[9.5px] text-[#E5E7EB] hover:text-amber-300 cursor-pointer">▶</button>
              <div className="pointer-events-none absolute inset-0 m-auto w-5 h-4 rounded-full bg-gradient-to-b from-[#9CA3AF] to-[#374151] opacity-75" />
            </div>
          </div>

          <div className="flex items-center justify-around">
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[7.5px] font-bold tracking-tight text-[#CBD5E1] whitespace-nowrap">
                MENU <span className="text-[#FACC15]">SETUP</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  if (shift) {
                    setAngleUnit((u) => {
                      const next = u === 'DEG' ? 'RAD' : 'DEG';
                      flashNote(`Góc: ${next}`);
                      return next;
                    });
                    clearModifiers();
                    return;
                  }
                  setMode((m) => (m === 'MENU' ? 'COMP' : 'MENU'));
                }}
                aria-label="Menu 12 chế độ"
                className="w-8 h-[21px] rounded-full bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] border border-[#6B7280] shadow-[0_2px_3px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.8)] active:scale-95 transition-transform cursor-pointer"
              />
            </div>
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[8.5px] font-bold tracking-wider text-[#CBD5E1]">ON</span>
              <button
                type="button"
                onClick={() => { setMode('COMP'); handleClearAC(); flashNote('ONTHI-10 · Sẵn sàng'); }}
                aria-label="ON / Reset"
                className="w-8 h-[21px] rounded-full bg-gradient-to-b from-[#E5E7EB] to-[#9CA3AF] border border-[#6B7280] shadow-[0_2px_3px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.8)] active:scale-95 transition-transform cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Authentic 4 × 6 Dark Scientific Keypad with Dual SHIFT (yellow) + ALPHA (red) Legends */}
        <div className="space-y-1 mb-1.5">
          {/* Row 1: OPTN | CALC | [D-pad contour] | ∫dx | x */}
          <div className="grid grid-cols-6 gap-1.5 items-end">
            <SciKey
              label="OPTN"
              shiftLabel="EQN"
              shiftActive={shift}
              onClick={() => openMode(shift ? 'EQN' : 'OPTN')}
            />
            <SciKey
              label="CALC"
              shiftLabel="SOLVE"
              alphaLabel="="
              shiftActive={shift}
              alphaActive={alpha}
              onClick={handleCalcButton}
            />
            <div className="col-span-2" aria-hidden="true" />
            <SciKey
              label="∫dx"
              shiftLabel="d/dx"
              alphaLabel=":"
              shiftActive={shift}
              alphaActive={alpha}
              onClick={() => (alpha ? insertText(':', false) : openMode(shift ? 'DERIV' : 'INT'))}
            />
            <SciKey
              label="x"
              shiftLabel="π"
              alphaLabel="x"
              shiftActive={shift}
              alphaActive={alpha}
              italic
              onClick={() => (stoPending ? storeIntoVar('x') : insertText(shift ? 'π' : 'x', true))}
            />
          </div>

          {/* Row 2: a/b | √ | x² | x^□ | log | ln */}
          <div className="grid grid-cols-6 gap-1.5 items-end">
            <SciKey
              label="a/b"
              shiftLabel="÷"
              alphaLabel="mod"
              shiftActive={shift}
              alphaActive={alpha}
              onClick={() => (alpha ? insertText('mod(', true) : insertText('/', false))}
            />
            <SciKey
              label="√"
              shiftLabel="∛"
              shiftActive={shift}
              onClick={() => insertText(shift ? 'cbrt(' : 'sqrt(', true)}
            />
            <SciKey
              label="x²"
              shiftLabel="x³"
              shiftActive={shift}
              onClick={() => insertText(shift ? '^3' : '^2', false)}
            />
            <SciKey
              label="x^□"
              shiftLabel="%"
              shiftActive={shift}
              onClick={() => insertText(shift ? '%' : '^', false)}
            />
            <SciKey
              label="log"
              shiftLabel="10ˣ"
              alphaLabel="log₂"
              shiftActive={shift}
              alphaActive={alpha}
              onClick={() => (alpha ? insertText('log(2,', true) : insertText(shift ? '10^(' : 'log(', true))}
            />
            <SciKey
              label="ln"
              shiftLabel="eˣ"
              shiftActive={shift}
              onClick={() => insertText(shift ? 'exp(' : 'ln(', true)}
            />
          </div>

          {/* Row 3: (-)[A] | °'"[FACT/B] | x⁻¹[x!/C] | sin[sin⁻¹/D] | cos[cos⁻¹/E] | tan[tan⁻¹/F] */}
          <div className="grid grid-cols-6 gap-1.5 items-end">
            <SciKey
              label="(-)"
              shiftLabel="abs"
              alphaLabel="A"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={() => handleVarKey('A', () => insertText(shift ? 'abs(' : '-', true))}
            />
            <SciKey
              label={`° ' "`}
              shiftLabel="FACT"
              alphaLabel="B"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={handleDMSOrFact}
            />
            <SciKey
              label="x⁻¹"
              shiftLabel="x!"
              alphaLabel="C"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={() => handleVarKey('C', () => insertText(shift ? '!' : '^(-1)', false))}
            />
            <SciKey
              label="sin"
              shiftLabel="sin⁻¹"
              alphaLabel="D"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={() => handleVarKey('D', () => insertText(shift ? 'asin(' : 'sin(', true))}
            />
            <SciKey
              label="cos"
              shiftLabel="cos⁻¹"
              alphaLabel="E"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={() => handleVarKey('E', () => insertText(shift ? 'acos(' : 'cos(', true))}
            />
            <SciKey
              label="tan"
              shiftLabel="tan⁻¹"
              alphaLabel="F"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={() => handleVarKey('F', () => insertText(shift ? 'atan(' : 'tan(', true))}
            />
          </div>

          {/* Row 4: STO[RCL] | ENG[i] | ([%] | )[,/x] | S⇔D[ab/c/y] | M+[M-/M] */}
          <div className="grid grid-cols-6 gap-1.5 items-end">
            <SciKey
              label="STO"
              shiftLabel="RCL"
              shiftActive={shift}
              onClick={handleSTO}
            />
            <SciKey
              label="ENG"
              shiftLabel="←"
              alphaLabel="i"
              shiftActive={shift}
              alphaActive={alpha}
              onClick={handleENG}
            />
            <SciKey
              label="("
              alphaLabel="%"
              alphaActive={alpha}
              onClick={() => insertText(alpha ? '%' : '(', !alpha)}
            />
            <SciKey
              label=")"
              shiftLabel=","
              alphaLabel="x"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={() => handleVarKey('x', () => insertText(shift ? ',' : ')', false))}
            />
            <SciKey
              label="S⇔D"
              shiftLabel="a b/c"
              alphaLabel="y"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={handleToggleSD}
            />
            <SciKey
              label="M+"
              shiftLabel="M−"
              alphaLabel="M"
              shiftActive={shift}
              alphaActive={alpha}
              stoHighlight={stoPending}
              onClick={handleMemoryPlus}
            />
          </div>
        </div>

        {/* 5 × 4 Numeric & Basic Operator Keypad with real fx-580VN X secondary functions */}
        <div className="grid grid-cols-5 gap-1.5 pt-1 border-t border-white/10">
          <NumKey
            label="7"
            shiftLabel="CONST"
            shiftActive={shift}
            onClick={() => (shift ? openMode('CONST') : insertText('7', true))}
          />
          <NumKey
            label="8"
            shiftLabel="CONV"
            shiftActive={shift}
            onClick={() => (shift ? openMode('CONV') : insertText('8', true))}
          />
          <NumKey
            label="9"
            shiftLabel="RESET"
            shiftActive={shift}
            onClick={() => (shift ? openMode('RESET') : insertText('9', true))}
          />
          <NumKey
            label="DEL"
            alphaLabel="UNDO"
            alphaActive={alpha}
            variant="blue"
            onClick={handleDelete}
          />
          <NumKey
            label="AC"
            shiftLabel="CLR"
            shiftActive={shift}
            variant="blue"
            onClick={() => (shift ? openMode('RESET') : handleClearAC())}
          />

          <NumKey label="4" reserveLabel onClick={() => insertText('4', true)} />
          <NumKey label="5" reserveLabel onClick={() => insertText('5', true)} />
          <NumKey label="6" reserveLabel onClick={() => insertText('6', true)} />
          <NumKey
            label="×"
            shiftLabel="nPr"
            alphaLabel="GCD"
            shiftActive={shift}
            alphaActive={alpha}
            variant="op"
            onClick={() =>
              alpha ? insertText('GCD(', true) : shift ? insertText('nPr(', true) : insertText('×', false)
            }
          />
          <NumKey
            label="÷"
            shiftLabel="nCr"
            alphaLabel="LCM"
            shiftActive={shift}
            alphaActive={alpha}
            variant="op"
            onClick={() =>
              alpha ? insertText('LCM(', true) : shift ? insertText('nCr(', true) : insertText('÷', false)
            }
          />

          <NumKey label="1" reserveLabel onClick={() => insertText('1', true)} />
          <NumKey label="2" reserveLabel onClick={() => insertText('2', true)} />
          <NumKey label="3" reserveLabel onClick={() => insertText('3', true)} />
          <NumKey
            label="+"
            shiftLabel="Pol"
            alphaLabel="Int"
            shiftActive={shift}
            alphaActive={alpha}
            variant="op"
            onClick={() =>
              alpha ? insertText('Int(', true) : shift ? insertText('Pol(', true) : insertText('+', false)
            }
          />
          <NumKey
            label="-"
            shiftLabel="Rec"
            alphaLabel="Intg"
            shiftActive={shift}
            alphaActive={alpha}
            variant="op"
            onClick={() =>
              alpha ? insertText('Intg(', true) : shift ? insertText('Rec(', true) : insertText('-', false)
            }
          />

          <NumKey
            label="0"
            shiftLabel="Rnd"
            alphaLabel="Abs"
            shiftActive={shift}
            alphaActive={alpha}
            onClick={() =>
              alpha ? insertText('abs(', true) : shift ? insertText('Rnd(', true) : insertText('0', true)
            }
          />
          <NumKey
            label="."
            shiftLabel="Ran#"
            alphaLabel="RanInt"
            shiftActive={shift}
            alphaActive={alpha}
            onClick={() =>
              alpha ? insertText('RanInt#(', true) : shift ? insertText('Ran#', true) : insertText('.', true)
            }
          />
          <NumKey
            label="×10ˣ"
            shiftLabel="π"
            alphaLabel="e"
            shiftActive={shift}
            alphaActive={alpha}
            small
            onClick={() =>
              alpha ? insertText('e', true) : shift ? insertText('π', true) : insertText('×10^', false)
            }
          />
          <NumKey
            label="ANS"
            shiftLabel="%"
            alphaLabel="PreAns"
            shiftActive={shift}
            alphaActive={alpha}
            small
            onClick={() =>
              alpha ? insertText('PreAns', true) : shift ? insertText('%', false) : insertText('Ans', true)
            }
          />
          <NumKey label="=" variant="eq" reserveLabel onClick={handleEvaluate} />
        </div>
      </div>
    </div>
  );
}

function ModeIcon({ kind }: { kind: MenuEntry['icon'] }) {
  const c = 'w-[18px] h-[18px]';
  switch (kind) {
    case 'calc':
      return <span className="font-mono text-[10.5px] font-bold leading-none">×÷<br />+−</span>;
    case 'complex':
      return <span className="font-serif italic text-[13px] font-bold">i∠</span>;
    case 'base':
      return <span className="font-mono text-[8.5px] font-bold leading-none">2 8<br />10 16</span>;
    case 'matrix':
      return <span className="font-mono text-[11.5px] font-bold">[⊞]</span>;
    case 'vector':
      return <span className="font-mono text-[11.5px] font-bold">↗v</span>;
    case 'stats':
      return (
        <svg viewBox="0 0 18 14" className={c} fill="currentColor">
          <rect x="2" y="7" width="3" height="6" />
          <rect x="7" y="3" width="3" height="10" />
          <rect x="12" y="5" width="3" height="8" />
        </svg>
      );
    case 'dist':
      return (
        <svg viewBox="0 0 20 14" className={c} fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M1 12 C5 12, 6 2, 10 2 C14 2, 15 12, 19 12" />
        </svg>
      );
    case 'table':
      return (
        <svg viewBox="0 0 18 14" className={c} fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="2" y="1" width="14" height="12" />
          <line x1="9" y1="1" x2="9" y2="13" />
          <line x1="2" y1="5" x2="16" y2="5" />
          <line x1="2" y1="9" x2="16" y2="9" />
        </svg>
      );
    case 'eqn':
      return <span className="font-mono text-[10px] font-bold">xy=</span>;
    case 'ineq':
      return <span className="font-mono text-[10.5px] font-bold">x²&gt;</span>;
    case 'verify':
      return <span className="font-mono text-[10.5px] font-bold">✓?</span>;
    case 'ratio':
      return <span className="font-mono text-[10.5px] font-bold">a:b</span>;
  }
}

function SciKey({
  label,
  shiftLabel,
  alphaLabel,
  shiftActive = false,
  alphaActive = false,
  stoHighlight = false,
  onClick,
  italic = false,
}: {
  label: string;
  shiftLabel?: string;
  alphaLabel?: string;
  shiftActive?: boolean;
  alphaActive?: boolean;
  stoHighlight?: boolean;
  onClick: () => void;
  italic?: boolean;
}) {
  return (
    <div className="flex flex-col items-stretch">
      <div className="h-[11px] flex items-center justify-between px-[1px] leading-none overflow-hidden">
        <span
          className={`text-[7.5px] font-semibold tracking-tight truncate ${
            shiftActive && shiftLabel ? 'text-[#FEF08A] drop-shadow-[0_0_4px_rgba(250,204,21,0.9)]' : 'text-[#FACC15]'
          }`}
        >
          {shiftLabel ?? ''}
        </span>
        {alphaLabel && (
          <span
            className={`text-[8px] font-bold tracking-tight ml-0.5 shrink-0 ${
              (alphaActive || stoHighlight) ? 'text-[#FDA4AF] drop-shadow-[0_0_4px_rgba(251,113,133,0.95)]' : 'text-[#FB7185]'
            }`}
          >
            {alphaLabel}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={onClick}
        className={`w-full h-[27px] rounded-[6px] bg-gradient-to-b from-[#343841] to-[#23262D] hover:from-[#434854] hover:to-[#2D313A] border text-[11.5px] font-medium text-[#F3F4F6] shadow-[0_2px_0_#0D0F12] active:translate-y-[1px] active:shadow-none transition-transform cursor-pointer whitespace-nowrap ${
          stoHighlight ? 'border-[#FB7185]/80' : 'border-white/10'
        } ${italic ? 'italic font-serif text-[13.5px]' : ''}`}
      >
        {label}
      </button>
    </div>
  );
}

function NumKey({
  label,
  shiftLabel,
  alphaLabel,
  shiftActive = false,
  alphaActive = false,
  reserveLabel = false,
  onClick,
  variant = 'num',
  small = false,
}: {
  label: string;
  shiftLabel?: string;
  alphaLabel?: string;
  shiftActive?: boolean;
  alphaActive?: boolean;
  reserveLabel?: boolean;
  onClick: () => void;
  variant?: 'num' | 'op' | 'blue' | 'eq';
  small?: boolean;
}) {
  const styles =
    variant === 'blue'
      ? 'bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] hover:from-[#3B82F6] hover:to-[#2563EB] text-white border-[#60A5FA]/40 shadow-[0_2.5px_0_#1E3A8A]'
      : variant === 'eq'
        ? 'bg-gradient-to-b from-[#F8FAFC] to-[#DBEAFE] hover:from-white hover:to-[#BFDBFE] text-[#1D4ED8] border-white shadow-[0_2.5px_0_#64748B]'
        : variant === 'op'
          ? 'bg-gradient-to-b from-[#F8FAFC] to-[#E2E8F0] hover:from-white hover:to-[#E2E8F0] text-[#0F172A] border-white/90 shadow-[0_2.5px_0_#64748B]'
          : 'bg-gradient-to-b from-[#FFFFFF] to-[#E5E7EB] hover:from-white hover:to-[#F3F4F6] text-[#111827] border-white shadow-[0_2.5px_0_#64748B]';

  const hasLegendRow = Boolean(shiftLabel || alphaLabel || reserveLabel);

  return (
    <div className="relative flex flex-col items-stretch">
      {hasLegendRow && (
        <div className="pointer-events-none h-[11px] flex items-center justify-between px-[1px] leading-none overflow-hidden">
          <span
            className={`text-[7.5px] font-semibold tracking-tight truncate ${
              shiftActive && shiftLabel ? 'text-[#FEF08A] drop-shadow-[0_0_4px_rgba(250,204,21,0.9)]' : 'text-[#FACC15]'
            }`}
          >
            {shiftLabel ?? ''}
          </span>
          {alphaLabel && (
            <span
              className={`text-[7.5px] font-bold tracking-tight ml-0.5 shrink-0 ${
                alphaActive ? 'text-[#FDA4AF] drop-shadow-[0_0_4px_rgba(251,113,133,0.95)]' : 'text-[#FB7185]'
              }`}
            >
              {alphaLabel}
            </span>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={onClick}
        className={`w-full h-[34px] rounded-[7px] border font-semibold transition-transform active:translate-y-[1.5px] active:shadow-none cursor-pointer tabular-nums flex items-center justify-center whitespace-nowrap ${
          small ? 'text-[11px] tracking-tight' : variant === 'blue' ? 'text-[13px] tracking-wide' : 'text-[16px]'
        } ${styles}`}
      >
        {label}
      </button>
    </div>
  );
}
