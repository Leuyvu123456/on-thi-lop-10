import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Calculator, Minus, X } from 'lucide-react';
import {
  AngleUnit,
  BaseMode,
  ComplexVal,
  InequalityOp,
  SCIENTIFIC_CONSTANTS,
  UNIT_CONVERSIONS,
  VAR_NAMES,
  VarName,
  buildFunctionTable,
  cleanNumber,
  computeDerivative,
  computeIntegral,
  evaluateComplexExpression,
  evaluateExpression,
  executeMultiStatement,
  factorizeInteger,
  formatBase,
  formatCalcNumber,
  formatComplex,
  formatComplexPolar,
  formatDMS,
  formatENG,
  parseBaseInput,
  solveCubic,
  solveEquationNumerical,
  solveLinearSystemN,
  solveQuadratic,
  solveQuadraticInequality,
  solveQuartic,
  toFractionString,
  toMixedFractionString,
  toRepeatingDecimalString,
} from '../utils/calcEngine';
import {
  ClassWizMenuIcon,
  KeyFraction,
  KeyIntegral,
  KeyLogBase,
  KeyPowerBox,
  KeySqrt,
  LegendAngle,
  LegendApprox,
  LegendCubeRootBox,
  LegendMixedFraction,
  LegendNthRootBox,
  LegendPower10Box,
  LegendPowerEBox,
  LegendRecurringBox,
  type MenuIconKind,
} from './calc/CalcIcons';
import { NaturalMathExpr, NaturalMathResult } from './calc/NaturalMathDisplay';
import {
  type ContainerKind,
  type CursorState,
  type ExprNode,
  ROOT_CURSOR,
  astToDisplayText,
  astToExpression,
  cloneAst,
  deleteAtCursor,
  hasSpecialEvalNode,
  insertBasePowerBoxAtCursor,
  insertContainerAtCursor,
  insertFractionAtCursor,
  insertPowerAtCursor,
  insertPrefilledPowerAtCursor,
  insertTokenAtCursor,
  isAstEmpty,
  moveCursor,
  resolveSpecialNodesInExpr,
  stringToNodes,
  toExactRadicalString,
} from '../utils/mathAst';

type ScreenMode =
  | 'OFF'
  | 'CALC'
  | 'COMPLEX'
  | 'BASE'
  | 'MATRIX'
  | 'VECTOR'
  | 'STATS'
  | 'DIST'
  | 'SPREADSHEET'
  | 'TABLE'
  | 'EQN'
  | 'INEQ'
  | 'RATIO'
  | 'MENU'
  | 'SETUP'
  | 'OPTN'
  | 'RCL'
  | 'CONST'
  | 'CONV'
  | 'RESET'
  | 'INT'
  | 'DERIV';

type DisplayFormat = 'DEC' | 'FRAC' | 'REPEAT' | 'MIXED' | 'DMS' | 'ENG' | 'FACT';
type EqnStep = 'TYPE' | 'DIM' | 'GRID' | 'RESULT';
type EqnType = 'SYS' | 'POLY';
type IneqStep = 'SIGN' | 'GRID' | 'RESULT';
type TableStep = 'FX' | 'GX' | 'RANGE' | 'VIEW';

interface MenuEntry {
  key: string;
  label: string;
  mode: ScreenMode;
  icon: MenuIconKind;
}

const MENU_ITEMS: MenuEntry[] = [
  { key: '1', label: 'Tính toán', mode: 'CALC', icon: 'calc' },
  { key: '2', label: 'Số phức', mode: 'COMPLEX', icon: 'complex' },
  { key: '3', label: 'Hệ đếm cơ số N', mode: 'BASE', icon: 'base' },
  { key: '4', label: 'Ma trận', mode: 'MATRIX', icon: 'matrix' },
  { key: '5', label: 'Vectơ', mode: 'VECTOR', icon: 'vector' },
  { key: '6', label: 'Thống kê', mode: 'STATS', icon: 'stats' },
  { key: '7', label: 'Phân phối', mode: 'DIST', icon: 'dist' },
  { key: '8', label: 'Bảng tính', mode: 'SPREADSHEET', icon: 'spreadsheet' },
  { key: '9', label: 'Bảng giá trị', mode: 'TABLE', icon: 'table' },
  { key: 'A', label: 'Phương trình/Hàm số', mode: 'EQN', icon: 'eqn' },
  { key: 'B', label: 'Bất phương trình', mode: 'INEQ', icon: 'ineq' },
  { key: 'C', label: 'Tỉ lệ thức', mode: 'RATIO', icon: 'ratio' },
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
const CHASSIS_W = 330;
const CHASSIS_H = 705;

function getScaleForViewport(): number {
  if (typeof window === 'undefined') return 1;
  const maxH = window.innerHeight - 20;
  const maxW = window.innerWidth - 16;
  return Math.min(1, maxH / CHASSIS_H, maxW / CHASSIS_W);
}

function getInitialPos(): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 24, y: 12 };
  const scale = getScaleForViewport();
  const w = CHASSIS_W * scale;
  const h = CHASSIS_H * scale;
  return {
    x: Math.max(8, window.innerWidth - w - 20),
    y: Math.max(10, Math.round((window.innerHeight - h) / 2)),
  };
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
    const loadedVars: CalcVars = { ...DEFAULT_VARS };
    if (parsed.vars && typeof parsed.vars === 'object') {
      for (const k of VAR_NAMES) {
        const val = (parsed.vars as Record<string, unknown>)[k];
        if (typeof val === 'number' && Number.isFinite(val)) loadedVars[k] = val;
      }
    }
    const memVal = typeof parsed.memory === 'number' && Number.isFinite(parsed.memory) ? parsed.memory : 0;
    loadedVars.M = typeof parsed.vars?.M === 'number' && Number.isFinite(parsed.vars.M) ? parsed.vars.M : memVal;
    const scale = getScaleForViewport();
    const maxX = typeof window !== 'undefined' ? Math.max(8, window.innerWidth - CHASSIS_W * scale - 8) : 1000;
    const maxY = typeof window !== 'undefined' ? Math.max(8, window.innerHeight - CHASSIS_H * scale - 8) : 800;
    const angle: AngleUnit =
      parsed.angleUnit === 'RAD' ? 'RAD' : parsed.angleUnit === 'GRAD' ? 'GRAD' : 'DEG';
    return {
      x: typeof parsed.x === 'number' ? Math.min(maxX, Math.max(8, parsed.x)) : def.x,
      y: typeof parsed.y === 'number' ? Math.min(maxY, Math.max(8, parsed.y)) : def.y,
      angleUnit: angle,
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

interface ResultPage {
  label: string;
  value: string;
  numeric?: number;
}

interface ScientificCalculatorProps {
  open: boolean;
  onClose: () => void;
}

export function ScientificCalculator({ open, onClose }: ScientificCalculatorProps) {
  const initial = useMemo(() => loadCalcState(), []);

  const [minimized, setMinimized] = useState(false);
  const [pos, setPos] = useState({ x: initial.x, y: initial.y });
  const [scale, setScale] = useState(() => getScaleForViewport());

  // Core ClassWiz state
  const [mode, setMode] = useState<ScreenMode>('CALC');
  const [prevAppMode, setPrevAppMode] = useState<ScreenMode>('CALC');
  const [menuIndex, setMenuIndex] = useState(0);
  const [angleUnit, setAngleUnit] = useState<AngleUnit>(initial.angleUnit);
  const [shift, setShift] = useState(false);
  const [alpha, setAlpha] = useState(false);
  const [stoPending, setStoPending] = useState(false);
  const [rclActive, setRclActive] = useState(false);
  const [insMode, setInsMode] = useState(false);

  // Mode 1 (CALC) & Mode 2 (COMPLEX) recursive Math AST state (starts completely blank!)
  const [ast, setAst] = useState<ExprNode[]>([]);
  const [cursor, setCursor] = useState<CursorState>(ROOT_CURSOR);
  const [undoSnapshot, setUndoSnapshot] = useState<{ ast: ExprNode[]; cursor: CursorState }>({
    ast: [],
    cursor: ROOT_CURSOR,
  });
  const [resultText, setResultText] = useState<string | null>(null);
  const [lastValue, setLastValue] = useState<number>(initial.ans);
  const [lastExactText, setLastExactText] = useState<string | null>(null);
  const [lastComplex, setLastComplex] = useState<ComplexVal>({ re: 0, im: 0 });
  const [cplxPolar, setCplxPolar] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [displayFmt, setDisplayFmt] = useState<DisplayFormat>('DEC');
  const [ans, setAns] = useState<number>(initial.ans);
  const [preAns, setPreAns] = useState<number>(initial.preAns);
  const [vars, setVars] = useState<CalcVars>(initial.vars);
  const [history, setHistory] = useState<HistoryItem[]>(initial.history);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [justEvaluated, setJustEvaluated] = useState(false);
  const [toastLine, setToastLine] = useState<string | null>(null);
  const [lcdArrows, setLcdArrows] = useState({ up: false, down: false, left: false, right: false });
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const lcdViewportRef = useRef<HTMLDivElement | null>(null);
  const exprInnerRef = useRef<HTMLDivElement | null>(null);
  const cursorRef = useRef<HTMLSpanElement | null>(null);
  const manualPanRef = useRef(false);

  // Mode 3: Base-N
  const [baseMode, setBaseMode] = useState<BaseMode>('DEC');
  const [baseExpr, setBaseExpr] = useState('');
  const [baseResult, setBaseResult] = useState<string | null>(null);

  // Mode 4: Matrix 2×2
  const [matCells, setMatCells] = useState<string[]>(['0', '0', '0', '0']);
  const [matCursor, setMatCursor] = useState(0);
  const [matEditBuf, setMatEditBuf] = useState('');
  const [matEditing, setMatEditing] = useState(false);
  const [matPages, setMatPages] = useState<ResultPage[] | null>(null);
  const [matPageIdx, setMatPageIdx] = useState(0);

  // Mode 5: Vector 3D (u, v)
  const [vecCells, setVecCells] = useState<string[]>(['0', '0', '0', '0', '0', '0']);
  const [vecCursor, setVecCursor] = useState(0);
  const [vecEditBuf, setVecEditBuf] = useState('');
  const [vecEditing, setVecEditing] = useState(false);
  const [vecPages, setVecPages] = useState<ResultPage[] | null>(null);
  const [vecPageIdx, setVecPageIdx] = useState(0);

  // Mode 6: Statistics (x list)
  const [statRows, setStatRows] = useState<string[]>(['0', '0', '0', '0', '0']);
  const [statCursor, setStatCursor] = useState(0);
  const [statEditBuf, setStatEditBuf] = useState('');
  const [statEditing, setStatEditing] = useState(false);
  const [statPages, setStatPages] = useState<ResultPage[] | null>(null);
  const [statPageIdx, setStatPageIdx] = useState(0);

  // Mode 7: Distribution Normal CD / PD
  const [distBuf, setDistBuf] = useState('');
  const [distPages, setDistPages] = useState<ResultPage[] | null>(null);
  const [distPageIdx, setDistPageIdx] = useState(0);

  // Mode 8: Spreadsheet (3 cols × 4 rows)
  const [sheetCells, setSheetCells] = useState<string[]>(Array(12).fill(''));
  const [sheetCursor, setSheetCursor] = useState(0);
  const [sheetEditBuf, setSheetEditBuf] = useState('');
  const [sheetEditing, setSheetEditing] = useState(false);

  // Mode 9: Table f(x), g(x)
  const [tblStep, setTblStep] = useState<TableStep>('FX');
  const [tblFx, setTblFx] = useState('');
  const [tblGx, setTblGx] = useState('');
  const [tblRange, setTblRange] = useState<string[]>(['1', '5', '1']);
  const [tblRangeIdx, setTblRangeIdx] = useState(0);
  const [tblEditBuf, setTblEditBuf] = useState('');
  const [tblScroll, setTblScroll] = useState(0);

  // Mode A: Equation / Func
  const [eqnStep, setEqnStep] = useState<EqnStep>('TYPE');
  const [eqnType, setEqnType] = useState<EqnType>('POLY');
  const [eqnDim, setEqnDim] = useState<number>(2);
  const [eqnCells, setEqnCells] = useState<string[]>(['0', '0', '0']);
  const [eqnCursor, setEqnCursor] = useState(0);
  const [eqnEditBuf, setEqnEditBuf] = useState('');
  const [eqnEditing, setEqnEditing] = useState(false);
  const [eqnPages, setEqnPages] = useState<ResultPage[]>([]);
  const [eqnPageIdx, setEqnPageIdx] = useState(0);

  // Mode B: Inequality (degree 2)
  const [ineqStep, setIneqStep] = useState<IneqStep>('SIGN');
  const [ineqOp, setIneqOp] = useState<InequalityOp>('>');
  const [ineqCells, setIneqCells] = useState<string[]>(['0', '0', '0']);
  const [ineqCursor, setIneqCursor] = useState(0);
  const [ineqEditBuf, setIneqEditBuf] = useState('');
  const [ineqEditing, setIneqEditing] = useState(false);
  const [ineqResult, setIneqResult] = useState('');

  // Mode C: Ratio (a : b = X : d)
  const [ratioCells, setRatioCells] = useState<string[]>(['0', '0', '0']);
  const [ratioCursor, setRatioCursor] = useState(0);
  const [ratioEditBuf, setRatioEditBuf] = useState('');
  const [ratioEditing, setRatioEditing] = useState(false);
  const [ratioResult, setRatioResult] = useState<string | null>(null);

  // Integral / Derivative keypad-driven prompts
  const [intStep, setIntStep] = useState<'FX' | 'A' | 'B' | 'RES'>('FX');
  const [intFx, setIntFx] = useState('');
  const [intA, setIntA] = useState('');
  const [intB, setIntB] = useState('');
  const [intOut, setIntOut] = useState('');
  const [derivStep, setDerivStep] = useState<'FX' | 'X0' | 'RES'>('FX');
  const [derivFx, setDerivFx] = useState('');
  const [derivX0, setDerivX0] = useState('');
  const [derivOut, setDerivOut] = useState('');

  // Scroll cursor for list screens (OPTN, CONST, CONV, RCL, SETUP)
  const [listScroll, setListScroll] = useState(0);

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
      // Ignore quota errors
    }
  }, [pos, angleUnit, ans, preAns, vars, history]);

  useEffect(() => {
    const onResize = () => {
      const nextScale = getScaleForViewport();
      setScale(nextScale);
      setPos((prev) => ({
        x: Math.max(8, Math.min(prev.x, Math.max(8, window.innerWidth - CHASSIS_W * nextScale - 8))),
        y: Math.max(8, Math.min(prev.y, Math.max(8, window.innerHeight - CHASSIS_H * nextScale - 8))),
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const flashNote = useCallback((msg: string) => {
    setToastLine(msg);
    window.setTimeout(() => setToastLine((cur) => (cur === msg ? null : cur)), 1400);
  }, []);

  const clearModifiers = useCallback(() => {
    setShift(false);
    setAlpha(false);
    setStoPending(false);
  }, []);

  const enterAppMode = useCallback(
    (target: ScreenMode) => {
      clearModifiers();
      setErrorText(null);
      setToastLine(null);
      setRclActive(false);
      setListScroll(0);

      if (target === 'CALC' || target === 'COMPLEX') {
        setPrevAppMode(target);
        setMode(target);
        setAst([]);
        setCursor(ROOT_CURSOR);
        setResultText(null);
        setLastExactText(null);
        setJustEvaluated(false);
        setDisplayFmt('DEC');
        setCplxPolar(false);
        return;
      }
      if (target === 'BASE') {
        setPrevAppMode('BASE');
        setMode('BASE');
        setBaseExpr('');
        setBaseResult(null);
        return;
      }
      if (target === 'MATRIX') {
        setPrevAppMode('MATRIX');
        setMode('MATRIX');
        setMatPages(null);
        setMatEditing(false);
        setMatEditBuf('');
        setMatCursor(0);
        return;
      }
      if (target === 'VECTOR') {
        setPrevAppMode('VECTOR');
        setMode('VECTOR');
        setVecPages(null);
        setVecEditing(false);
        setVecEditBuf('');
        setVecCursor(0);
        return;
      }
      if (target === 'STATS') {
        setPrevAppMode('STATS');
        setMode('STATS');
        setStatPages(null);
        setStatEditing(false);
        setStatEditBuf('');
        setStatCursor(0);
        return;
      }
      if (target === 'DIST') {
        setPrevAppMode('DIST');
        setMode('DIST');
        setDistPages(null);
        setDistBuf('');
        return;
      }
      if (target === 'SPREADSHEET') {
        setPrevAppMode('SPREADSHEET');
        setMode('SPREADSHEET');
        setSheetEditing(false);
        setSheetEditBuf('');
        return;
      }
      if (target === 'TABLE') {
        setPrevAppMode('TABLE');
        setMode('TABLE');
        setTblStep('FX');
        setTblEditBuf(tblFx);
        setTblScroll(0);
        return;
      }
      if (target === 'EQN') {
        setPrevAppMode('EQN');
        setMode('EQN');
        setEqnStep('TYPE');
        setEqnPages([]);
        setEqnPageIdx(0);
        setEqnEditing(false);
        setEqnEditBuf('');
        return;
      }
      if (target === 'INEQ') {
        setPrevAppMode('INEQ');
        setMode('INEQ');
        setIneqStep('SIGN');
        setIneqResult('');
        setIneqEditing(false);
        setIneqEditBuf('');
        return;
      }
      if (target === 'RATIO') {
        setPrevAppMode('RATIO');
        setMode('RATIO');
        setRatioResult(null);
        setRatioEditing(false);
        setRatioEditBuf('');
        setRatioCursor(0);
        return;
      }
      if (target === 'INT') {
        setMode('INT');
        setIntStep('FX');
        setIntFx('');
        setIntA('');
        setIntB('');
        setIntOut('');
        return;
      }
      if (target === 'DERIV') {
        setMode('DERIV');
        setDerivStep('FX');
        setDerivFx('');
        setDerivX0('');
        setDerivOut('');
        return;
      }
      setMode(target);
    },
    [clearModifiers, tblFx]
  );

  const openEqnGrid = useCallback((type: EqnType, dim: number) => {
    setEqnType(type);
    setEqnDim(dim);
    const total = type === 'SYS' ? dim * (dim + 1) : dim + 1;
    setEqnCells(Array(total).fill('0'));
    setEqnCursor(0);
    setEqnEditing(false);
    setEqnEditBuf('');
    setEqnPages([]);
    setEqnPageIdx(0);
    setEqnStep('GRID');
  }, []);

  const solveEqnFromCells = useCallback(
    (type: EqnType, dim: number, cells: string[]) => {
      const nums = cells.map((s) => {
        const parsed = evaluateExpression(s || '0', { angleUnit, ans, preAns, memory, vars });
        return parsed.ok && parsed.value !== undefined ? parsed.value : 0;
      });
      const pages: ResultPage[] = [];

      if (type === 'SYS') {
        const rows: number[][] = [];
        const cols = dim + 1;
        for (let r = 0; r < dim; r += 1) {
          rows.push(nums.slice(r * cols, r * cols + cols));
        }
        const sol = solveLinearSystemN(rows);
        const names = ['x', 'y', 'z', 't'];
        if (sol.kind === 'unique' && sol.values) {
          sol.values.forEach((v, i) => {
            pages.push({ label: `${names[i]}=`, value: formatCalcNumber(v), numeric: v });
          });
        } else {
          pages.push({
            label: '',
            value: sol.kind === 'infinite' ? 'Vô số nghiệm' : 'Vô nghiệm',
          });
        }
      } else {
        // POLY degree 2, 3, or 4
        if (dim === 2) {
          const [a, b, c] = nums;
          const sol = solveQuadratic(a, b, c);
          if (sol.kind === 'two-real' && sol.roots && sol.roots[1] !== undefined) {
            pages.push({ label: 'x₁=', value: formatCalcNumber(sol.roots[0]), numeric: sol.roots[0] });
            pages.push({ label: 'x₂=', value: formatCalcNumber(sol.roots[1]), numeric: sol.roots[1] });
          } else if (sol.kind === 'double-real' && sol.roots) {
            pages.push({ label: 'x=', value: formatCalcNumber(sol.roots[0]), numeric: sol.roots[0] });
          } else if (sol.kind === 'complex' && sol.realPart !== undefined && sol.imagPart !== undefined) {
            const r1 = formatComplex({ re: sol.realPart, im: sol.imagPart });
            const r2 = formatComplex({ re: sol.realPart, im: -sol.imagPart });
            pages.push({ label: 'x₁=', value: r1 });
            pages.push({ label: 'x₂=', value: r2 });
          } else if (sol.kind === 'linear' && sol.roots) {
            pages.push({ label: 'x=', value: formatCalcNumber(sol.roots[0]), numeric: sol.roots[0] });
          } else {
            pages.push({ label: '', value: sol.kind === 'infinite' ? 'Vô số nghiệm' : 'Vô nghiệm' });
          }
          if (sol.vertex && Math.abs(a) > 1e-12) {
            const tag = a > 0 ? 'Cực tiểu' : 'Cực đại';
            pages.push({ label: `${tag} x=`, value: formatCalcNumber(sol.vertex.x), numeric: sol.vertex.x });
            pages.push({ label: `${tag} y=`, value: formatCalcNumber(sol.vertex.y), numeric: sol.vertex.y });
          }
        } else if (dim === 3) {
          const [a, b, c, d] = nums;
          const sol = solveCubic(a, b, c, d);
          if (sol.roots.length === 0) {
            pages.push({ label: '', value: 'Vô nghiệm thực' });
          } else {
            sol.roots.forEach((r, i) => {
              pages.push({ label: `x${i + 1}=`, value: formatCalcNumber(r), numeric: r });
            });
          }
        } else {
          const [a, b, c, d, e] = nums;
          const roots = solveQuartic(a, b, c, d, e);
          if (roots.length === 0) {
            pages.push({ label: '', value: 'Vô nghiệm thực' });
          } else {
            roots.forEach((r, i) => {
              pages.push({ label: `x${i + 1}=`, value: formatCalcNumber(r), numeric: r });
            });
          }
        }
      }

      setEqnPages(pages);
      setEqnPageIdx(0);
      setEqnStep('RESULT');
    },
    [angleUnit, ans, memory, preAns, vars]
  );

  const storeIntoVar = useCallback(
    (varName: VarName) => {
      let targetVal = lastValue;
      const rawExpr = astToExpression(ast).trim();
      if (mode === 'CALC' && rawExpr && !justEvaluated && !rawExpr.includes('=')) {
        const res = executeMultiStatement(rawExpr, { angleUnit, ans, preAns, memory, vars });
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
      setRclActive(false);
      flashNote(`${formatCalcNumber(targetVal)}→${varName}`);
    },
    [angleUnit, ans, ast, flashNote, justEvaluated, lastValue, memory, mode, preAns, vars]
  );

  // Format exact fraction (den <= 1000) or simplified radical (e.g. 2√2) for Casio Natural Display default
  const formatDefaultExact = useCallback((val: number): { text: string; fmt: DisplayFormat; exact: string | null } => {
    if (Number.isInteger(val) || Math.abs(val - Math.round(val)) < 1e-10) {
      return { text: formatCalcNumber(val), fmt: 'DEC', exact: null };
    }
    const frac = toFractionString(val, 1000);
    if (frac) {
      return { text: frac, fmt: 'FRAC', exact: frac };
    }
    const rad = toExactRadicalString(val);
    if (rad) {
      return { text: rad, fmt: 'FRAC', exact: rad };
    }
    return { text: formatCalcNumber(val), fmt: 'DEC', exact: null };
  }, []);

  // Prepare AST base for inserting a new token or container (handles auto-Ans right after '=')
  const getWorkingAst = useCallback(
    (replaceAfterEval: boolean): { baseAst: ExprNode[]; baseCursor: CursorState } => {
      if (justEvaluated) {
        setJustEvaluated(false);
        setResultText(null);
        setLastExactText(null);
        if (replaceAfterEval) {
          return { baseAst: [], baseCursor: ROOT_CURSOR };
        }
        const ansNode: ExprNode = { id: `ans_${Date.now()}`, type: 'char', value: 'Ans' };
        return { baseAst: [ansNode], baseCursor: { parentId: 'ROOT', slot: 'main', index: 1 } };
      }
      return { baseAst: ast, baseCursor: cursor };
    },
    [ast, cursor, justEvaluated]
  );

  // Synchronous vertical & horizontal auto-pan via useLayoutEffect (allows positive panY for stacked powers)
  useLayoutEffect(() => {
    const vp = lcdViewportRef.current;
    const inner = exprInnerRef.current;
    if (!vp || !inner || (mode !== 'CALC' && mode !== 'COMPLEX')) {
      setLcdArrows({ up: false, down: false, left: false, right: false });
      return;
    }

    if (ast.length === 0) {
      if (pan.x !== 0 || pan.y !== 0) setPan({ x: 0, y: 0 });
      setLcdArrows({ up: false, down: false, left: false, right: false });
      return;
    }

    const safeScale = scale || 1;
    const vpRect = vp.getBoundingClientRect();
    const innerRect = inner.getBoundingClientRect();
    const vpW = vpRect.width / safeScale;
    const vpH = vpRect.height / safeScale;

    // Measure true visual bounds including elevated nested superscripts & active cursor
    let contentTop = innerRect.top;
    let contentBottom = innerRect.bottom;
    let contentLeft = innerRect.left;
    let contentRight = innerRect.right;

    const elevatedNodes = inner.querySelectorAll('sup, [data-power-exp="true"], .lcd-cursor');
    elevatedNodes.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) return;
      if (r.top < contentTop) contentTop = r.top;
      if (r.bottom > contentBottom) contentBottom = r.bottom;
      if (r.left < contentLeft) contentLeft = r.left;
      if (r.right > contentRight) contentRight = r.right;
    });

    // Convert current transformed positions back to unshifted coordinates (pan = 0)
    const unshiftedTop = (contentTop - vpRect.top) / safeScale - pan.y;
    const unshiftedBottom = (contentBottom - vpRect.top) / safeScale - pan.y;
    const unshiftedLeft = (contentLeft - vpRect.left) / safeScale - pan.x;
    const unshiftedRight = (contentRight - vpRect.left) / safeScale - pan.x;

    const padX = 8;
    const padTop = 8;
    const padBot = 6;

    const maxPanX = Math.max(0, padX - unshiftedLeft);
    const minPanX = Math.min(0, vpW - padX - unshiftedRight);
    const maxPanY = Math.max(0, padTop - unshiftedTop);
    const minPanY = Math.min(0, vpH - padBot - unshiftedBottom);

    let nextX = Math.min(maxPanX, Math.max(minPanX, pan.x));
    let nextY = Math.min(maxPanY, Math.max(minPanY, pan.y));

    if (!manualPanRef.current) {
      const cur = cursorRef.current;
      // Horizontal follow: keep cursor visible, pull back to 0 if full expr fits
      if (minPanX === 0 && maxPanX === 0) {
        nextX = 0;
      } else if (cur) {
        const curRect = cur.getBoundingClientRect();
        const curLeftU = (curRect.left - vpRect.left) / safeScale - pan.x;
        const curRightU = (curRect.right - vpRect.left) / safeScale - pan.x;
        if (curRightU + nextX > vpW - padX) {
          nextX = vpW - padX - curRightU;
        } else if (curLeftU + nextX < padX) {
          nextX = padX - curLeftU;
        }
        nextX = Math.min(maxPanX, Math.max(minPanX, nextX));
      }

      // Vertical follow: push expression DOWN (positive panY) when superscripts rise past top edge
      if (maxPanY > 0 && minPanY === 0) {
        nextY = maxPanY;
      } else if (minPanY < 0 && maxPanY === 0) {
        nextY = minPanY;
      } else if (maxPanY > 0 && minPanY < 0) {
        if (cur) {
          const curRect = cur.getBoundingClientRect();
          const curTopU = (curRect.top - vpRect.top) / safeScale - pan.y;
          const curBottomU = (curRect.bottom - vpRect.top) / safeScale - pan.y;
          if (curTopU + nextY < padTop) {
            nextY = padTop - curTopU;
          } else if (curBottomU + nextY > vpH - padBot) {
            nextY = vpH - padBot - curBottomU;
          }
          nextY = Math.min(maxPanY, Math.max(minPanY, nextY));
        }
      } else {
        nextY = 0;
      }
    }
    manualPanRef.current = false;

    const rX = Math.round(nextX);
    const rY = Math.round(nextY);
    if (Math.abs(rX - pan.x) > 0.5 || Math.abs(rY - pan.y) > 0.5) {
      setPan({ x: rX, y: rY });
    }

    const nextArrows = {
      up: rY < maxPanY - 1,
      down: rY > minPanY + 1,
      left: rX < maxPanX - 1,
      right: rX > minPanX + 1,
    };
    setLcdArrows((prev) =>
      prev.up === nextArrows.up &&
      prev.down === nextArrows.down &&
      prev.left === nextArrows.left &&
      prev.right === nextArrows.right
        ? prev
        : nextArrows
    );
  }, [ast, cursor, justEvaluated, errorText, mode, pan.x, pan.y, scale]);

  // Append token to active input buffer depending on current LCD mode
  const insertText = useCallback(
    (token: string, replaceAfterEval = false) => {
      if (mode === 'OFF') return;
      clearModifiers();
      setErrorText(null);
      setToastLine(null);

      // MENU quick shortcut by pressing 1–9 or A–C
      if (mode === 'MENU') {
        const hit = MENU_ITEMS.find((m) => m.key === token.toUpperCase());
        if (hit) {
          enterAppMode(hit.mode);
        }
        return;
      }

      // SETUP quick pick
      if (mode === 'SETUP') {
        if (token === '1') {
          setAngleUnit('DEG');
          enterAppMode(prevAppMode);
        } else if (token === '2') {
          setAngleUnit('RAD');
          enterAppMode(prevAppMode);
        } else if (token === '3') {
          setAngleUnit('GRAD');
          enterAppMode(prevAppMode);
        }
        return;
      }

      // EQN wizard steps
      if (mode === 'EQN') {
        if (eqnStep === 'TYPE') {
          if (token === '1') { setEqnType('SYS'); setEqnStep('DIM'); }
          if (token === '2') { setEqnType('POLY'); setEqnStep('DIM'); }
          return;
        }
        if (eqnStep === 'DIM') {
          if (token === '2' || token === '3' || token === '4') {
            openEqnGrid(eqnType, Number(token));
          }
          return;
        }
        if (eqnStep === 'GRID') {
          setEqnEditing(true);
          setEqnEditBuf((b) => b + token);
          return;
        }
        if (eqnStep === 'RESULT') return;
      }

      // INEQ steps
      if (mode === 'INEQ') {
        if (ineqStep === 'SIGN') {
          if (token === '1') { setIneqOp('>'); setIneqStep('GRID'); setIneqCursor(0); setIneqEditing(false); setIneqEditBuf(''); }
          if (token === '2') { setIneqOp('<'); setIneqStep('GRID'); setIneqCursor(0); setIneqEditing(false); setIneqEditBuf(''); }
          if (token === '3') { setIneqOp('>='); setIneqStep('GRID'); setIneqCursor(0); setIneqEditing(false); setIneqEditBuf(''); }
          if (token === '4') { setIneqOp('<='); setIneqStep('GRID'); setIneqCursor(0); setIneqEditing(false); setIneqEditBuf(''); }
          return;
        }
        if (ineqStep === 'GRID') {
          setIneqEditing(true);
          setIneqEditBuf((b) => b + token);
          return;
        }
        return;
      }

      // RATIO grid
      if (mode === 'RATIO') {
        setRatioEditing(true);
        setRatioEditBuf((b) => b + token);
        return;
      }

      // MATRIX grid
      if (mode === 'MATRIX') {
        if (matPages) setMatPages(null);
        setMatEditing(true);
        setMatEditBuf((b) => b + token);
        return;
      }

      // VECTOR grid
      if (mode === 'VECTOR') {
        if (vecPages) setVecPages(null);
        setVecEditing(true);
        setVecEditBuf((b) => b + token);
        return;
      }

      // STATS table
      if (mode === 'STATS') {
        if (statPages) setStatPages(null);
        setStatEditing(true);
        setStatEditBuf((b) => b + token);
        return;
      }

      // DIST
      if (mode === 'DIST') {
        if (distPages) setDistPages(null);
        setDistBuf((b) => b + token);
        return;
      }

      // SPREADSHEET
      if (mode === 'SPREADSHEET') {
        setSheetEditing(true);
        setSheetEditBuf((b) => b + token);
        return;
      }

      // TABLE
      if (mode === 'TABLE') {
        if (tblStep === 'FX' || tblStep === 'GX' || tblStep === 'RANGE') {
          setTblEditBuf((b) => b + token);
        }
        return;
      }

      // BASE-N
      if (mode === 'BASE') {
        setBaseExpr((b) => b + token.toUpperCase());
        setBaseResult(null);
        return;
      }

      // INT / DERIV
      if (mode === 'INT') {
        if (intStep === 'FX') setIntFx((s) => s + token);
        else if (intStep === 'A') setIntA((s) => s + token);
        else if (intStep === 'B') setIntB((s) => s + token);
        return;
      }
      if (mode === 'DERIV') {
        if (derivStep === 'FX') setDerivFx((s) => s + token);
        else if (derivStep === 'X0') setDerivX0((s) => s + token);
        return;
      }

      // OPTN / CONST / CONV / RESET quick select
      if (mode === 'OPTN') {
        const opts = prevAppMode === 'COMPLEX'
          ? ['arg(', 'conjg(', 'ReP(', 'ImP(', 'POLAR', 'RECT']
          : ['GCD(', 'LCM(', 'nPr(', 'nCr(', 'abs(', 'FACT', 'Pol(', 'Rec(', 'mod('];
        const idx = Number(token) - 1;
        if (idx >= 0 && idx < opts.length) {
          const picked = opts[idx];
          if (picked === 'POLAR') {
            setCplxPolar(true);
            setResultText(formatComplexPolar(lastComplex, angleUnit));
            setMode('COMPLEX');
          } else if (picked === 'RECT') {
            setCplxPolar(false);
            setResultText(formatComplex(lastComplex));
            setMode('COMPLEX');
          } else if (picked === 'FACT') {
            const f = factorizeInteger(lastValue);
            setMode('CALC');
            if (f) { setResultText(f); setDisplayFmt('FACT'); }
            else setErrorText('Math ERROR');
          } else {
            setMode(prevAppMode);
            setUndoSnapshot({ ast: cloneAst(ast), cursor });
            const edited = insertTokenAtCursor(ast, cursor, picked);
            setAst(edited.root);
            setCursor(edited.cursor);
            setJustEvaluated(false);
          }
        }
        return;
      }

      if (mode === 'CONST') {
        const idx = Number(token) - 1;
        if (idx >= 0 && idx < SCIENTIFIC_CONSTANTS.length) {
          const c = SCIENTIFIC_CONSTANTS[idx];
          setMode('CALC');
          setUndoSnapshot({ ast: cloneAst(ast), cursor });
          const edited = insertTokenAtCursor(ast, cursor, c.value);
          setAst(edited.root);
          setCursor(edited.cursor);
        }
        return;
      }

      if (mode === 'CONV') {
        const idx = Number(token) - 1;
        if (idx >= 0 && idx < UNIT_CONVERSIONS.length) {
          const out = cleanNumber(UNIT_CONVERSIONS[idx].convert(lastValue));
          setPreAns(ans);
          setAns(out);
          setLastValue(out);
          const def = formatDefaultExact(out);
          setResultText(def.text);
          setLastExactText(def.exact);
          setDisplayFmt(def.fmt);
          setJustEvaluated(true);
          setMode('CALC');
        }
        return;
      }

      if (mode === 'RESET') {
        if (token === '1') {
          setVars({ ...DEFAULT_VARS });
          setMode('CALC');
          flashNote('Memory Clear');
        } else if (token === '2') {
          setHistory([]);
          setHistoryIdx(-1);
          setMode('CALC');
          flashNote('History Clear');
        } else if (token === '3') {
          setVars({ ...DEFAULT_VARS });
          setHistory([]);
          setHistoryIdx(-1);
          setAns(0);
          setPreAns(0);
          setLastValue(0);
          setAst([]);
          setCursor(ROOT_CURSOR);
          setResultText(null);
          setLastExactText(null);
          setAngleUnit('DEG');
          setMode('CALC');
          flashNote('Reset All');
        }
        return;
      }

      if (mode === 'RCL') {
        const idx = Number(token) - 1;
        if (idx >= 0 && idx < VAR_NAMES.length) {
          const vn = VAR_NAMES[idx];
          setMode(prevAppMode);
          setRclActive(false);
          setUndoSnapshot({ ast: cloneAst(ast), cursor });
          const edited = insertTokenAtCursor(ast, cursor, vn);
          setAst(edited.root);
          setCursor(edited.cursor);
        }
        return;
      }

      // Default: CALC / COMPLEX recursive AST token entry
      setUndoSnapshot({ ast: cloneAst(ast), cursor });
      const { baseAst, baseCursor } = getWorkingAst(replaceAfterEval);
      const edited = insertTokenAtCursor(baseAst, baseCursor, token);
      setAst(edited.root);
      setCursor(edited.cursor);
    },
    [
      angleUnit,
      ans,
      ast,
      clearModifiers,
      cursor,
      derivStep,
      distPages,
      enterAppMode,
      eqnDim,
      eqnStep,
      eqnType,
      flashNote,
      formatDefaultExact,
      getWorkingAst,
      ineqStep,
      intStep,
      lastComplex,
      lastValue,
      matPages,
      mode,
      openEqnGrid,
      prevAppMode,
      statPages,
      tblStep,
      vecPages,
    ]
  );

  // AST structured node insertions (fraction, sqrt, nthRoot, power, log, integral, abs)
  const insertAstFraction = useCallback(() => {
    if (mode === 'OFF') return;
    clearModifiers();
    setErrorText(null);
    if (mode !== 'CALC' && mode !== 'COMPLEX') {
      insertText('/', false);
      return;
    }
    setUndoSnapshot({ ast: cloneAst(ast), cursor });
    const { baseAst, baseCursor } = getWorkingAst(true);
    const edited = insertFractionAtCursor(baseAst, baseCursor);
    setAst(edited.root);
    setCursor(edited.cursor);
  }, [ast, clearModifiers, cursor, getWorkingAst, insertText, mode]);

  const insertAstContainer = useCallback(
    (kind: ContainerKind, replaceAfterEval = true) => {
      if (mode === 'OFF') return;
      clearModifiers();
      setErrorText(null);
      if (mode !== 'CALC' && mode !== 'COMPLEX') {
        const fallbackMap: Record<ContainerKind, string> = {
          mixedFraction: '',
          sqrt: 'sqrt(',
          cbrt: 'cbrt(',
          nthRoot: '^(1/',
          power: '^',
          log: 'log(',
          integral: '',
          sum: '',
          prod: '',
          abs: 'abs(',
          recurring: '',
        };
        if (fallbackMap[kind]) insertText(fallbackMap[kind], true);
        return;
      }
      setUndoSnapshot({ ast: cloneAst(ast), cursor });
      const { baseAst, baseCursor } = getWorkingAst(replaceAfterEval);
      const edited = insertContainerAtCursor(baseAst, baseCursor, kind);
      setAst(edited.root);
      setCursor(edited.cursor);
    },
    [ast, clearModifiers, cursor, getWorkingAst, insertText, mode]
  );

  const insertAstPower = useCallback(() => {
    if (mode === 'OFF') return;
    clearModifiers();
    setErrorText(null);
    if (mode !== 'CALC' && mode !== 'COMPLEX') {
      insertText('^', false);
      return;
    }
    setUndoSnapshot({ ast: cloneAst(ast), cursor });
    const { baseAst, baseCursor } = getWorkingAst(false);
    const edited = insertPowerAtCursor(baseAst, baseCursor);
    setAst(edited.root);
    setCursor(edited.cursor);
  }, [ast, clearModifiers, cursor, getWorkingAst, insertText, mode]);

  const insertAstPrefilledPower = useCallback(
    (exp: string) => {
      if (mode === 'OFF') return;
      clearModifiers();
      setErrorText(null);
      if (mode !== 'CALC' && mode !== 'COMPLEX') {
        insertText(`^${exp}`, false);
        return;
      }
      setUndoSnapshot({ ast: cloneAst(ast), cursor });
      const { baseAst, baseCursor } = getWorkingAst(false);
      const edited = insertPrefilledPowerAtCursor(baseAst, baseCursor, exp);
      setAst(edited.root);
      setCursor(edited.cursor);
    },
    [ast, clearModifiers, cursor, getWorkingAst, insertText, mode]
  );

  const insertAstBasePower = useCallback(
    (base: string) => {
      if (mode === 'OFF') return;
      clearModifiers();
      setErrorText(null);
      if (mode !== 'CALC' && mode !== 'COMPLEX') {
        insertText(base === '10' ? '10^(' : 'exp(', true);
        return;
      }
      setUndoSnapshot({ ast: cloneAst(ast), cursor });
      const { baseAst, baseCursor } = getWorkingAst(true);
      const edited = insertBasePowerBoxAtCursor(baseAst, baseCursor, base);
      setAst(edited.root);
      setCursor(edited.cursor);
    },
    [ast, clearModifiers, cursor, getWorkingAst, insertText, mode]
  );

  const handleVarKey = useCallback(
    (varName: VarName, normalAction: () => void) => {
      if (mode === 'OFF') return;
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
    [alpha, insertText, mode, stoPending, storeIntoVar]
  );

  const handleEvaluate = useCallback(() => {
    if (mode === 'OFF') return;
    const approxOnly = shift;
    clearModifiers();
    setErrorText(null);
    setToastLine(null);

    if (mode === 'MENU') {
      enterAppMode(MENU_ITEMS[menuIndex].mode);
      return;
    }

    if (mode === 'SETUP') {
      const units: AngleUnit[] = ['DEG', 'RAD', 'GRAD'];
      setAngleUnit(units[listScroll % 3]);
      enterAppMode(prevAppMode);
      return;
    }

    if (mode === 'EQN') {
      if (eqnStep === 'TYPE') {
        setEqnStep('DIM');
        return;
      }
      if (eqnStep === 'DIM') {
        openEqnGrid(eqnType, eqnDim);
        return;
      }
      if (eqnStep === 'GRID') {
        const next = [...eqnCells];
        if (eqnEditing) {
          next[eqnCursor] = eqnEditBuf || '0';
          setEqnCells(next);
          setEqnEditing(false);
          setEqnEditBuf('');
          if (eqnCursor < next.length - 1) {
            setEqnCursor(eqnCursor + 1);
            return;
          }
        }
        solveEqnFromCells(eqnType, eqnDim, next);
        return;
      }
      if (eqnStep === 'RESULT') {
        if (eqnPages.length > 0) {
          setEqnPageIdx((i) => (i + 1) % eqnPages.length);
        }
        return;
      }
    }

    if (mode === 'INEQ') {
      if (ineqStep === 'SIGN') {
        setIneqStep('GRID');
        setIneqCursor(0);
        return;
      }
      if (ineqStep === 'GRID') {
        const next = [...ineqCells];
        if (ineqEditing) {
          next[ineqCursor] = ineqEditBuf || '0';
          setIneqCells(next);
          setIneqEditing(false);
          setIneqEditBuf('');
          if (ineqCursor < 2) {
            setIneqCursor(ineqCursor + 1);
            return;
          }
        }
        setIneqResult(
          solveQuadraticInequality(Number(next[0]) || 0, Number(next[1]) || 0, Number(next[2]) || 0, ineqOp)
        );
        setIneqStep('RESULT');
        return;
      }
      if (ineqStep === 'RESULT') {
        setIneqStep('GRID');
        return;
      }
    }

    if (mode === 'RATIO') {
      const next = [...ratioCells];
      if (ratioEditing) {
        next[ratioCursor] = ratioEditBuf || '0';
        setRatioCells(next);
        setRatioEditing(false);
        setRatioEditBuf('');
        if (ratioCursor < 2) {
          setRatioCursor(ratioCursor + 1);
          return;
        }
      }
      const a = Number(next[0]) || 0;
      const b = Number(next[1]) || 0;
      const d = Number(next[2]) || 0;
      setRatioResult(b === 0 ? 'Math ERROR' : formatCalcNumber(cleanNumber((a * d) / b)));
      return;
    }

    if (mode === 'MATRIX') {
      const next = [...matCells];
      if (matEditing) {
        next[matCursor] = matEditBuf || '0';
        setMatCells(next);
        setMatEditing(false);
        setMatEditBuf('');
        if (matCursor < 3) {
          setMatCursor(matCursor + 1);
          return;
        }
      }
      const [a, b, c, d] = next.map((v) => Number(v) || 0);
      const det = cleanNumber(a * d - b * c);
      const tr = cleanNumber(a + d);
      const pages: ResultPage[] = [
        { label: 'Det(MatA)=', value: formatCalcNumber(det), numeric: det },
        { label: 'Tr(MatA)=', value: formatCalcNumber(tr), numeric: tr },
      ];
      if (Math.abs(det) > 1e-12) {
        pages.push({
          label: 'MatA⁻¹=',
          value: `[${formatCalcNumber(d / det)}, ${formatCalcNumber(-b / det)}; ${formatCalcNumber(-c / det)}, ${formatCalcNumber(a / det)}]`,
        });
      }
      setMatPages(pages);
      setMatPageIdx(0);
      return;
    }

    if (mode === 'VECTOR') {
      const next = [...vecCells];
      if (vecEditing) {
        next[vecCursor] = vecEditBuf || '0';
        setVecCells(next);
        setVecEditing(false);
        setVecEditBuf('');
        if (vecCursor < 5) {
          setVecCursor(vecCursor + 1);
          return;
        }
      }
      const [ax, ay, az, bx, by, bz] = next.map((v) => Number(v) || 0);
      const dot = cleanNumber(ax * bx + ay * by + az * bz);
      const mA = cleanNumber(Math.hypot(ax, ay, az));
      const mB = cleanNumber(Math.hypot(bx, by, bz));
      const cx = cleanNumber(ay * bz - az * by);
      const cy = cleanNumber(az * bx - ax * bz);
      const cz = cleanNumber(ax * by - ay * bx);
      const cosT = mA > 0 && mB > 0 ? Math.max(-1, Math.min(1, dot / (mA * mB))) : 0;
      const rad = Math.acos(cosT);
      const ang = angleUnit === 'DEG' ? (rad * 180) / Math.PI : angleUnit === 'GRAD' ? (rad * 200) / Math.PI : rad;
      setVecPages([
        { label: 'u·v=', value: formatCalcNumber(dot), numeric: dot },
        { label: '|u|=', value: formatCalcNumber(mA), numeric: mA },
        { label: '|v|=', value: formatCalcNumber(mB), numeric: mB },
        { label: 'u×v=', value: `(${cx}; ${cy}; ${cz})` },
        { label: '∠(u,v)=', value: formatCalcNumber(ang), numeric: ang },
      ]);
      setVecPageIdx(0);
      return;
    }

    if (mode === 'STATS') {
      const next = [...statRows];
      if (statEditing) {
        next[statCursor] = statEditBuf || '0';
        setStatRows(next);
        setStatEditing(false);
        setStatEditBuf('');
        if (statCursor < next.length - 1) {
          setStatCursor(statCursor + 1);
          return;
        }
      }
      const vals = next.map(Number).filter(Number.isFinite);
      if (vals.length === 0) return;
      const sum = vals.reduce((s, v) => s + v, 0);
      const mean = sum / vals.length;
      const sum2 = vals.reduce((s, v) => s + v * v, 0);
      const sd = Math.sqrt(vals.reduce((s, v) => s + (v - mean) ** 2, 0) / vals.length);
      const sx = vals.length > 1 ? Math.sqrt(vals.reduce((s, v) => s + (v - mean) ** 2, 0) / (vals.length - 1)) : 0;
      const sorted = [...vals].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const med = sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
      setStatPages([
        { label: 'x̄=', value: formatCalcNumber(mean), numeric: mean },
        { label: '∑x=', value: formatCalcNumber(sum), numeric: sum },
        { label: '∑x²=', value: formatCalcNumber(sum2), numeric: sum2 },
        { label: 'σx=', value: formatCalcNumber(sd), numeric: sd },
        { label: 'sx=', value: formatCalcNumber(sx), numeric: sx },
        { label: 'n=', value: String(vals.length), numeric: vals.length },
        { label: 'Med=', value: formatCalcNumber(med), numeric: med },
        { label: 'minX=', value: formatCalcNumber(sorted[0]), numeric: sorted[0] },
        { label: 'maxX=', value: formatCalcNumber(sorted[sorted.length - 1]), numeric: sorted[sorted.length - 1] },
      ]);
      setStatPageIdx(0);
      return;
    }

    if (mode === 'DIST') {
      const z = Number(distBuf || '0');
      if (!Number.isFinite(z)) return;
      setDistPages([
        { label: `P(Z≤${z})=`, value: normalCDF(z).toFixed(5) },
        { label: `φ(${z})=`, value: normalPDF(z).toFixed(5) },
      ]);
      setDistPageIdx(0);
      return;
    }

    if (mode === 'SPREADSHEET') {
      if (sheetEditing) {
        const next = [...sheetCells];
        next[sheetCursor] = sheetEditBuf;
        setSheetCells(next);
        setSheetEditing(false);
        setSheetEditBuf('');
        if (sheetCursor < 11) setSheetCursor(sheetCursor + 1);
      }
      return;
    }

    if (mode === 'TABLE') {
      if (tblStep === 'FX') {
        setTblFx(tblEditBuf);
        setTblStep('GX');
        setTblEditBuf(tblGx);
        return;
      }
      if (tblStep === 'GX') {
        setTblGx(tblEditBuf);
        setTblStep('RANGE');
        setTblRangeIdx(0);
        setTblEditBuf(tblRange[0]);
        return;
      }
      if (tblStep === 'RANGE') {
        const next = [...tblRange];
        next[tblRangeIdx] = tblEditBuf || next[tblRangeIdx];
        setTblRange(next);
        if (tblRangeIdx < 2) {
          setTblRangeIdx(tblRangeIdx + 1);
          setTblEditBuf(next[tblRangeIdx + 1]);
        } else {
          setTblStep('VIEW');
          setTblScroll(0);
        }
        return;
      }
      return;
    }

    if (mode === 'BASE') {
      const parsed = parseBaseInput(baseExpr || '0', baseMode);
      setBaseResult(parsed === null ? 'Syntax ERROR' : formatBase(parsed, baseMode));
      return;
    }

    if (mode === 'INT') {
      if (intStep === 'FX') { setIntStep('A'); return; }
      if (intStep === 'A') { setIntStep('B'); return; }
      if (intStep === 'B') {
        const r = computeIntegral(intFx || 'x', Number(intA) || 0, Number(intB) || 1, angleUnit);
        setIntOut(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'Math ERROR');
        setIntStep('RES');
        return;
      }
      setIntStep('FX');
      return;
    }

    if (mode === 'DERIV') {
      if (derivStep === 'FX') { setDerivStep('X0'); return; }
      if (derivStep === 'X0') {
        const r = computeDerivative(derivFx || 'x^2', Number(derivX0) || 0, angleUnit);
        setDerivOut(r.ok && r.value !== undefined ? formatCalcNumber(r.value) : r.error ?? 'Math ERROR');
        setDerivStep('RES');
        return;
      }
      setDerivStep('FX');
      return;
    }

    // Mode 2: COMPLEX
    if (mode === 'COMPLEX') {
      const src = astToExpression(ast).trim();
      if (!src) return;
      const res = evaluateComplexExpression(src, { angleUnit, ans: lastComplex, vars });
      if (res.ok && res.value) {
        setLastComplex(res.value);
        setResultText(cplxPolar ? formatComplexPolar(res.value, angleUnit) : formatComplex(res.value));
        setJustEvaluated(true);
      } else {
        setErrorText(res.error ?? 'Syntax ERROR');
      }
      return;
    }

    // Mode 1: CALC (AST -> expression string with implicit mul, auto-close parens & integral eval)
    let source = astToExpression(ast).trim();
    if (!source) return;

    if (hasSpecialEvalNode(ast)) {
      const resolved = resolveSpecialNodesInExpr(
        source,
        (fnExpr, a, b) => {
          const ir = computeIntegral(fnExpr, a, b, angleUnit);
          return ir.ok && ir.value !== undefined ? ir.value : null;
        },
        (fnExpr, xVal) => {
          const er = evaluateExpression(fnExpr, {
            angleUnit,
            ans,
            preAns,
            memory,
            vars: { ...vars, x: xVal },
          });
          return er.ok && er.value !== undefined ? er.value : null;
        }
      );
      if (resolved === null) {
        setErrorText('Math ERROR');
        return;
      }
      source = resolved;
    }

    const displaySrc = astToDisplayText(ast);
    const isAssignOnly = !source.includes(':') && /^[A-FMxy]\s*=\s*[^=]+$/.test(source);
    if (source.includes(':') || isAssignOnly) {
      const exec = executeMultiStatement(source, { angleUnit, ans, preAns, memory, vars });
      if (exec.ok && exec.value !== undefined) {
        const def = formatDefaultExact(exec.value);
        setPreAns(ans);
        setAns(exec.value);
        setLastValue(exec.value);
        setVars((prev) => ({ ...prev, ...exec.updatedVars }));
        setResultText(def.text);
        setLastExactText(def.exact);
        setDisplayFmt(def.fmt);
        setHistory((h) => [...h.slice(-24), { expr: displaySrc, result: def.text, value: exec.value! }]);
        setHistoryIdx(-1);
        setJustEvaluated(true);
      } else {
        setErrorText(exec.error ?? 'Syntax ERROR');
      }
      return;
    }

    if (source.includes('=')) {
      const solved = solveEquationNumerical(source, vars.x || 1, angleUnit);
      if (solved.ok && solved.value !== undefined) {
        const formatted = formatCalcNumber(solved.value);
        setPreAns(ans);
        setAns(solved.value);
        setLastValue(solved.value);
        setVars((prev) => ({ ...prev, x: solved.value! }));
        setResultText(`x=${formatted}`);
        setLastExactText(null);
        setDisplayFmt('DEC');
        setJustEvaluated(true);
      } else {
        setErrorText(solved.error ?? "Can't Solve");
      }
      return;
    }

    // Authentic Casio remainder division (a ÷R b -> q, R=r)
    if (source.includes('÷R')) {
      const remParts = source.split('÷R');
      if (remParts.length !== 2) {
        setErrorText('Syntax ERROR');
        return;
      }
      const aExpr = remParts[0].trim();
      const bExpr = remParts[1].trim();
      if (!aExpr || !bExpr) {
        setErrorText('Syntax ERROR');
        return;
      }
      const rA = evaluateExpression(aExpr, { angleUnit, ans, preAns, memory, vars });
      const rB = evaluateExpression(bExpr, { angleUnit, ans, preAns, memory, vars });
      if (!rA.ok || !rB.ok || rA.value === undefined || rB.value === undefined) {
        setErrorText('Math ERROR');
        return;
      }
      const aNum = rA.value;
      const bNum = rB.value;
      if (
        !Number.isFinite(aNum) ||
        !Number.isFinite(bNum) ||
        Math.abs(aNum - Math.round(aNum)) > 1e-9 ||
        Math.abs(bNum - Math.round(bNum)) > 1e-9
      ) {
        setErrorText('Math ERROR');
        return;
      }
      const a = Math.round(aNum);
      const b = Math.round(bNum);
      if (b === 0) {
        setErrorText('Math ERROR');
        return;
      }
      const q = Math.trunc(a / b);
      const r = a - q * b;
      const outText = `${q}, R=${r}`;
      setPreAns(ans);
      setAns(q);
      setLastValue(q);
      setResultText(outText);
      setLastExactText(null);
      setDisplayFmt('DEC');
      setHistory((h) => [...h.slice(-24), { expr: displaySrc, result: outText, value: q }]);
      setHistoryIdx(-1);
      setJustEvaluated(true);
      return;
    }

    // Authentic Pol(x,y) and Rec(r,θ): store both results in vars x and y
    const polRecMatch = source.match(/^(Pol|Rec)\((.+)\)$/i);
    if (polRecMatch) {
      const fnName = polRecMatch[1].toLowerCase();
      const inner = polRecMatch[2];
      // Split at top-level comma
      let depth = 0;
      let commaIdx = -1;
      for (let i = 0; i < inner.length; i += 1) {
        const ch = inner[i];
        if (ch === '(') depth += 1;
        else if (ch === ')') depth -= 1;
        else if (ch === ',' && depth === 0) { commaIdx = i; break; }
      }
      if (commaIdx !== -1) {
        const aExpr = inner.slice(0, commaIdx).trim();
        const bExpr = inner.slice(commaIdx + 1).trim();
        const rA = evaluateExpression(aExpr, { angleUnit, ans, preAns, memory, vars });
        const rB = evaluateExpression(bExpr, { angleUnit, ans, preAns, memory, vars });
        if (rA.ok && rB.ok && rA.value !== undefined && rB.value !== undefined) {
          if (fnName === 'pol') {
            const r = cleanNumber(Math.hypot(rA.value, rB.value));
            const thetaRad = Math.atan2(rB.value, rA.value);
            const theta = cleanNumber(
              angleUnit === 'DEG' ? (thetaRad * 180) / Math.PI : angleUnit === 'GRAD' ? (thetaRad * 200) / Math.PI : thetaRad
            );
            const outText = `r=${formatCalcNumber(r)}, θ=${formatCalcNumber(theta)}`;
            setVars((prev) => ({ ...prev, x: r, y: theta }));
            setPreAns(ans);
            setAns(r);
            setLastValue(r);
            setResultText(outText);
            setLastExactText(null);
            setDisplayFmt('DEC');
            setToastLine('x←r, y←θ');
            setHistory((h) => [...h.slice(-24), { expr: displaySrc, result: outText, value: r }]);
            setHistoryIdx(-1);
            setJustEvaluated(true);
            return;
          } else {
            const rad =
              angleUnit === 'DEG' ? (rB.value * Math.PI) / 180 : angleUnit === 'GRAD' ? (rB.value * Math.PI) / 200 : rB.value;
            const rx = cleanNumber(rA.value * Math.cos(rad));
            const ry = cleanNumber(rA.value * Math.sin(rad));
            const outText = `X=${formatCalcNumber(rx)}, Y=${formatCalcNumber(ry)}`;
            setVars((prev) => ({ ...prev, x: rx, y: ry }));
            setPreAns(ans);
            setAns(rx);
            setLastValue(rx);
            setResultText(outText);
            setLastExactText(null);
            setDisplayFmt('DEC');
            setToastLine('x←X, y←Y');
            setHistory((h) => [...h.slice(-24), { expr: displaySrc, result: outText, value: rx }]);
            setHistoryIdx(-1);
            setJustEvaluated(true);
            return;
          }
        }
        setErrorText('Math ERROR');
        return;
      }
    }

    const res = evaluateExpression(source, { angleUnit, ans, preAns, memory, vars });
    if (res.ok && res.value !== undefined) {
      const def = formatDefaultExact(res.value);
      const shownText = approxOnly ? formatCalcNumber(res.value) : def.text;
      const shownFmt: DisplayFormat = approxOnly ? 'DEC' : def.fmt;
      setPreAns(ans);
      setAns(res.value);
      setLastValue(res.value);
      setResultText(shownText);
      setLastExactText(def.exact);
      setDisplayFmt(shownFmt);
      setHistory((h) => [...h.slice(-24), { expr: displaySrc, result: shownText, value: res.value! }]);
      setHistoryIdx(-1);
      setJustEvaluated(true);
    } else {
      setErrorText(res.error ?? 'Syntax ERROR');
    }
  }, [
    angleUnit,
    ans,
    ast,
    baseExpr,
    baseMode,
    clearModifiers,
    cplxPolar,
    derivFx,
    derivStep,
    derivX0,
    distBuf,
    enterAppMode,
    eqnCells,
    eqnCursor,
    eqnDim,
    eqnEditBuf,
    eqnEditing,
    eqnPages.length,
    eqnStep,
    eqnType,
    formatDefaultExact,
    ineqCells,
    ineqCursor,
    ineqEditBuf,
    ineqEditing,
    ineqOp,
    ineqStep,
    intA,
    intB,
    intFx,
    intStep,
    lastComplex,
    listScroll,
    matCells,
    matCursor,
    matEditBuf,
    matEditing,
    memory,
    menuIndex,
    mode,
    openEqnGrid,
    preAns,
    prevAppMode,
    ratioCells,
    ratioCursor,
    ratioEditBuf,
    ratioEditing,
    sheetCells,
    sheetCursor,
    sheetEditBuf,
    sheetEditing,
    shift,
    solveEqnFromCells,
    statCursor,
    statEditBuf,
    statEditing,
    statRows,
    tblEditBuf,
    tblGx,
    tblRange,
    tblRangeIdx,
    tblStep,
    vars,
    vecCells,
    vecCursor,
    vecEditBuf,
    vecEditing,
  ]);

  const handleClearAC = useCallback(() => {
    if (shift) {
      // SHIFT + AC = OFF
      clearModifiers();
      setMode('OFF');
      return;
    }
    clearModifiers();
    setErrorText(null);
    setToastLine(null);
    setRclActive(false);

    if (mode === 'MENU' || mode === 'SETUP' || mode === 'OPTN' || mode === 'CONST' || mode === 'CONV' || mode === 'RESET' || mode === 'RCL' || mode === 'INT' || mode === 'DERIV') {
      setMode(prevAppMode === 'OFF' ? 'CALC' : prevAppMode);
      return;
    }
    if (mode === 'EQN') {
      if (eqnStep === 'RESULT') { setEqnStep('GRID'); return; }
      if (eqnStep === 'GRID') { setEqnStep('DIM'); setEqnEditing(false); setEqnEditBuf(''); return; }
      if (eqnStep === 'DIM') { setEqnStep('TYPE'); return; }
      return;
    }
    if (mode === 'INEQ') {
      if (ineqStep === 'RESULT') { setIneqStep('GRID'); return; }
      if (ineqStep === 'GRID') { setIneqStep('SIGN'); return; }
      return;
    }
    if (mode === 'MATRIX') {
      if (matPages) { setMatPages(null); return; }
      setMatEditing(false);
      setMatEditBuf('');
      return;
    }
    if (mode === 'VECTOR') {
      if (vecPages) { setVecPages(null); return; }
      setVecEditing(false);
      setVecEditBuf('');
      return;
    }
    if (mode === 'STATS') {
      if (statPages) { setStatPages(null); return; }
      setStatEditing(false);
      setStatEditBuf('');
      return;
    }
    if (mode === 'DIST') {
      setDistPages(null);
      setDistBuf('');
      return;
    }
    if (mode === 'TABLE') {
      setTblStep('FX');
      setTblEditBuf(tblFx);
      return;
    }
    if (mode === 'BASE') {
      setBaseExpr('');
      setBaseResult(null);
      return;
    }
    if (mode === 'RATIO') {
      setRatioResult(null);
      setRatioEditing(false);
      setRatioEditBuf('');
      return;
    }
    setUndoSnapshot({ ast: cloneAst(ast), cursor });
    setAst([]);
    setCursor(ROOT_CURSOR);
    setResultText(null);
    setLastExactText(null);
    setDisplayFmt('DEC');
    setJustEvaluated(false);
    setHistoryIdx(-1);
  }, [ast, clearModifiers, cursor, eqnStep, ineqStep, matPages, mode, prevAppMode, shift, statPages, tblFx, vecPages]);

  const handleDelete = useCallback(() => {
    if (mode === 'OFF') return;
    if (shift) {
      setShift(false);
      setInsMode((v) => !v);
      flashNote(insMode ? 'Overwrite' : 'INS');
      return;
    }
    if (alpha) {
      setAlpha(false);
      setAst(cloneAst(undoSnapshot.ast));
      setCursor(undoSnapshot.cursor);
      setJustEvaluated(false);
      setResultText(null);
      setLastExactText(null);
      return;
    }
    clearModifiers();
    setErrorText(null);

    if (mode === 'EQN' && eqnStep === 'GRID') {
      setEqnEditBuf((s) => s.slice(0, -1));
      return;
    }
    if (mode === 'INEQ' && ineqStep === 'GRID') {
      setIneqEditBuf((s) => s.slice(0, -1));
      return;
    }
    if (mode === 'RATIO') { setRatioEditBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'MATRIX') { setMatEditBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'VECTOR') { setVecEditBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'STATS') { setStatEditBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'DIST') { setDistBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'SPREADSHEET') { setSheetEditBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'TABLE' && tblStep !== 'VIEW') { setTblEditBuf((s) => s.slice(0, -1)); return; }
    if (mode === 'BASE') { setBaseExpr((s) => s.slice(0, -1)); return; }
    if (mode === 'INT') {
      if (intStep === 'FX') setIntFx((s) => s.slice(0, -1));
      else if (intStep === 'A') setIntA((s) => s.slice(0, -1));
      else if (intStep === 'B') setIntB((s) => s.slice(0, -1));
      return;
    }
    if (mode === 'DERIV') {
      if (derivStep === 'FX') setDerivFx((s) => s.slice(0, -1));
      else if (derivStep === 'X0') setDerivX0((s) => s.slice(0, -1));
      return;
    }
    if (justEvaluated) {
      setUndoSnapshot({ ast: cloneAst(ast), cursor });
      setAst([]);
      setCursor(ROOT_CURSOR);
      setResultText(null);
      setLastExactText(null);
      setJustEvaluated(false);
      return;
    }
    if (isAstEmpty(ast)) return;
    setUndoSnapshot({ ast: cloneAst(ast), cursor });
    const edited = deleteAtCursor(ast, cursor);
    setAst(edited.root);
    setCursor(edited.cursor);
  }, [alpha, ast, clearModifiers, cursor, derivStep, eqnStep, flashNote, ineqStep, insMode, intStep, justEvaluated, mode, shift, tblStep, undoSnapshot]);

  const handleToggleSD = useCallback(() => {
    if (mode === 'OFF') return;
    if (stoPending) { storeIntoVar('y'); return; }
    if (alpha) { insertText('y', true); return; }

    // Support 3-state S⇔D inside Equation result pages too: frac -> repeat -> dec -> frac
    if (mode === 'EQN' && eqnStep === 'RESULT') {
      const page = eqnPages[eqnPageIdx];
      if (!page || page.numeric === undefined) return;
      const num = page.numeric;
      setEqnPages((prev) =>
        prev.map((p, i) => {
          if (i !== eqnPageIdx) return p;
          if (/^-?\d+\/\d+$/.test(p.value)) {
            const rep = toRepeatingDecimalString(p.value);
            return { ...p, value: rep ?? formatCalcNumber(num) };
          }
          if (/^-?\d*\.\d*\(\d+\)$/.test(p.value)) {
            return { ...p, value: formatCalcNumber(num) };
          }
          const frac = toFractionString(num);
          return { ...p, value: frac ?? formatCalcNumber(num) };
        })
      );
      return;
    }

    if (mode === 'COMPLEX') {
      clearModifiers();
      setCplxPolar((p) => {
        const next = !p;
        if (resultText !== null) {
          setResultText(next ? formatComplexPolar(lastComplex, angleUnit) : formatComplex(lastComplex));
        }
        return next;
      });
      return;
    }

    if (mode !== 'CALC' || resultText === null || errorText) return;
    if (shift) {
      clearModifiers();
      const mixed = toMixedFractionString(lastValue);
      if (mixed) { setDisplayFmt('MIXED'); setResultText(mixed); }
      return;
    }

    // Authentic 3-state Casio fx-580VN X S⇔D cycle for rational numbers:
    // State 1 (FRAC / MIXED) -> State 2 (REPEAT if repeating decimal, else DEC)
    // State 2 (REPEAT)       -> State 3 (DEC 10 sig figs)
    // State 3 (DEC)          -> State 1 (FRAC / exact)
    if (displayFmt === 'FRAC' || displayFmt === 'MIXED') {
      const frac = lastExactText ?? toFractionString(lastValue, 1000);
      if (frac && /^-?\d+\/\d+$/.test(frac)) {
        const rep = toRepeatingDecimalString(frac);
        if (rep) {
          setLastExactText(frac);
          setDisplayFmt('REPEAT');
          setResultText(rep);
          return;
        }
      }
      setDisplayFmt('DEC');
      setResultText(formatCalcNumber(lastValue));
    } else if (displayFmt === 'REPEAT') {
      setDisplayFmt('DEC');
      setResultText(formatCalcNumber(lastValue));
    } else {
      const exact = lastExactText ?? toFractionString(lastValue, 1000) ?? toExactRadicalString(lastValue);
      if (exact) {
        setLastExactText(exact);
        setDisplayFmt('FRAC');
        setResultText(exact);
      }
    }
  }, [alpha, angleUnit, clearModifiers, displayFmt, eqnPageIdx, eqnPages, eqnStep, errorText, insertText, lastComplex, lastExactText, lastValue, mode, resultText, shift, stoPending, storeIntoVar]);

  const handleDMSOrFact = useCallback(() => {
    if (mode === 'OFF') return;
    if (stoPending) { storeIntoVar('B'); return; }
    if (alpha) { insertText('B', true); return; }
    if (shift) {
      clearModifiers();
      const rawExpr = astToExpression(ast).trim();
      const target =
        mode === 'CALC' && rawExpr && !justEvaluated
          ? evaluateExpression(rawExpr, { angleUnit, ans, preAns, memory, vars }).value ?? lastValue
          : lastValue;
      const fact = factorizeInteger(target);
      if (fact) { setResultText(fact); setDisplayFmt('FACT'); setJustEvaluated(true); }
      else setErrorText('Math ERROR');
      return;
    }
    if (mode === 'CALC' && justEvaluated && resultText !== null) {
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
  }, [alpha, angleUnit, ans, ast, clearModifiers, displayFmt, insertText, justEvaluated, lastValue, memory, mode, preAns, resultText, shift, stoPending, storeIntoVar, vars]);

  const handleDpad = useCallback(
    (dir: 'up' | 'down' | 'left' | 'right') => {
      if (mode === 'OFF') return;

      // Authentic Casio [◄][►] : Sửa exits Math ERROR / Syntax ERROR back to editing
      if (errorText && (mode === 'CALC' || mode === 'COMPLEX')) {
        if (dir === 'left' || dir === 'right') {
          setErrorText(null);
          setJustEvaluated(false);
        }
        return;
      }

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

      if (mode === 'SETUP') {
        setListScroll((i) => (dir === 'up' ? (i + 2) % 3 : dir === 'down' ? (i + 1) % 3 : i));
        return;
      }

      if (mode === 'EQN') {
        if (eqnStep === 'RESULT' && eqnPages.length > 0) {
          if (dir === 'down' || dir === 'right') setEqnPageIdx((i) => (i + 1) % eqnPages.length);
          if (dir === 'up' || dir === 'left') setEqnPageIdx((i) => (i - 1 + eqnPages.length) % eqnPages.length);
          return;
        }
        if (eqnStep === 'GRID') {
          const total = eqnCells.length;
          const cols = eqnType === 'SYS' ? eqnDim + 1 : eqnDim + 1;
          setEqnEditing(false);
          setEqnEditBuf('');
          setEqnCursor((c) => {
            if (dir === 'left') return (c - 1 + total) % total;
            if (dir === 'right') return (c + 1) % total;
            if (dir === 'up') return (c - cols + total) % total;
            return (c + cols) % total;
          });
          return;
        }
      }

      if (mode === 'MATRIX') {
        if (matPages && matPages.length > 0) {
          if (dir === 'down') setMatPageIdx((i) => (i + 1) % matPages.length);
          if (dir === 'up') setMatPageIdx((i) => (i - 1 + matPages.length) % matPages.length);
          return;
        }
        setMatEditing(false);
        setMatEditBuf('');
        setMatCursor((c) => {
          if (dir === 'left') return (c + 3) % 4;
          if (dir === 'right') return (c + 1) % 4;
          return (c + 2) % 4;
        });
        return;
      }

      if (mode === 'VECTOR') {
        if (vecPages && vecPages.length > 0) {
          if (dir === 'down') setVecPageIdx((i) => (i + 1) % vecPages.length);
          if (dir === 'up') setVecPageIdx((i) => (i - 1 + vecPages.length) % vecPages.length);
          return;
        }
        setVecEditing(false);
        setVecEditBuf('');
        setVecCursor((c) => {
          if (dir === 'left') return (c + 5) % 6;
          if (dir === 'right') return (c + 1) % 6;
          return (c + 3) % 6;
        });
        return;
      }

      if (mode === 'STATS') {
        if (statPages && statPages.length > 0) {
          if (dir === 'down') setStatPageIdx((i) => (i + 1) % statPages.length);
          if (dir === 'up') setStatPageIdx((i) => (i - 1 + statPages.length) % statPages.length);
          return;
        }
        setStatEditing(false);
        setStatEditBuf('');
        setStatCursor((c) =>
          dir === 'up' ? Math.max(0, c - 1) : dir === 'down' ? Math.min(statRows.length - 1, c + 1) : c
        );
        return;
      }

      if (mode === 'DIST' && distPages && distPages.length > 0) {
        if (dir === 'down') setDistPageIdx((i) => (i + 1) % distPages.length);
        if (dir === 'up') setDistPageIdx((i) => (i - 1 + distPages.length) % distPages.length);
        return;
      }

      if (mode === 'SPREADSHEET') {
        setSheetEditing(false);
        setSheetEditBuf('');
        setSheetCursor((c) => {
          if (dir === 'left') return (c + 11) % 12;
          if (dir === 'right') return (c + 1) % 12;
          if (dir === 'up') return (c + 9) % 12;
          return (c + 3) % 12;
        });
        return;
      }

      if (mode === 'TABLE' && tblStep === 'VIEW') {
        setTblScroll((s) => (dir === 'up' ? Math.max(0, s - 1) : dir === 'down' ? s + 1 : s));
        return;
      }

      if (mode === 'INEQ' && ineqStep === 'GRID') {
        setIneqEditing(false);
        setIneqEditBuf('');
        setIneqCursor((c) => (dir === 'left' ? (c + 2) % 3 : dir === 'right' ? (c + 1) % 3 : c));
        return;
      }

      if (mode === 'RATIO') {
        setRatioEditing(false);
        setRatioEditBuf('');
        setRatioCursor((c) => (dir === 'left' ? (c + 2) % 3 : dir === 'right' ? (c + 1) % 3 : c));
        return;
      }

      if (mode === 'CONST' || mode === 'CONV' || mode === 'RCL' || mode === 'OPTN') {
        setListScroll((s) => (dir === 'up' ? Math.max(0, s - 1) : dir === 'down' ? s + 1 : s));
        return;
      }

      // CALC / COMPLEX recursive AST cursor & replay history
      if (dir === 'left' || dir === 'right') {
        if (justEvaluated) {
          setJustEvaluated(false);
          setCursor(
            dir === 'left'
              ? { parentId: 'ROOT', slot: 'main', index: ast.length }
              : ROOT_CURSOR
          );
          return;
        }
        const nextCur = moveCursor(ast, cursor, dir);
        if (nextCur) setCursor(nextCur);
        return;
      }

      // First try moving vertically inside multi-level AST nodes (fraction / mixed / integral / sum / prod / nthRoot / log)
      const vertCur = moveCursor(ast, cursor, dir);
      if (vertCur) {
        setJustEvaluated(false);
        setCursor(vertCur);
        return;
      }

      // Manual vertical viewport pan when expression exceeds LCD height (supports positive panY for tall exponents)
      if (lcdViewportRef.current && exprInnerRef.current && (mode === 'CALC' || mode === 'COMPLEX')) {
        const safeScale = scale || 1;
        const vpRect = lcdViewportRef.current.getBoundingClientRect();
        const inner = exprInnerRef.current;
        const innerRect = inner.getBoundingClientRect();
        let cTop = innerRect.top;
        let cBottom = innerRect.bottom;
        inner.querySelectorAll('sup, [data-power-exp="true"], .lcd-cursor').forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.width === 0 && r.height === 0) return;
          if (r.top < cTop) cTop = r.top;
          if (r.bottom > cBottom) cBottom = r.bottom;
        });
        const vpH = vpRect.height / safeScale;
        const uTop = (cTop - vpRect.top) / safeScale - pan.y;
        const uBottom = (cBottom - vpRect.top) / safeScale - pan.y;
        const maxPanY = Math.max(0, 8 - uTop);
        const minPanY = Math.min(0, vpH - 6 - uBottom);
        if (maxPanY - minPanY > 1) {
          if (dir === 'up' && pan.y < maxPanY - 1) {
            manualPanRef.current = true;
            setPan((p) => ({ ...p, y: Math.min(maxPanY, p.y + 16) }));
            return;
          }
          if (dir === 'down' && pan.y > minPanY + 1) {
            manualPanRef.current = true;
            setPan((p) => ({ ...p, y: Math.max(minPanY, p.y - 16) }));
            return;
          }
        }
      }

      if (dir === 'up' && mode === 'CALC') {
        if (history.length === 0) return;
        const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        const item = history[nextIdx];
        setHistoryIdx(nextIdx);
        const nodes = stringToNodes(item.expr);
        setAst(nodes);
        setCursor({ parentId: 'ROOT', slot: 'main', index: nodes.length });
        setResultText(item.result);
        setLastValue(item.value);
        setErrorText(null);
        setJustEvaluated(true);
      } else if (dir === 'down' && mode === 'CALC') {
        if (history.length === 0 || historyIdx === -1) return;
        const nextIdx = historyIdx + 1;
        if (nextIdx >= history.length) {
          setHistoryIdx(-1);
          setAst([]);
          setCursor(ROOT_CURSOR);
          setResultText(null);
          setLastExactText(null);
          return;
        }
        const item = history[nextIdx];
        setHistoryIdx(nextIdx);
        const nodes = stringToNodes(item.expr);
        setAst(nodes);
        setCursor({ parentId: 'ROOT', slot: 'main', index: nodes.length });
        setResultText(item.result);
        setLastValue(item.value);
        setErrorText(null);
      }
    },
    [
      ast,
      cursor,
      distPages,
      eqnCells.length,
      eqnDim,
      eqnPages.length,
      eqnStep,
      eqnType,
      errorText,
      history,
      historyIdx,
      ineqStep,
      justEvaluated,
      matPages,
      mode,
      pan.y,
      scale,
      statPages,
      statRows.length,
      tblStep,
      vecPages,
    ]
  );

  // Physical keyboard support
  useEffect(() => {
    if (!open || minimized || mode === 'OFF') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;

      if (/^[0-9.]$/.test(k)) { e.preventDefault(); insertText(k, true); return; }
      if (k === '+') { e.preventDefault(); insertText('+', false); return; }
      if (k === '-') { e.preventDefault(); insertText('−', false); return; }
      if (k === '*') { e.preventDefault(); insertText('×', false); return; }
      if (k === '/') { e.preventDefault(); insertAstFraction(); return; }
      if (k === '^') { e.preventDefault(); insertAstPower(); return; }
      if (k === '(' || k === ')' || k === ',' || k === ':') {
        e.preventDefault();
        insertText(k, k === '(');
        return;
      }
      if (k === 'i' && mode === 'COMPLEX') { e.preventDefault(); insertText('i', true); return; }
      if (['a', 'b', 'c'].includes(k.toLowerCase()) && mode === 'MENU') {
        e.preventDefault();
        insertText(k.toUpperCase(), true);
        return;
      }
      if (k === 'Enter' || k === '=') { e.preventDefault(); handleEvaluate(); return; }
      if (k === 'Backspace') { e.preventDefault(); handleDelete(); return; }
      if (k === 'Escape') { e.preventDefault(); handleClearAC(); return; }
      if (k === 'ArrowLeft') { e.preventDefault(); handleDpad('left'); return; }
      if (k === 'ArrowRight') { e.preventDefault(); handleDpad('right'); return; }
      if (k === 'ArrowUp') { e.preventDefault(); handleDpad('up'); return; }
      if (k === 'ArrowDown') { e.preventDefault(); handleDpad('down'); }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleClearAC, handleDelete, handleDpad, handleEvaluate, insertAstFraction, insertAstPower, insertText, minimized, mode, open]);

  // Dragging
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
      x: Math.max(4, Math.min(window.innerWidth - 120, dragRef.current.origX + dx)),
      y: Math.max(4, Math.min(window.innerHeight - 60, dragRef.current.origY + dy)),
    });
  };
  const onPointerUpHeader = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current) {
      dragRef.current = null;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Precomputed table rows for Mode 9
  const tableRows = useMemo(() => {
    if (mode !== 'TABLE' || tblStep !== 'VIEW') return [];
    const s = Number(tblRange[0]) || 1;
    const e = Number(tblRange[1]) || 5;
    const step = Number(tblRange[2]) || 1;
    const fRes = buildFunctionTable(tblFx || 'x', s, e, step, angleUnit);
    const gRes = tblGx.trim() ? buildFunctionTable(tblGx, s, e, step, angleUnit) : null;
    if (!fRes.ok) return [];
    return fRes.rows.map((r, i) => ({
      x: r.x,
      fx: r.fx,
      gx: gRes?.ok ? gRes.rows[i]?.fx ?? '' : '',
    }));
  }, [angleUnit, mode, tblFx, tblGx, tblRange, tblStep]);

  const evalSheetDisplay = (raw: string, depth = 0): string => {
    if (!raw) return '';
    if (!raw.startsWith('=') || depth > 3) return raw;
    const refExpr = raw.slice(1).toUpperCase().replace(/\b([A-C])([1-4])\b/g, (_, col: string, row: string) => {
      const idx = (Number(row) - 1) * 3 + (col.charCodeAt(0) - 65);
      return evalSheetDisplay(sheetCells[idx] || '0', depth + 1) || '0';
    });
    const res = evaluateExpression(refExpr, { angleUnit, ans, memory, vars });
    return res.ok && res.value !== undefined ? formatCalcNumber(res.value) : 'ERR';
  };

  // Scroll arrows indicator in status bar
  const hasUpArrow =
    (mode === 'EQN' && eqnStep === 'RESULT' && eqnPageIdx > 0) ||
    (mode === 'MATRIX' && matPages !== null && matPageIdx > 0) ||
    (mode === 'VECTOR' && vecPages !== null && vecPageIdx > 0) ||
    (mode === 'STATS' && statPages !== null && statPageIdx > 0) ||
    (mode === 'DIST' && distPages !== null && distPageIdx > 0) ||
    (mode === 'TABLE' && tblStep === 'VIEW' && tblScroll > 0) ||
    (mode === 'CALC' && historyIdx > 0) ||
    ((mode === 'CONST' || mode === 'CONV' || mode === 'RCL' || mode === 'OPTN') && listScroll > 0);

  const hasDownArrow =
    (mode === 'MENU') ||
    (mode === 'EQN' && eqnStep === 'RESULT' && eqnPageIdx < eqnPages.length - 1) ||
    (mode === 'MATRIX' && matPages !== null && matPageIdx < matPages.length - 1) ||
    (mode === 'VECTOR' && vecPages !== null && vecPageIdx < vecPages.length - 1) ||
    (mode === 'STATS' && statPages !== null && statPageIdx < statPages.length - 1) ||
    (mode === 'DIST' && distPages !== null && distPageIdx < distPages.length - 1) ||
    (mode === 'TABLE' && tblStep === 'VIEW' && tblScroll + 3 < tableRows.length) ||
    (mode === 'CALC' && history.length > 0 && historyIdx === -1) ||
    (mode === 'CONST' && listScroll + 4 < SCIENTIFIC_CONSTANTS.length) ||
    (mode === 'CONV' && listScroll + 4 < UNIT_CONVERSIONS.length);

  if (!open) return null;

  if (minimized) {
    return (
      <div
        role="region"
        aria-label="Máy tính khoa học thu gọn"
        style={{
          transform: `translate3d(${Math.max(8, pos.x)}px, ${Math.max(8, Math.min(pos.y, window.innerHeight - 54))}px, 0)`,
        }}
        className="fixed top-0 left-0 z-50 flex items-center gap-2 px-3 h-10 rounded-full bg-[#25282c] text-white border border-[#d5dae0]/40 shadow-xl select-none"
      >
        <div
          onPointerDown={onPointerDownHeader}
          onPointerMove={onPointerMoveHeader}
          onPointerUp={onPointerUpHeader}
          className="flex items-center gap-2 cursor-grab active:cursor-grabbing touch-none pr-1"
        >
          <Calculator className="w-4 h-4 text-[#e0a82e] shrink-0" />
          <span className="text-[11px] font-bold tracking-wider whitespace-nowrap">ONTHI-10</span>
          <span className="font-mono text-[11px] text-[#c4d0bb] tabular-nums max-w-[90px] truncate">
            {mode === 'OFF' ? 'OFF' : errorText ? 'ERR' : resultText ?? ''}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-[10px] font-semibold cursor-pointer"
        >
          Mở
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng máy tính"
          className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-white/15 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  const angleLetter = angleUnit === 'DEG' ? 'D' : angleUnit === 'RAD' ? 'R' : 'G';
  const showComplexSquare = mode === 'COMPLEX' || (mode === 'OPTN' && prevAppMode === 'COMPLEX');

  // Render active LCD content (pure monochrome ClassWiz styling, ZERO web form controls)
  const renderLcdBody = (): ReactNode => {
    if (mode === 'OFF') return null;

    if (mode === 'MENU') {
      const current = MENU_ITEMS[menuIndex];
      const fullTitle = `${current.key}:${current.label}`;
      const titleSizeCls =
        fullTitle.length > 18
          ? 'text-[13px] tracking-[-0.03em]'
          : fullTitle.length > 14
            ? 'text-[15px] tracking-[-0.025em]'
            : 'text-[17px] tracking-[-0.02em]';
      return (
        <div className="flex flex-col h-full justify-between px-[5px] pt-[2px] pb-[2px] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {/* 3 rows × 4 columns bold monochrome icon grid directly under status bar */}
          <div className="grid grid-cols-4 gap-x-[4px] gap-y-[2px] items-center">
            {MENU_ITEMS.map((item, idx) => {
              const active = idx === menuIndex;
              return (
                <div
                  key={item.key}
                  onClick={() => {
                    setMenuIndex(idx);
                    enterAppMode(item.mode);
                  }}
                  role="button"
                  tabIndex={-1}
                  title={`${item.key}:${item.label}`}
                  className={`relative h-[22px] flex items-center justify-center pr-[7px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#141c13] text-[#c4d0bb]'
                      : 'bg-transparent text-[#141c13] border border-[#141c13]/25'
                  }`}
                >
                  <div className="flex items-center justify-center">
                    <ClassWizMenuIcon kind={item.icon} />
                  </div>
                  <span
                    className={`absolute bottom-[0.5px] right-[1.5px] text-[7.5px] font-mono font-bold leading-none ${
                      active ? 'text-[#c4d0bb]' : 'text-[#141c13]'
                    }`}
                  >
                    {item.key}
                  </span>
                </div>
              );
            })}
          </div>
          {/* Bold left-aligned Vietnamese title AT BOTTOM of LCD (fx-580VN X layout) */}
          <div
            className={`${titleSizeCls} font-mono font-bold leading-[1.08] text-[#141c13] pt-[1px] whitespace-nowrap overflow-hidden`}
          >
            {fullTitle}
          </div>
        </div>
      );
    }

    if (mode === 'CALC' || mode === 'COMPLEX') {
      if (errorText) {
        return (
          <div className="flex flex-col justify-between h-full px-[10px] pt-[10px] pb-[10px] font-mono text-[#141c13] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="text-[19px] font-bold leading-none tracking-[-0.02em]">
              {errorText}
            </div>
            <div className="flex flex-col gap-[4px] text-[12px] font-bold leading-none">
              <span>[AC] : Thoát</span>
              <span>[◄][►] : Sửa</span>
            </div>
          </div>
        );
      }

      const isFracResult =
        resultText !== null &&
        (/^(-?)(\d+)\/(\d+)$/.test(resultText) ||
          /^(-?)(\d*)√(\d+)\/(\d+)$/.test(resultText) ||
          /^(-?)(\d+)\s+(\d+)\/(\d+)$/.test(resultText));

      const isMultiPairResult =
        resultText !== null && (resultText.includes('θ=') || resultText.includes('Y='));
      const isRemainderResult = resultText !== null && resultText.includes(', R=');

      return (
        <div className="flex flex-col justify-between h-full px-[7px] pt-[2px] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            ref={lcdViewportRef}
            className="relative flex-1 min-h-[44px] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden flex items-start"
          >
            <div
              ref={exprInnerRef}
              className="inline-flex items-start will-change-transform"
              style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0)` }}
            >
              <NaturalMathExpr
                nodes={ast}
                cursor={cursor}
                showCursor={!justEvaluated && !errorText}
                cursorRef={cursorRef}
              />
            </div>
          </div>
          <div className="flex items-end justify-between gap-2 pb-[6px] shrink-0 overflow-hidden">
            <span className="text-[9.5px] font-mono text-[#141c13]/80 leading-none truncate">
              {toastLine ?? ''}
            </span>
            <div className="text-right leading-none max-w-[248px] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {resultText !== null ? (
                <div
                  className={
                    displayFmt === 'FACT'
                      ? 'text-[17px] font-bold'
                      : isMultiPairResult
                        ? 'text-[14px] font-bold leading-none whitespace-nowrap'
                        : isRemainderResult
                          ? 'text-[21px] font-bold leading-none whitespace-nowrap'
                          : isFracResult
                            ? 'text-[20px] font-bold leading-none'
                            : 'text-[28px] font-bold leading-none'
                  }
                >
                  <NaturalMathResult text={resultText} />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      );
    }

    if (mode === 'EQN') {
      if (eqnStep === 'TYPE') {
        return (
          <div className="px-[8px] pt-[6px] font-mono text-[12px] leading-[1.65] text-[#141c13] font-semibold">
            <div
              className="cursor-pointer hover:bg-[#141c13]/10"
              onClick={() => { setEqnType('SYS'); setEqnStep('DIM'); }}
            >
              1:Hệ phương trình
            </div>
            <div
              className="cursor-pointer hover:bg-[#141c13]/10"
              onClick={() => { setEqnType('POLY'); setEqnStep('DIM'); }}
            >
              2:Phương trình
            </div>
          </div>
        );
      }
      if (eqnStep === 'DIM') {
        return (
          <div className="px-[8px] pt-[6px] font-mono text-[12px] leading-[1.6] text-[#141c13]">
            <div className="font-bold">
              {eqnType === 'SYS' ? 'Số ẩn?' : 'Bậc?'}
            </div>
            <div className="pt-[2px]">
              Chọn 2~4 (phím 2, 3, 4)
            </div>
            <div className="flex gap-3 pt-[4px] font-bold text-[11px]">
              {[2, 3, 4].map((d) => (
                <span
                  key={d}
                  onClick={() => openEqnGrid(eqnType, d)}
                  className="cursor-pointer hover:bg-[#141c13] hover:text-[#c4d0bb] px-1"
                >
                  [{d}]
                </span>
              ))}
            </div>
          </div>
        );
      }
      if (eqnStep === 'GRID') {
        if (eqnType === 'POLY') {
          const labels = eqnDim === 2 ? ['a', 'b', 'c'] : eqnDim === 3 ? ['a', 'b', 'c', 'd'] : ['a', 'b', 'c', 'd', 'e'];
          const header = eqnDim === 2 ? 'ax²+bx+c=0' : eqnDim === 3 ? 'ax³+bx²+cx+d=0' : 'ax⁴+bx³+cx²+dx+e=0';
          return (
            <div className="px-[6px] pt-[4px] pb-[3px] flex flex-col justify-between h-full font-mono text-[#141c13]">
              <div className="text-[10.5px] font-bold tracking-tight">{header}</div>
              <div className="grid border-t border-l border-[#141c13]/70" style={{ gridTemplateColumns: `repeat(${labels.length}, 1fr)` }}>
                {labels.map((lb) => (
                  <div key={lb} className="text-center text-[9.5px] font-bold border-r border-b border-[#141c13]/70 py-[1px] bg-[#141c13]/10">
                    {lb}
                  </div>
                ))}
                {labels.map((_, idx) => {
                  const active = idx === eqnCursor;
                  const val = active && eqnEditing ? eqnEditBuf : eqnCells[idx] ?? '0';
                  return (
                    <div
                      key={idx}
                      onClick={() => { setEqnCursor(idx); setEqnEditing(false); setEqnEditBuf(''); }}
                      className={`text-right text-[11px] font-bold border-r border-b border-[#141c13]/70 px-[3px] py-[4px] cursor-pointer truncate tabular-nums ${
                        active ? 'bg-[#141c13] text-[#c4d0bb]' : ''
                      }`}
                    >
                      {val}
                    </div>
                  );
                })}
              </div>
              <div className="text-[10px] text-right font-bold min-h-[14px]">
                {eqnEditing ? eqnEditBuf : `${labels[eqnCursor]}=${eqnCells[eqnCursor] ?? '0'}`}
              </div>
            </div>
          );
        }
        // SYS grid (dim × (dim+1))
        const cols = eqnDim + 1;
        const colNames = eqnDim === 2 ? ['x', 'y', '='] : eqnDim === 3 ? ['x', 'y', 'z', '='] : ['x', 'y', 'z', 't', '='];
        const curRow = Math.floor(eqnCursor / cols);
        const startRow = Math.max(0, curRow - 1);
        const visibleRows = Math.min(2, eqnDim);
        return (
          <div className="px-[5px] pt-[3px] pb-[2px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="grid border-t border-l border-[#141c13]/70" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
              {colNames.map((cn, ci) => (
                <div key={ci} className="text-center text-[9px] font-bold border-r border-b border-[#141c13]/70 bg-[#141c13]/10">
                  {cn}
                </div>
              ))}
              {Array.from({ length: visibleRows }).map((_, vr) => {
                const r = startRow + vr;
                return Array.from({ length: cols }).map((__, c) => {
                  const idx = r * cols + c;
                  const active = idx === eqnCursor;
                  const val = active && eqnEditing ? eqnEditBuf : eqnCells[idx] ?? '0';
                  return (
                    <div
                      key={idx}
                      onClick={() => { setEqnCursor(idx); setEqnEditing(false); setEqnEditBuf(''); }}
                      className={`text-right text-[10px] font-bold border-r border-b border-[#141c13]/70 px-[2px] py-[3px] truncate tabular-nums cursor-pointer ${
                        active ? 'bg-[#141c13] text-[#c4d0bb]' : ''
                      }`}
                    >
                      {val}
                    </div>
                  );
                });
              })}
            </div>
            <div className="text-[9.5px] flex justify-between font-bold leading-none">
              <span>R{curRow + 1}C{(eqnCursor % cols) + 1}</span>
              <span>{eqnEditing ? eqnEditBuf : eqnCells[eqnCursor] ?? '0'}</span>
            </div>
          </div>
        );
      }
      // RESULT page — single value per screen, ▲▼ flips pages
      const page = eqnPages[eqnPageIdx];
      const eqnIsFrac =
        !!page &&
        (/^(-?)(\d+)\/(\d+)$/.test(page.value) ||
          /^(-?)(\d*)√(\d+)\/(\d+)$/.test(page.value) ||
          /^(-?)(\d+)\s+(\d+)\/(\d+)$/.test(page.value));
      return (
        <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13] overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="text-[14px] font-bold leading-none">{page?.label ?? ''}</div>
          <div
            className={`text-right font-bold leading-none tabular-nums overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
              eqnIsFrac ? 'text-[20px]' : 'text-[28px]'
            }`}
          >
            {page ? <NaturalMathResult text={page.value} /> : ''}
          </div>
        </div>
      );
    }

    if (mode === 'INEQ') {
      if (ineqStep === 'SIGN') {
        return (
          <div className="px-[7px] pt-[3px] font-mono text-[10.5px] leading-[1.48] font-semibold text-[#141c13]">
            <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('1')}>1:ax²+bx+c&gt;0</div>
            <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('2')}>2:ax²+bx+c&lt;0</div>
            <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('3')}>3:ax²+bx+c≥0</div>
            <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('4')}>4:ax²+bx+c≤0</div>
          </div>
        );
      }
      if (ineqStep === 'GRID') {
        const sym = ineqOp === '>=' ? '≥' : ineqOp === '<=' ? '≤' : ineqOp;
        return (
          <div className="px-[6px] pt-[4px] pb-[3px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="text-[10.5px] font-bold">ax²+bx+c{sym}0</div>
            <div className="grid grid-cols-3 border-t border-l border-[#141c13]/70">
              {['a', 'b', 'c'].map((lb) => (
                <div key={lb} className="text-center text-[9.5px] font-bold border-r border-b border-[#141c13]/70 bg-[#141c13]/10">{lb}</div>
              ))}
              {[0, 1, 2].map((idx) => {
                const active = idx === ineqCursor;
                return (
                  <div
                    key={idx}
                    onClick={() => { setIneqCursor(idx); setIneqEditing(false); setIneqEditBuf(''); }}
                    className={`text-right text-[11px] font-bold border-r border-b border-[#141c13]/70 px-[3px] py-[4px] tabular-nums cursor-pointer ${
                      active ? 'bg-[#141c13] text-[#c4d0bb]' : ''
                    }`}
                  >
                    {active && ineqEditing ? ineqEditBuf : ineqCells[idx]}
                  </div>
                );
              })}
            </div>
            <div className="text-[9.5px] text-right font-bold">{ineqEditing ? ineqEditBuf : ''}</div>
          </div>
        );
      }
      return (
        <div className="px-[8px] pt-[8px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="text-[10px] font-bold">Nghiệm:</div>
          <div className="text-right text-[14px] font-bold leading-snug">{ineqResult}</div>
        </div>
      );
    }

    if (mode === 'RATIO') {
      return (
        <div className="px-[6px] pt-[4px] pb-[4px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="text-[11px] font-bold">a : b = X : d</div>
          {ratioResult === null ? (
            <div className="grid grid-cols-3 border-t border-l border-[#141c13]/70">
              {['a', 'b', 'd'].map((lb) => (
                <div key={lb} className="text-center text-[9.5px] font-bold border-r border-b border-[#141c13]/70 bg-[#141c13]/10">{lb}</div>
              ))}
              {[0, 1, 2].map((idx) => {
                const active = idx === ratioCursor;
                return (
                  <div
                    key={idx}
                    onClick={() => { setRatioCursor(idx); setRatioEditing(false); setRatioEditBuf(''); }}
                    className={`text-right text-[11px] font-bold border-r border-b border-[#141c13]/70 px-[3px] py-[4px] tabular-nums cursor-pointer ${
                      active ? 'bg-[#141c13] text-[#c4d0bb]' : ''
                    }`}
                  >
                    {active && ratioEditing ? ratioEditBuf : ratioCells[idx]}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col justify-between flex-1 pt-2">
              <span className="text-[12px] font-bold">X=</span>
              <span className="text-right text-[23px] font-bold leading-none tabular-nums">{ratioResult}</span>
            </div>
          )}
          <div className="h-[10px]" />
        </div>
      );
    }

    if (mode === 'BASE') {
      return (
        <div className="px-[7px] pt-[4px] pb-[5px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="flex justify-between text-[9.5px] font-bold">
            <span>{baseMode}</span>
            <span className="opacity-70">x²:D x^□:H log:B ln:O</span>
          </div>
          <div className="text-[14px] font-bold truncate">{baseExpr || '0'}</div>
          <div className="text-right text-[20px] font-bold leading-none tabular-nums truncate">
            {baseResult ?? ''}
          </div>
        </div>
      );
    }

    if (mode === 'MATRIX') {
      if (matPages) {
        const p = matPages[matPageIdx];
        return (
          <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="text-[12px] font-bold">{p.label}</div>
            <div className="text-right text-[18px] font-bold leading-tight break-all">{p.value}</div>
          </div>
        );
      }
      return (
        <div className="px-[8px] pt-[4px] pb-[3px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="text-[10px] font-bold">MatA (2×2)</div>
          <div className="grid grid-cols-2 border-t border-l border-[#141c13]/70 w-[160px] mx-auto">
            {matCells.map((val, idx) => {
              const active = idx === matCursor;
              return (
                <div
                  key={idx}
                  onClick={() => { setMatCursor(idx); setMatEditing(false); setMatEditBuf(''); }}
                  className={`text-right text-[12px] font-bold border-r border-b border-[#141c13]/70 px-[5px] py-[4px] tabular-nums cursor-pointer ${
                    active ? 'bg-[#141c13] text-[#c4d0bb]' : ''
                  }`}
                >
                  {active && matEditing ? matEditBuf : val}
                </div>
              );
            })}
          </div>
          <div className="text-[9.5px] text-right font-bold">{matEditing ? matEditBuf : 'Bấm = để tính'}</div>
        </div>
      );
    }

    if (mode === 'VECTOR') {
      if (vecPages) {
        const p = vecPages[vecPageIdx];
        return (
          <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="text-[12px] font-bold">{p.label}</div>
            <div className="text-right text-[20px] font-bold leading-none tabular-nums">{p.value}</div>
          </div>
        );
      }
      return (
        <div className="px-[6px] pt-[3px] pb-[2px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="grid grid-cols-4 border-t border-l border-[#141c13]/70 text-[10px]">
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 font-bold text-center">Vct</div>
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 font-bold text-center">x</div>
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 font-bold text-center">y</div>
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 font-bold text-center">z</div>
            <div className="border-r border-b border-[#141c13]/70 font-bold text-center py-[3px]">u</div>
            {[0, 1, 2].map((idx) => (
              <div key={idx} className={`border-r border-b border-[#141c13]/70 text-right px-1 py-[3px] font-bold tabular-nums ${idx === vecCursor ? 'bg-[#141c13] text-[#c4d0bb]' : ''}`}>
                {idx === vecCursor && vecEditing ? vecEditBuf : vecCells[idx]}
              </div>
            ))}
            <div className="border-r border-b border-[#141c13]/70 font-bold text-center py-[3px]">v</div>
            {[3, 4, 5].map((idx) => (
              <div key={idx} className={`border-r border-b border-[#141c13]/70 text-right px-1 py-[3px] font-bold tabular-nums ${idx === vecCursor ? 'bg-[#141c13] text-[#c4d0bb]' : ''}`}>
                {idx === vecCursor && vecEditing ? vecEditBuf : vecCells[idx]}
              </div>
            ))}
          </div>
          <div className="text-[9.5px] text-right font-bold">{vecEditing ? vecEditBuf : 'Bấm = để tính'}</div>
        </div>
      );
    }

    if (mode === 'STATS') {
      if (statPages) {
        const p = statPages[statPageIdx];
        return (
          <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="text-[13px] font-bold">{p.label}</div>
            <div className="text-right text-[23px] font-bold leading-none tabular-nums">{p.value}</div>
          </div>
        );
      }
      const start = Math.max(0, statCursor - 2);
      return (
        <div className="px-[7px] pt-[3px] font-mono text-[10.5px] text-[#141c13] h-full flex flex-col justify-between">
          <div className="grid grid-cols-[24px_1fr] border-t border-l border-[#141c13]/70">
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">#</div>
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">x</div>
            {statRows.slice(start, start + 3).map((val, i) => {
              const rIdx = start + i;
              const active = rIdx === statCursor;
              return (
                <div key={rIdx} className="contents">
                  <div className="border-r border-b border-[#141c13]/70 text-center font-bold">{rIdx + 1}</div>
                  <div className={`border-r border-b border-[#141c13]/70 text-right px-1.5 font-bold tabular-nums ${active ? 'bg-[#141c13] text-[#c4d0bb]' : ''}`}>
                    {active && statEditing ? statEditBuf : val}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-[9px] text-right font-bold">Bấm = sau khi nhập</div>
        </div>
      );
    }

    if (mode === 'DIST') {
      if (distPages) {
        const p = distPages[distPageIdx];
        return (
          <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="text-[12px] font-bold">{p.label}</div>
            <div className="text-right text-[22px] font-bold leading-none tabular-nums">{p.value}</div>
          </div>
        );
      }
      return (
        <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="text-[11px] font-bold">Normal CD · Nhập z:</div>
          <div className="text-right text-[20px] font-bold leading-none tabular-nums">{distBuf || '0'}</div>
        </div>
      );
    }

    if (mode === 'SPREADSHEET') {
      const curRow = Math.floor(sheetCursor / 3);
      const startRow = Math.max(0, Math.min(1, curRow - 1));
      return (
        <div className="px-[5px] pt-[2px] font-mono text-[9.5px] text-[#141c13] flex flex-col justify-between h-full">
          <div className="grid grid-cols-[18px_1fr_1fr_1fr] border-t border-l border-[#141c13]/70">
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10" />
            {['A', 'B', 'C'].map((c) => (
              <div key={c} className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">{c}</div>
            ))}
            {[0, 1, 2].map((vr) => {
              const r = startRow + vr;
              return (
                <div key={r} className="contents">
                  <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">{r + 1}</div>
                  {[0, 1, 2].map((c) => {
                    const idx = r * 3 + c;
                    const active = idx === sheetCursor;
                    return (
                      <div key={idx} className={`border-r border-b border-[#141c13]/70 text-right px-1 py-[2px] truncate font-bold tabular-nums ${active ? 'bg-[#141c13] text-[#c4d0bb]' : ''}`}>
                        {active && sheetEditing ? sheetEditBuf : evalSheetDisplay(sheetCells[idx])}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          <div className="text-[9.5px] flex justify-between font-bold leading-none">
            <span>{['A', 'B', 'C'][sheetCursor % 3]}{Math.floor(sheetCursor / 3) + 1}</span>
            <span>{sheetEditing ? sheetEditBuf : sheetCells[sheetCursor]}</span>
          </div>
        </div>
      );
    }

    if (mode === 'TABLE') {
      if (tblStep === 'FX' || tblStep === 'GX') {
        return (
          <div className="px-[7px] pt-[6px] font-mono text-[13px] font-bold text-[#141c13] flex flex-col justify-between h-full">
            <div>{tblStep === 'FX' ? 'f(x)=' : 'g(x)='}</div>
            <div className="text-[16px] pb-[6px] min-h-[26px]">
              <NaturalMathExpr
                nodes={stringToNodes(tblEditBuf)}
                cursor={{ parentId: 'ROOT', slot: 'main', index: tblEditBuf.length }}
                showCursor
              />
            </div>
          </div>
        );
      }
      if (tblStep === 'RANGE') {
        const labels = ['Bắt đầu?', 'Kết thúc?', 'Bước?'];
        return (
          <div className="px-[8px] pt-[6px] pb-[6px] font-mono text-[#141c13] flex flex-col justify-between h-full">
            <div className="text-[12px] font-bold">{labels[tblRangeIdx]}</div>
            <div className="text-right text-[20px] font-bold tabular-nums">{tblEditBuf}</div>
          </div>
        );
      }
      return (
        <div className="px-[5px] pt-[2px] font-mono text-[10px] text-[#141c13] h-full">
          <div className="grid grid-cols-3 border-t border-l border-[#141c13]/70">
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">x</div>
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">f(x)</div>
            <div className="border-r border-b border-[#141c13]/70 bg-[#141c13]/10 text-center font-bold">g(x)</div>
            {tableRows.slice(tblScroll, tblScroll + 3).map((row, i) => (
              <div key={i} className="contents">
                <div className="border-r border-b border-[#141c13]/70 text-right px-1 font-bold tabular-nums">{row.x}</div>
                <div className="border-r border-b border-[#141c13]/70 text-right px-1 font-bold tabular-nums">{row.fx}</div>
                <div className="border-r border-b border-[#141c13]/70 text-right px-1 font-bold tabular-nums">{row.gx}</div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (mode === 'SETUP') {
      return (
        <div className="px-[8px] pt-[4px] font-mono text-[11.5px] leading-[1.55] font-semibold text-[#141c13]">
          <div className="text-[10px] opacity-75">Đơn vị góc:</div>
          {['1:Độ (D)', '2:Radian (R)', '3:Grad (G)'].map((lbl, i) => (
            <div
              key={lbl}
              onClick={() => insertText(String(i + 1))}
              className={`px-1 cursor-pointer ${i === listScroll % 3 ? 'bg-[#141c13] text-[#c4d0bb]' : ''}`}
            >
              {lbl}
            </div>
          ))}
        </div>
      );
    }

    if (mode === 'OPTN') {
      const items =
        prevAppMode === 'COMPLEX'
          ? ['1:Argument', '2:Conjugate', '3:Real Part', '4:Imag Part', '5:►r∠θ', '6:►a+bi']
          : ['1:GCD(', '2:LCM(', '3:nPr(', '4:nCr(', '5:Abs(', '6:FACT', '7:Pol(', '8:Rec('];
      const slice = items.slice(listScroll, listScroll + 4);
      return (
        <div className="px-[8px] pt-[4px] font-mono text-[11px] leading-[1.5] font-semibold text-[#141c13]">
          {slice.map((line, i) => (
            <div key={line} onClick={() => insertText(String(listScroll + i + 1))} className="cursor-pointer hover:bg-[#141c13]/10">
              {line}
            </div>
          ))}
        </div>
      );
    }

    if (mode === 'RCL') {
      const slice = VAR_NAMES.slice(listScroll, listScroll + 4);
      return (
        <div className="px-[8px] pt-[4px] font-mono text-[10.5px] leading-[1.48] font-semibold text-[#141c13]">
          {slice.map((vn, i) => (
            <div
              key={vn}
              onClick={() => insertText(String(listScroll + i + 1))}
              className="flex justify-between cursor-pointer hover:bg-[#141c13]/10"
            >
              <span>{listScroll + i + 1}:{vn}=</span>
              <span className="tabular-nums">{formatCalcNumber(vars[vn])}</span>
            </div>
          ))}
        </div>
      );
    }

    if (mode === 'CONST') {
      const slice = SCIENTIFIC_CONSTANTS.slice(listScroll, listScroll + 4);
      return (
        <div className="px-[8px] pt-[4px] font-mono text-[10.5px] leading-[1.48] font-semibold text-[#141c13]">
          {slice.map((c, i) => (
            <div
              key={c.symbol}
              onClick={() => insertText(String(listScroll + i + 1))}
              className="flex justify-between cursor-pointer hover:bg-[#141c13]/10"
            >
              <span>{listScroll + i + 1}:{c.symbol}</span>
              <span className="truncate ml-2">{c.name}</span>
            </div>
          ))}
        </div>
      );
    }

    if (mode === 'CONV') {
      const slice = UNIT_CONVERSIONS.slice(listScroll, listScroll + 4);
      return (
        <div className="px-[8px] pt-[4px] font-mono text-[10.5px] leading-[1.48] font-semibold text-[#141c13]">
          {slice.map((cv, i) => (
            <div
              key={cv.label}
              onClick={() => insertText(String(listScroll + i + 1))}
              className="cursor-pointer hover:bg-[#141c13]/10"
            >
              {listScroll + i + 1}:{cv.label}
            </div>
          ))}
        </div>
      );
    }

    if (mode === 'RESET') {
      return (
        <div className="px-[8px] pt-[4px] font-mono text-[11px] leading-[1.55] font-semibold text-[#141c13]">
          <div className="font-bold">Reset?</div>
          <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('1')}>1:Bộ nhớ biến</div>
          <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('2')}>2:Lịch sử</div>
          <div className="cursor-pointer hover:bg-[#141c13]/10" onClick={() => insertText('3')}>3:Khởi tạo tất cả</div>
        </div>
      );
    }

    if (mode === 'INT') {
      if (intStep === 'RES') {
        return (
          <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
            <div className="text-[11px] font-bold">∫({intFx})dx</div>
            <div className="text-right text-[22px] font-bold tabular-nums">{intOut}</div>
          </div>
        );
      }
      return (
        <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="text-[11px] font-bold">
            {intStep === 'FX' ? '∫ f(x)dx · Nhập f(x):' : intStep === 'A' ? 'Cận dưới a:' : 'Cận trên b:'}
          </div>
          <div className="text-right text-[18px] font-bold truncate">
            {intStep === 'FX' ? intFx || 'x' : intStep === 'A' ? intA || '0' : intB || '1'}
          </div>
        </div>
      );
    }

    // DERIV
    if (derivStep === 'RES') {
      return (
        <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
          <div className="text-[11px] font-bold">d/dx({derivFx})|{derivX0}</div>
          <div className="text-right text-[22px] font-bold tabular-nums">{derivOut}</div>
        </div>
      );
    }
    return (
      <div className="px-[8px] pt-[6px] pb-[6px] flex flex-col justify-between h-full font-mono text-[#141c13]">
        <div className="text-[11px] font-bold">{derivStep === 'FX' ? 'd/dx · Nhập f(x):' : 'Tại x='}</div>
        <div className="text-right text-[18px] font-bold truncate">
          {derivStep === 'FX' ? derivFx || 'x^2' : derivX0 || '0'}
        </div>
      </div>
    );
  };

  return (
    <div
      role="dialog"
      aria-label="Máy tính khoa học ONTHI-10 Scientific 580"
      style={{
        width: CHASSIS_W,
        height: CHASSIS_H,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
        transformOrigin: 'top left',
      }}
      className="fixed top-0 left-0 z-50 select-none will-change-transform rounded-[30px] p-[4px] shadow-[0_28px_64px_rgba(0,0,0,0.58),0_6px_16px_rgba(0,0,0,0.35)]"
    >
      {/* Thin white/silver outer chassis rim wrapping the entire body like authentic fx-580VN X */}
      <div
        className="relative w-full h-full rounded-[27px] overflow-hidden flex flex-col"
        style={{
          background: 'linear-gradient(180deg, #eff2f5 0%, #d4dae1 18%, #e4e8ed 50%, #c8cfd7 88%, #eef1f5 100%)',
          padding: '2.5px',
        }}
      >
        <div className="relative w-full h-full rounded-[24.5px] overflow-hidden flex flex-col bg-[#16181b]">
          {/* ================= UPPER ZONE: Brushed Dark Gray Metallic Faceplate (#25282c) ================= */}
          <div
            className="relative px-[16px] pt-[10px] pb-[8px] shrink-0 select-none"
            style={{
              backgroundColor: '#25282c',
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, #2e3237 0%, #25282c 55%, #1e2125 100%)',
            }}
          >
            {/* Dedicated DRAG HANDLE Strip: ONLY this top title bar moves the calculator */}
            <div
              onPointerDown={onPointerDownHeader}
              onPointerMove={onPointerMoveHeader}
              onPointerUp={onPointerUpHeader}
              onPointerCancel={onPointerUpHeader}
              className="flex items-center justify-between px-[4px] pb-[6px] mb-[2px] cursor-grab active:cursor-grabbing touch-none select-none"
              title="Kéo để di chuyển máy tính"
            >
              <span className="text-[15px] font-extrabold tracking-[0.05em] text-[#f8fafc] leading-none pointer-events-none">
                ONTHI-10
              </span>
              <div className="flex items-center gap-1 opacity-55 hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="Thu gọn máy tính"
                  title="Thu gọn"
                  className="w-[18px] h-[16px] rounded-full bg-black/55 hover:bg-black text-white/90 inline-flex items-center justify-center cursor-pointer touch-manipulation select-none"
                >
                  <Minus className="w-2.5 h-2.5 pointer-events-none" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Đóng máy tính (Alt+C)"
                  title="Đóng (Alt+C)"
                  className="w-[18px] h-[16px] rounded-full bg-black/55 hover:bg-rose-600 text-white/90 inline-flex items-center justify-center cursor-pointer touch-manipulation select-none"
                >
                  <X className="w-2.5 h-2.5 pointer-events-none" />
                </button>
              </div>
              <span className="text-[9.5px] font-semibold tracking-[0.07em] text-[#e2e8f0] leading-none pointer-events-none">
                SCIENTIFIC 580
              </span>
            </div>

            {/* CLASSWIZ centered above screen bezel */}
            <div className="text-center mb-[4px] leading-none pointer-events-none select-none">
              <span
                className="text-[10px] font-semibold tracking-[0.28em] uppercase"
                style={{ color: '#c48f8e' }}
              >
                CLASSWIZ
              </span>
            </div>

            {/* Glossy Black Bezel + High-Contrast ClassWiz LCD (#c4d0bb, ~112px tall) */}
            <div className="rounded-[10px] bg-gradient-to-b from-[#060708] via-[#0e1013] to-[#050607] p-[6px] shadow-[inset_0_2px_4px_rgba(255,255,255,0.08),0_2px_6px_rgba(0,0,0,0.65)] border border-white/10">
              <div
                className="relative w-full h-[112px] rounded-[4px] overflow-hidden flex flex-col"
                style={{
                  backgroundColor: mode === 'OFF' ? '#9fa997' : '#c4d0bb',
                  backgroundImage:
                    mode === 'OFF'
                      ? 'none'
                      : 'linear-gradient(180deg, rgba(20,28,19,0.12) 0%, rgba(196,208,187,0) 14%), radial-gradient(circle at 50% 50%, rgba(255,255,255,0.07), transparent 75%)',
                  boxShadow: 'inset 0 3px 6px rgba(10,16,10,0.28), inset 0 -1px 2px rgba(255,255,255,0.15)',
                }}
              >
                {/* Status Bar: pixel square indicators ONLY — NO MENU/DEG/COMP/COMPLEX/EQN text! */}
                {mode !== 'OFF' && (
                  <div className="h-[13px] px-[5px] pt-[2px] flex items-center justify-between shrink-0 leading-none">
                    {/* Left: [S] [A] [M] [STO] [RCL] */}
                    <div className="flex items-center gap-[3px]">
                      <PixelBadge label="S" active={shift} />
                      <PixelBadge label="A" active={alpha} />
                      <PixelBadge label="M" active={memory !== 0} />
                      <PixelBadge label="STO" active={stoPending} wide />
                      <PixelBadge label="RCL" active={rclActive} wide />
                    </div>
                    {/* Center: black square [i] ONLY in Mode 2 Complex */}
                    <div className="flex items-center justify-center">
                      {showComplexSquare && <PixelBadge label="i" active />}
                    </div>
                    {/* Right: [D]/[R]/[G] and scroll arrows ◄ ▲ ▼ ► */}
                    <div className="flex items-center gap-[2px]">
                      <PixelBadge label={angleLetter} active />
                      <span className="inline-flex items-center gap-[0.5px] text-[6.5px] font-mono font-bold text-[#141c13] justify-end">
                        <span className={lcdArrows.left ? 'opacity-100' : 'opacity-0'}>◄</span>
                        <span className={hasUpArrow || lcdArrows.up ? 'opacity-100' : 'opacity-0'}>▲</span>
                        <span className={hasDownArrow || lcdArrows.down ? 'opacity-100' : 'opacity-0'}>▼</span>
                        <span className={lcdArrows.right ? 'opacity-100' : 'opacity-0'}>►</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* LCD Main Area */}
                <div className="flex-1 min-h-0 overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {renderLcdBody()}
                </div>
              </div>
            </div>

            {/* Authentic Single-Row Navigation Cluster: [SHIFT ALPHA] [4-petal curved D-pad] [MENU/SETUP ON] */}
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-[6px] mt-[8px] mb-[4px]">
              {/* Left Pair: round 3D metallic SHIFT and ALPHA side-by-side */}
              <div className="flex flex-row items-center justify-center gap-[14px]">
                <SilverPillButton
                  legend={<span className="text-[#e0a82e]">SHIFT</span>}
                  active={shift}
                  activeRing="ring-[#e0a82e]/80"
                  ariaLabel="SHIFT"
                  onClick={() => {
                    if (mode === 'OFF') return;
                    setShift((s) => !s);
                    setAlpha(false);
                    setStoPending(false);
                  }}
                />
                <SilverPillButton
                  legend={<span className="text-[#e85370]">ALPHA</span>}
                  active={alpha}
                  activeRing="ring-[#e85370]/80"
                  ariaLabel="ALPHA"
                  onClick={() => {
                    if (mode === 'OFF') return;
                    setAlpha((a) => !a);
                    setShift(false);
                    setStoPending(false);
                  }}
                />
              </div>

              {/* Center: Authentic 4-petal curved trapezoid/shield D-pad */}
              <CurvedDpad onPress={handleDpad} />

              {/* Right Pair: round 3D metallic MENU/SETUP clearly separated from ON */}
              <div className="flex flex-row items-center justify-center gap-[22px]">
                <SilverPillButton
                  legend={
                    <span className="inline-flex items-baseline gap-[2px]">
                      <span className="text-[#ffffff]">MENU</span>
                      <span className="text-[6px] text-[#e0a82e]">SETUP</span>
                    </span>
                  }
                  ariaLabel="MENU / SETUP"
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (shift) {
                      clearModifiers();
                      setListScroll(angleUnit === 'DEG' ? 0 : angleUnit === 'RAD' ? 1 : 2);
                      setMode('SETUP');
                      return;
                    }
                    setMode((m) => (m === 'MENU' ? prevAppMode : 'MENU'));
                  }}
                />
                <SilverPillButton
                  legend={<span className="text-[#f1f5f9]">ON</span>}
                  ariaLabel="ON"
                  onClick={() => {
                    enterAppMode('CALC');
                  }}
                />
              </div>
            </div>
          </div>

          {/* ================= THIN SILVER HORIZONTAL DIVIDER LINE ================= */}
          <div
            className="h-[1.5px] w-full shrink-0"
            style={{
              background: 'linear-gradient(90deg, #4b5563 0%, #d1d5db 15%, #f8fafc 50%, #d1d5db 85%, #4b5563 100%)',
            }}
          />

          {/* ================= LOWER ZONE: Matte Black 3D Micro-Hexagon Weave Keypad (#16181b) ================= */}
          <div
            className="flex-1 px-[14px] pt-[10px] pb-[12px] flex flex-col justify-between select-none"
            style={{
              backgroundColor: '#16181b',
              backgroundImage: `
                radial-gradient(circle at 25% 25%, rgba(255,255,255,0.035) 1px, transparent 1.2px),
                radial-gradient(circle at 75% 75%, rgba(255,255,255,0.035) 1px, transparent 1.2px),
                linear-gradient(120deg, rgba(255,255,255,0.015) 25%, transparent 25%),
                linear-gradient(240deg, rgba(0,0,0,0.22) 25%, transparent 25%)
              `,
              backgroundSize: '8px 8px, 8px 8px, 8px 8px, 8px 8px',
            }}
          >
            {/* 4 Upper Rows — 22 Scientific Matte-Black Keys */}
            <div className="space-y-[8px]">
              {/* Row 1: OPTN | CALC | [D-pad space] | ∫dx | x */}
              <div className="grid grid-cols-6 gap-[5px] items-end">
                <SciKey
                  label="OPTN"
                  compactLabel
                  shiftLabel="QR"
                  shiftActive={shift}
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (shift) { clearModifiers(); flashNote('QR: onthi10'); return; }
                    setListScroll(0);
                    setMode('OPTN');
                  }}
                />
                <SciKey
                  label="CALC"
                  compactLabel
                  shiftLabel="SOLVE"
                  alphaLabel="="
                  shiftActive={shift}
                  alphaActive={alpha}
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (alpha) { insertText('=', false); return; }
                    if (shift) {
                      clearModifiers();
                      const raw = astToExpression(ast).trim();
                      if (!raw) return;
                      const solved = solveEquationNumerical(raw, vars.x || 1, angleUnit);
                      if (solved.ok && solved.value !== undefined) {
                        setResultText(`x=${formatCalcNumber(solved.value)}`);
                        setVars((v) => ({ ...v, x: solved.value! }));
                        setJustEvaluated(true);
                      } else {
                        setErrorText("Can't Solve");
                      }
                      return;
                    }
                    handleEvaluate();
                  }}
                />
                <div className="col-span-2" aria-hidden="true" />
                <SciKey
                  label={<KeyIntegral />}
                  shiftLabel="d/dx"
                  alphaLabel=":"
                  legendLarge
                  shiftActive={shift}
                  alphaActive={alpha}
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (alpha) { insertText(':', false); return; }
                    if (shift) { enterAppMode('DERIV'); return; }
                    insertAstContainer('integral', true);
                  }}
                />
                <SciKey
                  label={
                    <span
                      style={{
                        fontFamily: "'Times New Roman', serif",
                        fontStyle: 'italic',
                        fontSize: '18px',
                        fontWeight: 'bold',
                      }}
                    >
                      x
                    </span>
                  }
                  shiftLabel="∑("
                  alphaLabel="∏("
                  legendLarge
                  shiftActive={shift}
                  alphaActive={alpha}
                  onClick={() => {
                    if (shift) { insertAstContainer('sum', true); return; }
                    if (alpha) { insertAstContainer('prod', true); return; }
                    insertText('x', true);
                  }}
                />
              </div>

              {/* Row 2: □/□ | √□ | x² (DEC) | x^□ (HEX) | log_□□ (BIN) | ln (OCT) */}
              <div className="grid grid-cols-6 gap-[5px] items-end">
                <SciKey
                  label={<KeyFraction />}
                  shiftLabel={<LegendMixedFraction />}
                  alphaLabel={<span className="text-[8.5px] font-bold leading-none">÷R</span>}
                  shiftActive={shift}
                  alphaActive={alpha}
                  onClick={() => {
                    if (shift) { insertAstContainer('mixedFraction', true); return; }
                    if (alpha) { insertText('÷R', false); return; }
                    insertAstFraction();
                  }}
                />
                <SciKey
                  label={<KeySqrt />}
                  shiftLabel={<LegendCubeRootBox />}
                  alphaLabel={<LegendRecurringBox />}
                  shiftActive={shift}
                  alphaActive={alpha}
                  onClick={() => {
                    if (alpha) { insertAstContainer('recurring', false); return; }
                    insertAstContainer(shift ? 'cbrt' : 'sqrt', true);
                  }}
                />
                <SciKey
                  label={
                    <span className="font-serif text-[15px] leading-none font-bold">
                      <span className="italic">x</span>
                      <sup className="text-[10px]">2</sup>
                    </span>
                  }
                  shiftLabel={<span className="text-[9.5px] leading-none">x³</span>}
                  blueLabel="DEC"
                  shiftActive={shift}
                  onClick={() => {
                    if (mode === 'BASE') { setBaseMode('DEC'); setBaseResult(null); return; }
                    insertAstPrefilledPower(shift ? '3' : '2');
                  }}
                />
                <SciKey
                  label={<KeyPowerBox />}
                  shiftLabel={<LegendNthRootBox />}
                  blueLabel="HEX"
                  shiftActive={shift}
                  onClick={() => {
                    if (mode === 'BASE') { setBaseMode('HEX'); setBaseResult(null); return; }
                    if (shift) insertAstContainer('nthRoot', true);
                    else insertAstPower();
                  }}
                />
                <SciKey
                  label={<KeyLogBase />}
                  shiftLabel={<LegendPower10Box />}
                  blueLabel="BIN"
                  shiftActive={shift}
                  onClick={() => {
                    if (mode === 'BASE') { setBaseMode('BIN'); setBaseResult(null); return; }
                    if (shift) insertAstBasePower('10');
                    else insertAstContainer('log', true);
                  }}
                />
                <SciKey
                  label="ln"
                  shiftLabel={<LegendPowerEBox />}
                  blueLabel="OCT"
                  shiftActive={shift}
                  onClick={() => {
                    if (mode === 'BASE') { setBaseMode('OCT'); setBaseResult(null); return; }
                    if (shift) insertAstBasePower('e');
                    else insertText('ln(', true);
                  }}
                />
              </div>

              {/* Row 3: (-) | ° ' " | x⁻¹ | sin | cos | tan */}
              <div className="grid grid-cols-6 gap-[5px] items-end">
                <SciKey
                  label="(−)"
                  shiftLabel={<LegendAngle />}
                  shiftPurple
                  alphaLabel="A"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={() =>
                    handleVarKey('A', () => insertText(shift ? '∠' : '-', !shift))
                  }
                />
                <SciKey
                  label={`° ' "`}
                  compactLabel
                  shiftLabel="FACT"
                  alphaLabel="B"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={handleDMSOrFact}
                />
                <SciKey
                  label={
                    <span className="font-serif text-[14.5px] leading-none font-bold">
                      <span className="italic">x</span>
                      <sup className="text-[9.5px]">−1</sup>
                    </span>
                  }
                  shiftLabel="x!"
                  alphaLabel="C"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={() =>
                    handleVarKey('C', () =>
                      shift ? insertText('!', false) : insertAstPrefilledPower('-1')
                    )
                  }
                />
                <SciKey
                  label="sin"
                  shiftLabel="sin⁻¹"
                  alphaLabel="D"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={() =>
                    handleVarKey('D', () => insertText(shift ? 'asin(' : 'sin(', true))
                  }
                />
                <SciKey
                  label="cos"
                  shiftLabel="cos⁻¹"
                  alphaLabel="E"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={() =>
                    handleVarKey('E', () => insertText(shift ? 'acos(' : 'cos(', true))
                  }
                />
                <SciKey
                  label="tan"
                  shiftLabel="tan⁻¹"
                  alphaLabel="F"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={() =>
                    handleVarKey('F', () => insertText(shift ? 'atan(' : 'tan(', true))
                  }
                />
              </div>

              {/* Row 4: STO | ENG | ( | ) | S⇔D | M+ */}
              <div className="grid grid-cols-6 gap-[5px] items-end">
                <SciKey
                  label="STO"
                  compactLabel
                  shiftLabel="RECALL"
                  shiftActive={shift}
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (shift) {
                      clearModifiers();
                      setRclActive(true);
                      setListScroll(0);
                      setMode('RCL');
                      return;
                    }
                    setStoPending((p) => !p);
                    setShift(false);
                    setAlpha(false);
                  }}
                />
                <SciKey
                  label="ENG"
                  compactLabel
                  shiftLabel="←"
                  alphaLabel="i"
                  alphaPurple
                  shiftActive={shift}
                  alphaActive={alpha}
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (mode === 'COMPLEX' || alpha) {
                      clearModifiers();
                      insertText('i', true);
                      return;
                    }
                    if (mode === 'CALC' && resultText !== null && !errorText) {
                      if (displayFmt === 'ENG') {
                        setDisplayFmt('DEC');
                        setResultText(formatCalcNumber(lastValue));
                      } else {
                        setDisplayFmt('ENG');
                        setResultText(formatENG(lastValue));
                      }
                    }
                  }}
                />
                <SciKey
                  label="("
                  shiftLabel="Abs"
                  shiftActive={shift}
                  onClick={() =>
                    shift ? insertAstContainer('abs', true) : insertText('(', true)
                  }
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
                  compactLabel
                  shiftLabel="a b/c⇔d/c"
                  alphaLabel="y"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={handleToggleSD}
                />
                <SciKey
                  label="M+"
                  compactLabel
                  shiftLabel="M−"
                  alphaLabel="M"
                  shiftActive={shift}
                  alphaActive={alpha}
                  stoHighlight={stoPending}
                  onClick={() => {
                    if (mode === 'OFF') return;
                    if (stoPending) { storeIntoVar('M'); return; }
                    if (alpha) { insertText('M', true); return; }
                    const rawExpr = astToExpression(ast).trim();
                    const val =
                      rawExpr && !justEvaluated && mode === 'CALC'
                        ? evaluateExpression(rawExpr, { angleUnit, ans, preAns, memory, vars })
                        : { ok: true, value: lastValue };
                    if (val.ok && val.value !== undefined) {
                      setVars((prev) => ({
                        ...prev,
                        M: cleanNumber(shift ? prev.M - val.value! : prev.M + val.value!),
                      }));
                    }
                    clearModifiers();
                  }}
                />
              </div>
            </div>

            {/* 4 Lower Rows — 20 Sleeker Numeric & Operator Keys (5 cols × 4 rows) */}
            <div className="grid grid-cols-5 gap-x-[6px] gap-y-[9px] pt-[12px]">
              {/* Row 5 */}
              <NumKey
                label="7"
                shiftLabel="CONST"
                shiftActive={shift}
                onClick={() => {
                  if (shift) { clearModifiers(); setListScroll(0); setMode('CONST'); }
                  else insertText('7', true);
                }}
              />
              <NumKey
                label="8"
                shiftLabel="CONV"
                shiftActive={shift}
                onClick={() => {
                  if (shift) { clearModifiers(); setListScroll(0); setMode('CONV'); }
                  else insertText('8', true);
                }}
              />
              <NumKey
                label="9"
                shiftLabel="RESET"
                shiftActive={shift}
                onClick={() => {
                  if (shift) { clearModifiers(); setMode('RESET'); }
                  else insertText('9', true);
                }}
              />
              <NumKey
                label="DEL"
                shiftLabel="INS"
                alphaLabel="UNDO"
                shiftActive={shift}
                alphaActive={alpha}
                variant="blue"
                onClick={handleDelete}
              />
              <NumKey
                label="AC"
                shiftLabel="OFF"
                shiftActive={shift}
                variant="blue"
                onClick={handleClearAC}
              />

              {/* Row 6 */}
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

              {/* Row 7 */}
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
                label="−"
                shiftLabel="Rec"
                alphaLabel="Intg"
                shiftActive={shift}
                alphaActive={alpha}
                variant="op"
                onClick={() =>
                  alpha ? insertText('Intg(', true) : shift ? insertText('Rec(', true) : insertText('-', false)
                }
              />

              {/* Row 8 */}
              <NumKey
                label="0"
                shiftLabel="Rnd"
                shiftActive={shift}
                onClick={() => (shift ? insertText('Rnd(', true) : insertText('0', true))}
              />
              <NumKey
                label="."
                shiftLabel="Ran#"
                alphaLabel="RanInt#"
                shiftActive={shift}
                alphaActive={alpha}
                onClick={() =>
                  alpha ? insertText('RanInt#(', true) : shift ? insertText('Ran#', true) : insertText('.', true)
                }
              />
              <NumKey
                label={
                  <span className="text-[14px] tracking-tight font-bold">
                    ×10<sup className="text-[9.5px]">x</sup>
                  </span>
                }
                shiftLabel="π"
                alphaLabel="e"
                shiftActive={shift}
                alphaActive={alpha}
                onClick={() =>
                  alpha ? insertText('e', true) : shift ? insertText('π', true) : insertText('×10^', false)
                }
              />
              <NumKey
                label={<span className="text-[15px] font-bold tracking-[-0.03em]">Ans</span>}
                shiftLabel="%"
                alphaLabel="PreAns"
                shiftActive={shift}
                alphaActive={alpha}
                onClick={() =>
                  alpha ? insertText('PreAns', true) : shift ? insertText('%', false) : insertText('Ans', true)
                }
              />
              <NumKey
                label="="
                shiftLabel={<LegendApprox />}
                shiftActive={shift}
                variant="op"
                onClick={handleEvaluate}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ====== HELPER COMPONENTS ====== */

function PixelBadge({ label, active, wide = false }: { label: string; active: boolean; wide?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center h-[9.5px] font-mono text-[6.8px] font-bold leading-none rounded-[1px] ${
        wide ? 'px-[2px] min-w-[16px]' : 'w-[9.5px]'
      } ${active ? 'bg-[#141c13] text-[#c4d0bb]' : 'opacity-0 pointer-events-none'}`}
    >
      {label}
    </span>
  );
}

function CurvedDpad({
  onPress,
}: {
  onPress: (dir: 'up' | 'down' | 'left' | 'right') => void;
}) {
  const [hoverDir, setHoverDir] = useState<'up' | 'down' | 'left' | 'right' | null>(null);
  const stop = (e: React.PointerEvent) => e.stopPropagation();

  const fillFor = (dir: 'up' | 'down' | 'left' | 'right') =>
    hoverDir === dir ? 'url(#cwDpadHover)' : 'url(#cwDpadMetal)';

  return (
    <div
      className="relative w-[76px] h-[54px] flex items-center justify-center select-none shrink-0"
      onPointerDown={stop}
    >
      <svg viewBox="0 0 100 72" className="w-full h-full drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]">
        <defs>
          <linearGradient id="cwDpadMetal" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9ca3af" />
            <stop offset="28%" stopColor="#5b626d" />
            <stop offset="68%" stopColor="#2e333a" />
            <stop offset="100%" stopColor="#1b1f24" />
          </linearGradient>
          <linearGradient id="cwDpadHover" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d1d5db" />
            <stop offset="35%" stopColor="#7b8390" />
            <stop offset="100%" stopColor="#373d46" />
          </linearGradient>
          <radialGradient id="cwDpadWell" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#0f1114" />
            <stop offset="100%" stopColor="#1d2126" />
          </radialGradient>
        </defs>

        {/* Outer dark recessed bezel cavity */}
        <path
          d="M50 2 C63 2 92 22 92 36 C92 50 63 70 50 70 C37 70 8 50 8 36 C8 22 37 2 50 2 Z"
          fill="#101215"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />

        {/* TOP petal (▲) */}
        <path
          d="M32 13 Q50 3 68 13 L60 27 Q50 21 40 27 Z"
          fill={fillFor('up')}
          stroke="#111316"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="cursor-pointer touch-manipulation"
          role="button"
          aria-label="Lên"
          onPointerDown={stop}
          onPointerEnter={() => setHoverDir('up')}
          onPointerLeave={() => setHoverDir(null)}
          onClick={() => onPress('up')}
        />

        {/* BOTTOM petal (▼) */}
        <path
          d="M40 45 Q50 51 60 45 L68 59 Q50 69 32 59 Z"
          fill={fillFor('down')}
          stroke="#111316"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="cursor-pointer touch-manipulation"
          role="button"
          aria-label="Xuống"
          onPointerDown={stop}
          onPointerEnter={() => setHoverDir('down')}
          onPointerLeave={() => setHoverDir(null)}
          onClick={() => onPress('down')}
        />

        {/* LEFT petal (◄) */}
        <path
          d="M27 17 L36 30 Q32 36 36 42 L27 55 Q11 45 11 36 Q11 27 27 17 Z"
          fill={fillFor('left')}
          stroke="#111316"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="cursor-pointer touch-manipulation"
          role="button"
          aria-label="Trái"
          onPointerDown={stop}
          onPointerEnter={() => setHoverDir('left')}
          onPointerLeave={() => setHoverDir(null)}
          onClick={() => onPress('left')}
        />

        {/* RIGHT petal (►) */}
        <path
          d="M73 17 Q89 27 89 36 Q89 45 73 55 L64 42 Q68 36 64 30 Z"
          fill={fillFor('right')}
          stroke="#111316"
          strokeWidth="1.2"
          strokeLinejoin="round"
          className="cursor-pointer touch-manipulation"
          role="button"
          aria-label="Phải"
          onPointerDown={stop}
          onPointerEnter={() => setHoverDir('right')}
          onPointerLeave={() => setHoverDir(null)}
          onClick={() => onPress('right')}
        />

        {/* Dark oval center recess */}
        <ellipse cx="50" cy="36" rx="13.5" ry="10.5" fill="url(#cwDpadWell)" />

        {/* Subtle crisp arrow glyphs (non-interactive) */}
        <polygon points="50,10 46.2,17 53.8,17" fill={hoverDir === 'up' ? '#e0a82e' : '#e5e7eb'} className="pointer-events-none" />
        <polygon points="50,62 46.2,55 53.8,55" fill={hoverDir === 'down' ? '#e0a82e' : '#e5e7eb'} className="pointer-events-none" />
        <polygon points="18,36 25,32.2 25,39.8" fill={hoverDir === 'left' ? '#e0a82e' : '#e5e7eb'} className="pointer-events-none" />
        <polygon points="82,36 75,32.2 75,39.8" fill={hoverDir === 'right' ? '#e0a82e' : '#e5e7eb'} className="pointer-events-none" />
      </svg>
    </div>
  );
}

function SilverPillButton({
  legend,
  active = false,
  activeRing = '',
  ariaLabel,
  onClick,
}: {
  legend: ReactNode;
  active?: boolean;
  activeRing?: string;
  ariaLabel: string;
  onClick: () => void;
}) {
  return (
    <div className="flex flex-col items-center gap-[3px] select-none">
      <div className="text-[7px] font-bold tracking-[0.04em] leading-none whitespace-nowrap pointer-events-none">
        {legend}
      </div>
      <button
        type="button"
        onPointerDown={(e) => e.stopPropagation()}
        onClick={onClick}
        aria-label={ariaLabel}
        aria-pressed={active}
        className={`w-[26px] h-[26px] rounded-full cursor-pointer transition-transform active:translate-y-[1px] active:scale-[0.96] touch-manipulation select-none ${
          active ? `ring-2 ${activeRing}` : ''
        }`}
        style={{
          background: active
            ? 'radial-gradient(circle at 32% 28%, #ffffff 0%, #e2e8f0 42%, #94a3b8 85%, #64748b 100%)'
            : 'radial-gradient(circle at 32% 28%, #f8fafc 0%, #cbd5e1 44%, #828e9e 82%, #475569 100%)',
          border: '1px solid rgba(255,255,255,0.68)',
          boxShadow:
            '0 2px 3px rgba(0,0,0,0.75), 0 0 0 1px rgba(0,0,0,0.45), inset 0 1px 1.5px rgba(255,255,255,0.9)',
        }}
      />
    </div>
  );
}

function SciKey({
  label,
  shiftLabel,
  alphaLabel,
  blueLabel,
  legendLarge = false,
  compactLabel = false,
  shiftPurple = false,
  alphaPurple = false,
  shiftActive = false,
  alphaActive = false,
  stoHighlight = false,
  onClick,
}: {
  label: ReactNode;
  shiftLabel?: ReactNode;
  alphaLabel?: ReactNode;
  blueLabel?: string;
  legendLarge?: boolean;
  compactLabel?: boolean;
  shiftPurple?: boolean;
  alphaPurple?: boolean;
  shiftActive?: boolean;
  alphaActive?: boolean;
  stoHighlight?: boolean;
  onClick: () => void;
}) {
  const shiftColor = shiftPurple ? '#d8a7f2' : '#e0a82e';
  const alphaColor = alphaPurple ? '#d8a7f2' : '#e85370';
  const rightLabel = blueLabel ?? alphaLabel;
  const rightColor = blueLabel ? '#38bdf8' : alphaColor;
  const legendSizeCls = legendLarge ? 'text-[9.5px]' : 'text-[7px]';

  return (
    <div className="flex flex-col items-stretch select-none">
      <div className="h-[12px] flex items-end justify-between px-[1px] leading-none mb-[2px] pointer-events-none">
        <span
          className={`inline-flex items-center ${legendSizeCls} font-bold tracking-tight whitespace-nowrap ${
            shiftActive && shiftLabel ? 'brightness-125' : ''
          }`}
          style={{ color: shiftColor }}
        >
          {shiftLabel ?? ''}
        </span>
        {rightLabel && (
          <span
            className={`inline-flex items-center ${blueLabel ? 'text-[9px]' : legendSizeCls} font-bold tracking-tight ml-[1px] shrink-0 whitespace-nowrap ${
              !blueLabel && (alphaActive || stoHighlight) ? 'brightness-125' : ''
            }`}
            style={{ color: rightColor }}
          >
            {rightLabel}
          </span>
        )}
      </div>
      <button
        type="button"
        onClick={onClick}
        className={`w-full h-[28px] px-[2px] py-[1px] rounded-[5px] flex items-center justify-center ${
          compactLabel ? 'text-[11.5px] tracking-[-0.02em]' : 'text-[13.5px]'
        } font-semibold text-[#f8fafc] cursor-pointer active:translate-y-[1.5px] transition-transform whitespace-nowrap touch-manipulation select-none ${
          stoHighlight ? 'ring-1 ring-[#e85370]' : ''
        }`}
        style={{
          background: 'linear-gradient(180deg, #32363c 0%, #23262b 55%, #1a1c20 100%)',
          border: '1px solid rgba(255,255,255,0.1)',
          boxShadow: '0 2.5px 0 #0a0b0d, inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        <span className="pointer-events-none inline-flex items-center justify-center leading-none">
          {label}
        </span>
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
  variant = 'num',
  onClick,
}: {
  label: ReactNode;
  shiftLabel?: ReactNode;
  alphaLabel?: string;
  shiftActive?: boolean;
  alphaActive?: boolean;
  reserveLabel?: boolean;
  variant?: 'num' | 'op' | 'blue';
  onClick: () => void;
}) {
  const isBlue = variant === 'blue';
  const showLegend = Boolean(shiftLabel || alphaLabel || reserveLabel);

  return (
    <div className="flex flex-col items-stretch select-none">
      {showLegend && (
        <div className="h-[11px] flex items-end justify-between px-[1px] leading-none mb-[2px] pointer-events-none">
          <span
            className={`inline-flex items-center text-[6.8px] font-bold tracking-tight whitespace-nowrap ${
              shiftActive && shiftLabel && typeof shiftLabel === 'string' ? 'brightness-110' : ''
            }`}
            style={{ color: '#e0a82e' }}
          >
            {shiftLabel ?? ''}
          </span>
          {alphaLabel && (
            <span
              className={`text-[6.8px] font-bold tracking-tight ml-[2px] shrink-0 ${
                alphaActive ? 'brightness-125' : ''
              }`}
              style={{ color: '#e85370' }}
            >
              {alphaLabel}
            </span>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={onClick}
        className={`w-full h-[34px] px-[2px] py-[1px] rounded-[7px] flex items-center justify-center font-bold cursor-pointer active:translate-y-[1.5px] transition-transform whitespace-nowrap tabular-nums touch-manipulation select-none ${
          isBlue
            ? 'text-[15px] tracking-[-0.02em] text-white'
            : variant === 'op'
              ? 'text-[20px] text-[#111827]'
              : 'text-[19.5px] text-[#111827]'
        }`}
        style={
          isBlue
            ? {
                background: 'linear-gradient(180deg, #3b82f6 0%, #2563eb 55%, #1d4ed8 100%)',
                border: '1px solid rgba(147,197,253,0.45)',
                boxShadow: '0 3px 0 #172554, inset 0 1px 0 rgba(255,255,255,0.28)',
              }
            : {
                background: 'linear-gradient(180deg, #ffffff 0%, #f1f5f9 62%, #d8dee6 100%)',
                border: '1px solid rgba(255,255,255,0.9)',
                boxShadow: '0 3px 0 #5b636e, inset 0 1px 0 rgba(255,255,255,0.95)',
              }
        }
      >
        <span className="pointer-events-none inline-flex items-center justify-center leading-none">
          {label}
        </span>
      </button>
    </div>
  );
}
