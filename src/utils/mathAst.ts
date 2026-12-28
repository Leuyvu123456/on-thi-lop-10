/**
 * Recursive Math AST Engine for ONTHI-10 Scientific 580 (CASIO fx-580VN X Natural Display).
 * Expresses formulas as nested ExprNode trees with a single unique CursorState pointer.
 */

export type ExprSlotName =
  | 'main'
  | 'whole'
  | 'num'
  | 'den'
  | 'body'
  | 'degree'
  | 'exp'
  | 'base'
  | 'lower'
  | 'upper'
  | 'digits';

export type ExprNode =
  | { id: string; type: 'char'; value: string }
  | { id: string; type: 'fraction'; num: ExprNode[]; den: ExprNode[] }
  | { id: string; type: 'mixedFraction'; whole: ExprNode[]; num: ExprNode[]; den: ExprNode[] }
  | { id: string; type: 'sqrt'; body: ExprNode[] }
  | { id: string; type: 'nthRoot'; degree: ExprNode[]; body: ExprNode[] }
  | { id: string; type: 'power'; base: ExprNode[]; exp: ExprNode[] }
  | { id: string; type: 'log'; base: ExprNode[]; body: ExprNode[] }
  | { id: string; type: 'integral'; lower: ExprNode[]; upper: ExprNode[]; body: ExprNode[] }
  | { id: string; type: 'sum'; lower: ExprNode[]; upper: ExprNode[]; body: ExprNode[] }
  | { id: string; type: 'prod'; lower: ExprNode[]; upper: ExprNode[]; body: ExprNode[] }
  | { id: string; type: 'abs'; body: ExprNode[] }
  | { id: string; type: 'recurring'; digits: ExprNode[] };

export interface CursorState {
  parentId: string | 'ROOT';
  slot: ExprSlotName;
  index: number;
}

export const ROOT_CURSOR: CursorState = {
  parentId: 'ROOT',
  slot: 'main',
  index: 0,
};

let idCounter = 1;
export function nextNodeId(): string {
  idCounter += 1;
  return `n${idCounter}`;
}

export function charNode(value: string): ExprNode {
  return { id: nextNodeId(), type: 'char', value };
}

export function stringToNodes(text: string): ExprNode[] {
  return text.split('').map((ch) => charNode(ch));
}

export function getContainerSlots(node: ExprNode): ExprSlotName[] {
  switch (node.type) {
    case 'fraction':
      return ['num', 'den'];
    case 'mixedFraction':
      return ['whole', 'num', 'den'];
    case 'sqrt':
      return ['body'];
    case 'nthRoot':
      return ['degree', 'body'];
    case 'power':
      return ['base', 'exp'];
    case 'log':
      return ['base', 'body'];
    case 'integral':
    case 'sum':
    case 'prod':
      return ['lower', 'upper', 'body'];
    case 'abs':
      return ['body'];
    case 'recurring':
      return ['digits'];
    default:
      return [];
  }
}

export function getSlotArray(node: ExprNode, slot: ExprSlotName): ExprNode[] {
  if (node.type === 'fraction') {
    return slot === 'num' ? node.num : slot === 'den' ? node.den : [];
  }
  if (node.type === 'mixedFraction') {
    if (slot === 'whole') return node.whole;
    if (slot === 'num') return node.num;
    if (slot === 'den') return node.den;
    return [];
  }
  if (node.type === 'sqrt' || node.type === 'abs') {
    return slot === 'body' ? node.body : [];
  }
  if (node.type === 'nthRoot') {
    return slot === 'degree' ? node.degree : slot === 'body' ? node.body : [];
  }
  if (node.type === 'power') {
    return slot === 'base' ? node.base : slot === 'exp' ? node.exp : [];
  }
  if (node.type === 'log') {
    return slot === 'base' ? node.base : slot === 'body' ? node.body : [];
  }
  if (node.type === 'integral' || node.type === 'sum' || node.type === 'prod') {
    if (slot === 'lower') return node.lower;
    if (slot === 'upper') return node.upper;
    if (slot === 'body') return node.body;
    return [];
  }
  if (node.type === 'recurring') {
    return slot === 'digits' ? node.digits : [];
  }
  return [];
}

function setSlotArray(node: ExprNode, slot: ExprSlotName, next: ExprNode[]): ExprNode {
  if (node.type === 'fraction') {
    if (slot === 'num') return { ...node, num: next };
    if (slot === 'den') return { ...node, den: next };
  }
  if (node.type === 'mixedFraction') {
    if (slot === 'whole') return { ...node, whole: next };
    if (slot === 'num') return { ...node, num: next };
    if (slot === 'den') return { ...node, den: next };
  }
  if (node.type === 'sqrt' || node.type === 'abs') {
    if (slot === 'body') return { ...node, body: next };
  }
  if (node.type === 'nthRoot') {
    if (slot === 'degree') return { ...node, degree: next };
    if (slot === 'body') return { ...node, body: next };
  }
  if (node.type === 'power') {
    if (slot === 'base') return { ...node, base: next };
    if (slot === 'exp') return { ...node, exp: next };
  }
  if (node.type === 'log') {
    if (slot === 'base') return { ...node, base: next };
    if (slot === 'body') return { ...node, body: next };
  }
  if (node.type === 'integral' || node.type === 'sum' || node.type === 'prod') {
    if (slot === 'lower') return { ...node, lower: next };
    if (slot === 'upper') return { ...node, upper: next };
    if (slot === 'body') return { ...node, body: next };
  }
  if (node.type === 'recurring') {
    if (slot === 'digits') return { ...node, digits: next };
  }
  return node;
}

export function cloneAst(nodes: ExprNode[]): ExprNode[] {
  return nodes.map((n) => {
    switch (n.type) {
      case 'char':
        return { ...n };
      case 'fraction':
        return { ...n, num: cloneAst(n.num), den: cloneAst(n.den) };
      case 'mixedFraction':
        return {
          ...n,
          whole: cloneAst(n.whole),
          num: cloneAst(n.num),
          den: cloneAst(n.den),
        };
      case 'sqrt':
        return { ...n, body: cloneAst(n.body) };
      case 'nthRoot':
        return { ...n, degree: cloneAst(n.degree), body: cloneAst(n.body) };
      case 'power':
        return { ...n, base: cloneAst(n.base), exp: cloneAst(n.exp) };
      case 'log':
        return { ...n, base: cloneAst(n.base), body: cloneAst(n.body) };
      case 'integral':
      case 'sum':
      case 'prod':
        return {
          ...n,
          lower: cloneAst(n.lower),
          upper: cloneAst(n.upper),
          body: cloneAst(n.body),
        };
      case 'abs':
        return { ...n, body: cloneAst(n.body) };
      case 'recurring':
        return { ...n, digits: cloneAst(n.digits) };
    }
  });
}

/** Update the array at a given (parentId, slot) immutably */
function updateSlot(
  nodes: ExprNode[],
  parentId: string | 'ROOT',
  slot: ExprSlotName,
  updater: (arr: ExprNode[]) => ExprNode[]
): ExprNode[] {
  if (parentId === 'ROOT') {
    return updater(nodes);
  }
  return nodes.map((n) => {
    if (n.id === parentId) {
      return setSlotArray(n, slot, updater(getSlotArray(n, slot)));
    }
    const slots = getContainerSlots(n);
    if (slots.length === 0) return n;
    let cur = n;
    let changed = false;
    for (const s of slots) {
      const child = getSlotArray(cur, s);
      const nextChild = updateSlot(child, parentId, slot, updater);
      if (nextChild !== child) {
        cur = setSlotArray(cur, s, nextChild);
        changed = true;
      }
    }
    return changed ? cur : n;
  });
}

/** Find array at (parentId, slot) */
export function findSlotArray(
  nodes: ExprNode[],
  parentId: string | 'ROOT',
  slot: ExprSlotName
): ExprNode[] | null {
  if (parentId === 'ROOT') return nodes;
  for (const n of nodes) {
    if (n.id === parentId) {
      return getSlotArray(n, slot);
    }
    for (const s of getContainerSlots(n)) {
      const found = findSlotArray(getSlotArray(n, s), parentId, slot);
      if (found) return found;
    }
  }
  return null;
}

/** Find the parent chain of a node by id */
interface ParentInfo {
  parentId: string | 'ROOT';
  slot: ExprSlotName;
  indexInParent: number;
  node: ExprNode;
}

function findNodeInfo(
  nodes: ExprNode[],
  targetId: string,
  parentId: string | 'ROOT' = 'ROOT',
  slot: ExprSlotName = 'main'
): ParentInfo | null {
  for (let i = 0; i < nodes.length; i += 1) {
    const n = nodes[i];
    if (n.id === targetId) {
      return { parentId, slot, indexInParent: i, node: n };
    }
    for (const s of getContainerSlots(n)) {
      const found = findNodeInfo(getSlotArray(n, s), targetId, n.id, s);
      if (found) return found;
    }
  }
  return null;
}

export interface AstEditResult {
  root: ExprNode[];
  cursor: CursorState;
}

/** Insert one or more char nodes (e.g. '7', 'sin(', 'Ans', 'π') at cursor */
export function insertTokenAtCursor(
  root: ExprNode[],
  cursor: CursorState,
  token: string
): AstEditResult {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return { root, cursor };
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);
  const newNode = charNode(token);
  const nextRoot = updateSlot(root, cursor.parentId, cursor.slot, (list) => [
    ...list.slice(0, safeIdx),
    newNode,
    ...list.slice(safeIdx),
  ]);
  return {
    root: nextRoot,
    cursor: { ...cursor, index: safeIdx + 1 },
  };
}

/** Return true if a char node represents a binary operator or opening boundary */
function isOperatorOrBoundary(node: ExprNode): boolean {
  if (node.type !== 'char') return false;
  return ['+', '−', '-', '×', '÷', '(', ',', ':', '=', '∠', '→'].includes(node.value);
}

/** Insert fraction node: scoops contiguous preceding operand into numerator if present */
export function insertFractionAtCursor(root: ExprNode[], cursor: CursorState): AstEditResult {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return { root, cursor };
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);

  // Determine contiguous preceding operand range [start, safeIdx)
  let start = safeIdx;
  while (start > 0) {
    const prev = arr[start - 1];
    if (isOperatorOrBoundary(prev)) break;
    // Stop before function call tokens like sin(, cos(
    if (prev.type === 'char' && prev.value.length > 1 && prev.value.endsWith('(')) break;
    start -= 1;
  }

  const scooped = arr.slice(start, safeIdx);
  const fracNode: ExprNode = {
    id: nextNodeId(),
    type: 'fraction',
    num: cloneAst(scooped),
    den: [],
  };

  const nextRoot = updateSlot(root, cursor.parentId, cursor.slot, (list) => [
    ...list.slice(0, start),
    fracNode,
    ...list.slice(safeIdx),
  ]);

  if (scooped.length > 0) {
    // Move directly to denominator
    return {
      root: nextRoot,
      cursor: { parentId: fracNode.id, slot: 'den', index: 0 },
    };
  }
  // Empty slot -> start inside numerator
  return {
    root: nextRoot,
    cursor: { parentId: fracNode.id, slot: 'num', index: 0 },
  };
}

export type ContainerKind =
  | 'mixedFraction'
  | 'sqrt'
  | 'cbrt'
  | 'nthRoot'
  | 'power'
  | 'log'
  | 'integral'
  | 'sum'
  | 'prod'
  | 'abs'
  | 'recurring';

/** Insert structured template node with dashed empty boxes □ and place cursor in first slot */
export function insertContainerAtCursor(
  root: ExprNode[],
  cursor: CursorState,
  kind: ContainerKind
): AstEditResult {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return { root, cursor };
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);

  let node: ExprNode;
  let targetSlot: ExprSlotName;

  switch (kind) {
    case 'mixedFraction':
      node = { id: nextNodeId(), type: 'mixedFraction', whole: [], num: [], den: [] };
      targetSlot = 'whole';
      break;
    case 'sqrt':
      node = { id: nextNodeId(), type: 'sqrt', body: [] };
      targetSlot = 'body';
      break;
    case 'cbrt':
      node = { id: nextNodeId(), type: 'nthRoot', degree: [charNode('3')], body: [] };
      targetSlot = 'body';
      break;
    case 'nthRoot':
      node = { id: nextNodeId(), type: 'nthRoot', degree: [], body: [] };
      targetSlot = 'degree';
      break;
    case 'power':
      node = { id: nextNodeId(), type: 'power', base: [], exp: [] };
      targetSlot = 'base';
      break;
    case 'log':
      node = { id: nextNodeId(), type: 'log', base: [], body: [] };
      targetSlot = 'base';
      break;
    case 'integral':
      node = { id: nextNodeId(), type: 'integral', lower: [], upper: [], body: [] };
      targetSlot = 'lower';
      break;
    case 'sum':
      node = { id: nextNodeId(), type: 'sum', lower: [], upper: [], body: [] };
      targetSlot = 'lower';
      break;
    case 'prod':
      node = { id: nextNodeId(), type: 'prod', lower: [], upper: [], body: [] };
      targetSlot = 'lower';
      break;
    case 'abs':
      node = { id: nextNodeId(), type: 'abs', body: [] };
      targetSlot = 'body';
      break;
    case 'recurring':
      node = { id: nextNodeId(), type: 'recurring', digits: [] };
      targetSlot = 'digits';
      break;
  }

  const nextRoot = updateSlot(root, cursor.parentId, cursor.slot, (list) => [
    ...list.slice(0, safeIdx),
    node,
    ...list.slice(safeIdx),
  ]);

  return {
    root: nextRoot,
    cursor: { parentId: node.id, slot: targetSlot, index: 0 },
  };
}

/** Find start index of contiguous operand or matched (...) block right before safeIdx */
function findPrecedingOperandStart(arr: ExprNode[], safeIdx: number): number {
  if (safeIdx <= 0) return safeIdx;
  const last = arr[safeIdx - 1];

  // If immediately after a closing ')', scoop back to its matching '('
  if (last.type === 'char' && last.value === ')') {
    let depth = 0;
    let i = safeIdx - 1;
    while (i >= 0) {
      const n = arr[i];
      if (n.type === 'char') {
        if (n.value === ')') depth += 1;
        else if (n.value === '(' || n.value.endsWith('(')) {
          depth -= 1;
          if (depth === 0) return i;
        }
      }
      i -= 1;
    }
    return 0;
  }

  // Otherwise scoop contiguous digits/constants/containers stopping at binary operators or '('
  let start = safeIdx;
  while (start > 0) {
    const prev = arr[start - 1];
    if (isOperatorOrBoundary(prev)) break;
    if (prev.type === 'char' && prev.value.length > 1 && prev.value.endsWith('(')) break;
    start -= 1;
  }
  return start;
}

/**
 * Smart Casio power insertion for x^□, x², x³, x⁻¹:
 * - No operand before cursor -> insert □^□ (or □²) and place cursor inside `base`.
 * - Operand or (...) before cursor -> scoop it into `base`; for x^□ put cursor in `exp`,
 *   for prefilled exponent (2, 3, -1) leave cursor right after the power node.
 */
export function insertPowerAtCursor(
  root: ExprNode[],
  cursor: CursorState,
  prefilledExp?: string
): AstEditResult {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return { root, cursor };
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);

  const start = findPrecedingOperandStart(arr, safeIdx);
  const scooped = arr.slice(start, safeIdx);
  const powNode: ExprNode = {
    id: nextNodeId(),
    type: 'power',
    base: cloneAst(scooped),
    exp: prefilledExp ? stringToNodes(prefilledExp) : [],
  };

  const nextRoot = updateSlot(root, cursor.parentId, cursor.slot, (list) => [
    ...list.slice(0, start),
    powNode,
    ...list.slice(safeIdx),
  ]);

  if (scooped.length === 0) {
    // Empty screen / after operator -> cursor inside base box □
    return {
      root: nextRoot,
      cursor: { parentId: powNode.id, slot: 'base', index: 0 },
    };
  }
  if (prefilledExp) {
    // Scooped base + prefilled exponent (x², x³, x⁻¹) -> continue right after node
    return {
      root: nextRoot,
      cursor: { ...cursor, index: start + 1 },
    };
  }
  // Scooped base + empty exponent (x^□) -> cursor inside exp box
  return {
    root: nextRoot,
    cursor: { parentId: powNode.id, slot: 'exp', index: 0 },
  };
}

/** Insert a prefilled superscript power (delegates to smart insertPowerAtCursor) */
export function insertPrefilledPowerAtCursor(
  root: ExprNode[],
  cursor: CursorState,
  exponent: string
): AstEditResult {
  return insertPowerAtCursor(root, cursor, exponent);
}

/** Insert base string ('10' or 'e') as power node base with empty exponent box */
export function insertBasePowerBoxAtCursor(
  root: ExprNode[],
  cursor: CursorState,
  base: string
): AstEditResult {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return { root, cursor };
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);

  const powNode: ExprNode = {
    id: nextNodeId(),
    type: 'power',
    base: stringToNodes(base),
    exp: [],
  };

  const nextRoot = updateSlot(root, cursor.parentId, cursor.slot, (list) => [
    ...list.slice(0, safeIdx),
    powNode,
    ...list.slice(safeIdx),
  ]);

  return {
    root: nextRoot,
    cursor: { parentId: powNode.id, slot: 'exp', index: 0 },
  };
}

/** Delete node before cursor (DEL / Backspace), or unwrap/exit container when at slot start */
export function deleteAtCursor(root: ExprNode[], cursor: CursorState): AstEditResult {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return { root, cursor };
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);

  if (safeIdx > 0) {
    const nextRoot = updateSlot(root, cursor.parentId, cursor.slot, (list) => [
      ...list.slice(0, safeIdx - 1),
      ...list.slice(safeIdx),
    ]);
    return {
      root: nextRoot,
      cursor: { ...cursor, index: safeIdx - 1 },
    };
  }

  // At start of a nested slot -> exit or remove empty container
  if (cursor.parentId === 'ROOT') return { root, cursor };
  const info = findNodeInfo(root, cursor.parentId);
  if (!info) return { root, cursor: ROOT_CURSOR };

  const allSlotsEmpty = getContainerSlots(info.node).every(
    (s) => getSlotArray(info.node, s).length === 0
  );

  if (allSlotsEmpty) {
    const nextRoot = updateSlot(root, info.parentId, info.slot, (list) => [
      ...list.slice(0, info.indexInParent),
      ...list.slice(info.indexInParent + 1),
    ]);
    return {
      root: nextRoot,
      cursor: { parentId: info.parentId, slot: info.slot, index: info.indexInParent },
    };
  }

  // Otherwise step to previous slot or right before the container
  const slots = getContainerSlots(info.node);
  const pos = slots.indexOf(cursor.slot);
  if (pos > 0) {
    const prevSlot = slots[pos - 1];
    const prevArr = getSlotArray(info.node, prevSlot);
    return {
      root,
      cursor: { parentId: info.node.id, slot: prevSlot, index: prevArr.length },
    };
  }

  return {
    root,
    cursor: { parentId: info.parentId, slot: info.slot, index: info.indexInParent },
  };
}

/** Smart 4-way navigation inside the recursive AST. Returns null if at boundary for up/down. */
export function moveCursor(
  root: ExprNode[],
  cursor: CursorState,
  dir: 'left' | 'right' | 'up' | 'down'
): CursorState | null {
  const arr = findSlotArray(root, cursor.parentId, cursor.slot);
  if (!arr) return ROOT_CURSOR;
  const safeIdx = Math.min(Math.max(0, cursor.index), arr.length);

  if (dir === 'left') {
    if (safeIdx > 0) {
      const prevNode = arr[safeIdx - 1];
      const slots = getContainerSlots(prevNode);
      if (slots.length > 0) {
        const lastSlot = slots[slots.length - 1];
        return {
          parentId: prevNode.id,
          slot: lastSlot,
          index: getSlotArray(prevNode, lastSlot).length,
        };
      }
      return { ...cursor, index: safeIdx - 1 };
    }
    if (cursor.parentId === 'ROOT') return cursor;
    const info = findNodeInfo(root, cursor.parentId);
    if (!info) return ROOT_CURSOR;
    const slots = getContainerSlots(info.node);
    const pos = slots.indexOf(cursor.slot);
    if (pos > 0) {
      const prevSlot = slots[pos - 1];
      return {
        parentId: info.node.id,
        slot: prevSlot,
        index: getSlotArray(info.node, prevSlot).length,
      };
    }
    return { parentId: info.parentId, slot: info.slot, index: info.indexInParent };
  }

  if (dir === 'right') {
    if (safeIdx < arr.length) {
      const nextNode = arr[safeIdx];
      const slots = getContainerSlots(nextNode);
      if (slots.length > 0) {
        const firstSlot = slots[0];
        return { parentId: nextNode.id, slot: firstSlot, index: 0 };
      }
      return { ...cursor, index: safeIdx + 1 };
    }
    if (cursor.parentId === 'ROOT') return cursor;
    const info = findNodeInfo(root, cursor.parentId);
    if (!info) return ROOT_CURSOR;
    const slots = getContainerSlots(info.node);
    const pos = slots.indexOf(cursor.slot);
    if (pos >= 0 && pos < slots.length - 1) {
      const nextSlot = slots[pos + 1];
      return { parentId: info.node.id, slot: nextSlot, index: 0 };
    }
    return { parentId: info.parentId, slot: info.slot, index: info.indexInParent + 1 };
  }

  // Vertical movement (▲ / ▼) inside multi-level nodes (walk upward to nearest container)
  let walkParent: string | 'ROOT' = cursor.parentId;
  let walkSlot: ExprSlotName = cursor.slot;

  while (walkParent !== 'ROOT') {
    const info = findNodeInfo(root, walkParent);
    if (!info) break;
    const n = info.node;

    if (n.type === 'fraction' || n.type === 'mixedFraction') {
      if (dir === 'down' && walkSlot === 'num') {
        return { parentId: n.id, slot: 'den', index: Math.min(safeIdx, n.den.length) };
      }
      if (dir === 'up' && walkSlot === 'den') {
        return { parentId: n.id, slot: 'num', index: Math.min(safeIdx, n.num.length) };
      }
    }
    if (n.type === 'integral' || n.type === 'sum' || n.type === 'prod') {
      if (dir === 'up' && walkSlot === 'lower') {
        return { parentId: n.id, slot: 'body', index: 0 };
      }
      if (dir === 'up' && walkSlot === 'body') {
        return { parentId: n.id, slot: 'upper', index: 0 };
      }
      if (dir === 'down' && walkSlot === 'upper') {
        return { parentId: n.id, slot: 'body', index: 0 };
      }
      if (dir === 'down' && walkSlot === 'body') {
        return { parentId: n.id, slot: 'lower', index: 0 };
      }
    }
    if (n.type === 'nthRoot') {
      if (dir === 'down' && walkSlot === 'degree') {
        return { parentId: n.id, slot: 'body', index: 0 };
      }
      if (dir === 'up' && walkSlot === 'body') {
        return { parentId: n.id, slot: 'degree', index: n.degree.length };
      }
    }
    if (n.type === 'power') {
      if (dir === 'up' && walkSlot === 'base') {
        return { parentId: n.id, slot: 'exp', index: 0 };
      }
      if (dir === 'down' && walkSlot === 'exp') {
        return { parentId: n.id, slot: 'base', index: n.base.length };
      }
    }
    if (n.type === 'log') {
      if (dir === 'up' && walkSlot === 'base') {
        return { parentId: n.id, slot: 'body', index: 0 };
      }
      if (dir === 'down' && walkSlot === 'body') {
        return { parentId: n.id, slot: 'base', index: n.base.length };
      }
    }

    walkParent = info.parentId;
    walkSlot = info.slot;
  }

  return null;
}

/** Balance any unclosed opening parentheses automatically */
export function autoCloseParens(raw: string): string {
  let depth = 0;
  for (const ch of raw) {
    if (ch === '(') depth += 1;
    else if (ch === ')' && depth > 0) depth -= 1;
  }
  return depth > 0 ? raw + ')'.repeat(depth) : raw;
}

/** Convert AST tree into a clean string compatible with calcEngine (with implicit multiplication support) */
export function astToExpression(nodes: ExprNode[]): string {
  const parts: string[] = [];

  for (let i = 0; i < nodes.length; i += 1) {
    const n = nodes[i];
    const prev = i > 0 ? nodes[i - 1] : null;

    // Insert implicit '*' between adjacent terms like 2√3, 3(1+2), )√2, (a)(b), 2log(...)
    const needsMul =
      prev !== null &&
      !isOperatorOrBoundary(prev) &&
      !(prev.type === 'char' && prev.value.endsWith('(')) &&
      (n.type === 'sqrt' ||
        n.type === 'nthRoot' ||
        n.type === 'power' ||
        n.type === 'log' ||
        n.type === 'abs' ||
        n.type === 'fraction' ||
        n.type === 'mixedFraction' ||
        n.type === 'integral' ||
        n.type === 'sum' ||
        n.type === 'prod' ||
        (n.type === 'char' &&
          (n.value === '(' ||
            n.value === 'π' ||
            n.value === 'e' ||
            n.value === 'x' ||
            n.value === 'Ans' ||
            n.value === 'PreAns' ||
            /^[a-zA-Z]+\($/.test(n.value))));

    const prevClosesExpr =
      prev !== null &&
      (prev.type === 'fraction' ||
        prev.type === 'mixedFraction' ||
        prev.type === 'sqrt' ||
        prev.type === 'nthRoot' ||
        prev.type === 'power' ||
        prev.type === 'log' ||
        prev.type === 'integral' ||
        prev.type === 'sum' ||
        prev.type === 'prod' ||
        prev.type === 'abs' ||
        prev.type === 'recurring' ||
        (prev.type === 'char' &&
          (prev.value === ')' ||
            prev.value === 'π' ||
            prev.value === 'e' ||
            prev.value === 'x' ||
            prev.value === 'Ans' ||
            prev.value === 'PreAns' ||
            prev.value === '!' ||
            prev.value === '%' ||
            prev.value === '°')));
    const currStartsNumber = n.type === 'char' && /^[0-9.]$/.test(n.value);

    if (
      (needsMul || (prevClosesExpr && currStartsNumber)) &&
      prev !== null &&
      !(prev.type === 'char' && (prev.value === '-' || prev.value === '−'))
    ) {
      if (
        !(
          prev.type === 'char' &&
          /^[0-9.]$/.test(prev.value) &&
          currStartsNumber
        )
      ) {
        parts.push('*');
      }
    }

    switch (n.type) {
      case 'char': {
        let v = n.value;
        if (v === '−') v = '-';
        parts.push(v);
        break;
      }
      case 'fraction': {
        const num = astToExpression(n.num);
        const den = astToExpression(n.den);
        parts.push(`((${num})/(${den}))`);
        break;
      }
      case 'mixedFraction': {
        const w = astToExpression(n.whole) || '0';
        const num = astToExpression(n.num) || '0';
        const den = astToExpression(n.den) || '1';
        const sign = /^\s*[-−]/.test(w) ? '-' : '+';
        parts.push(`((${w})${sign}((${num})/(${den})))`);
        break;
      }
      case 'sqrt': {
        parts.push(`sqrt(${astToExpression(n.body)})`);
        break;
      }
      case 'nthRoot': {
        const deg = astToExpression(n.degree) || '3';
        const body = astToExpression(n.body);
        if (deg === '3') {
          parts.push(`cbrt(${body})`);
        } else {
          parts.push(`((${body})^(1/(${deg})))`);
        }
        break;
      }
      case 'power': {
        const base = astToExpression(n.base) || '0';
        const exp = astToExpression(n.exp) || '1';
        parts.push(`((${base})^(${exp}))`);
        break;
      }
      case 'log': {
        const base = astToExpression(n.base);
        const body = astToExpression(n.body);
        if (!base) {
          parts.push(`log(${body})`);
        } else {
          parts.push(`(ln(${body})/ln(${base}))`);
        }
        break;
      }
      case 'integral': {
        const lo = astToExpression(n.lower) || '0';
        const hi = astToExpression(n.upper) || '1';
        const bd = astToExpression(n.body) || 'x';
        parts.push(`__INT__(${bd}|${lo}|${hi})`);
        break;
      }
      case 'sum': {
        const lo = astToExpression(n.lower) || '1';
        const hi = astToExpression(n.upper) || '1';
        const bd = astToExpression(n.body) || 'x';
        parts.push(`__SUM__(${bd}|${lo}|${hi})`);
        break;
      }
      case 'prod': {
        const lo = astToExpression(n.lower) || '1';
        const hi = astToExpression(n.upper) || '1';
        const bd = astToExpression(n.body) || 'x';
        parts.push(`__PROD__(${bd}|${lo}|${hi})`);
        break;
      }
      case 'abs': {
        parts.push(`abs(${astToExpression(n.body)})`);
        break;
      }
      case 'recurring': {
        const repDigits = astToExpression(n.digits).replace(/\D/g, '');
        if (!repDigits) {
          parts.push('0');
          break;
        }
        // Pull trailing decimal prefix (e.g. "0.", "9.", "0.1") immediately before recurring node
        let combined = parts.join('');
        const prefixMatch = combined.match(/(\d*)\.(\d*)$/);
        let intStr = '0';
        let nonRepStr = '';
        if (prefixMatch) {
          intStr = prefixMatch[1] || '0';
          nonRepStr = prefixMatch[2] || '';
          combined = combined.slice(0, combined.length - prefixMatch[0].length);
          parts.length = 0;
          if (combined) parts.push(combined);
        }
        const allBefore = BigInt((intStr + nonRepStr) || '0');
        const allWithRep = BigInt(intStr + nonRepStr + repDigits);
        const rawNum = allWithRep - allBefore;
        const rawDen = BigInt('9'.repeat(repDigits.length) + '0'.repeat(nonRepStr.length));
        const g = gcdBigInt(rawNum, rawDen);
        const rNum = rawNum / g;
        const rDen = rawDen / g;
        parts.push(`((${rNum.toString()})/(${rDen.toString()}))`);
        break;
      }
    }
  }

  return autoCloseParens(parts.join(''));
}

/** Human-readable plain text representation for history entries */
export function astToDisplayText(nodes: ExprNode[]): string {
  return nodes
    .map((n) => {
      switch (n.type) {
        case 'char':
          return n.value;
        case 'fraction':
          return `(${astToDisplayText(n.num)}/${astToDisplayText(n.den)})`;
        case 'mixedFraction':
          return `(${astToDisplayText(n.whole)} ${astToDisplayText(n.num)}/${astToDisplayText(n.den)})`;
        case 'sqrt':
          return `√(${astToDisplayText(n.body)})`;
        case 'nthRoot': {
          const d = astToDisplayText(n.degree);
          return d === '3'
            ? `∛(${astToDisplayText(n.body)})`
            : `${d}√(${astToDisplayText(n.body)})`;
        }
        case 'power':
          return `(${astToDisplayText(n.base)})^(${astToDisplayText(n.exp)})`;
        case 'log':
          return `log_${astToDisplayText(n.base)}(${astToDisplayText(n.body)})`;
        case 'integral':
          return `∫[${astToDisplayText(n.lower)},${astToDisplayText(n.upper)}](${astToDisplayText(n.body)})dx`;
        case 'sum':
          return `∑[x=${astToDisplayText(n.lower)},${astToDisplayText(n.upper)}](${astToDisplayText(n.body)})`;
        case 'prod':
          return `∏[x=${astToDisplayText(n.lower)},${astToDisplayText(n.upper)}](${astToDisplayText(n.body)})`;
        case 'abs':
          return `|${astToDisplayText(n.body)}|`;
        case 'recurring':
          return `(${astToDisplayText(n.digits)})`;
      }
    })
    .join('');
}

export function isAstEmpty(nodes: ExprNode[]): boolean {
  return nodes.length === 0;
}

/** Check if AST contains an integral, sum, or product template node */
export function hasSpecialEvalNode(nodes: ExprNode[]): boolean {
  for (const n of nodes) {
    if (n.type === 'integral' || n.type === 'sum' || n.type === 'prod') return true;
    for (const s of getContainerSlots(n)) {
      if (hasSpecialEvalNode(getSlotArray(n, s))) return true;
    }
  }
  return false;
}

/** Backward-compatible alias */
export const hasIntegralNode = hasSpecialEvalNode;

function replaceMarkerToken(
  input: string,
  marker: string,
  evaluator: (fnExpr: string, a: number, b: number) => number | null
): string | null {
  let out = input;
  let guard = 0;
  while (out.includes(marker) && guard < 8) {
    guard += 1;
    const start = out.indexOf(marker);
    let depth = 0;
    let end = -1;
    for (let i = start + marker.length - 1; i < out.length; i += 1) {
      if (out[i] === '(') depth += 1;
      else if (out[i] === ')') {
        depth -= 1;
        if (depth === 0) {
          end = i;
          break;
        }
      }
    }
    if (end === -1) return null;
    const inner = out.slice(start + marker.length, end);
    const segs = inner.split('|');
    if (segs.length !== 3) return null;
    const a = Number(segs[1]);
    const b = Number(segs[2]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    const val = evaluator(segs[0], a, b);
    if (val === null || !Number.isFinite(val)) return null;
    out = out.slice(0, start) + `(${val})` + out.slice(end + 1);
  }
  return out;
}

/** Evaluate embedded integral (∫), summation (∑), and product (∏) nodes numerically */
export function resolveSpecialNodesInExpr(
  expr: string,
  evalIntegral: (fnExpr: string, a: number, b: number) => number | null,
  evalAtX: (fnExpr: string, xVal: number) => number | null
): string | null {
  let out: string | null = expr;

  out = replaceMarkerToken(out, '__INT__(', evalIntegral);
  if (out === null) return null;

  out = replaceMarkerToken(out, '__SUM__(', (fnExpr, a, b) => {
    const start = Math.ceil(a);
    const stop = Math.floor(b);
    if (stop < start || stop - start > 10000) return null;
    let total = 0;
    for (let k = start; k <= stop; k += 1) {
      const v = evalAtX(fnExpr, k);
      if (v === null || !Number.isFinite(v)) return null;
      total += v;
    }
    return total;
  });
  if (out === null) return null;

  out = replaceMarkerToken(out, '__PROD__(', (fnExpr, a, b) => {
    const start = Math.ceil(a);
    const stop = Math.floor(b);
    if (stop < start || stop - start > 10000) return null;
    let total = 1;
    for (let k = start; k <= stop; k += 1) {
      const v = evalAtX(fnExpr, k);
      if (v === null || !Number.isFinite(v)) return null;
      total *= v;
    }
    return total;
  });

  return out;
}

function gcdInt(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function gcdBigInt(a: bigint, b: bigint): bigint {
  let x = a < 0n ? -a : a;
  let y = b < 0n ? -b : b;
  while (y !== 0n) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x === 0n ? 1n : x;
}

function isSquareFree(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d += 1) {
    if (n % (d * d) === 0) return false;
  }
  return true;
}

/**
 * Attempt to represent a floating value as an exact simplified radical `a√b` or `a√b/c`
 * (e.g., √8 -> 2√2, √12/2 -> √3, -3√2/2 -> -3√2/2).
 */
export function toExactRadicalString(val: number): string | null {
  if (!Number.isFinite(val) || Math.abs(val) < 1e-12) return null;
  // Skip integers and exact simple rationals — those are handled by fraction formatter
  if (Math.abs(val - Math.round(val)) < 1e-10) return null;

  const sign = val < 0 ? '-' : '';
  const abs = Math.abs(val);

  // Test square-free radicands b <= 200 and denominators c <= 12
  for (let c = 1; c <= 12; c += 1) {
    const scaled = abs * c;
    const sq = scaled * scaled;
    const roundSq = Math.round(sq);
    if (roundSq >= 2 && roundSq <= 40000 && Math.abs(sq - roundSq) < 1e-7) {
      // Pull out largest square factor a^2 from roundSq
      let a = 1;
      let b = roundSq;
      for (let k = Math.floor(Math.sqrt(b)); k >= 2; k -= 1) {
        if (b % (k * k) === 0) {
          a = k;
          b /= k * k;
          break;
        }
      }
      if (b === 1 || !isSquareFree(b)) continue;
      const g = gcdInt(a, c);
      const ra = a / g;
      const rc = c / g;
      const coeff = ra === 1 ? '' : String(ra);
      return rc === 1 ? `${sign}${coeff}√${b}` : `${sign}${coeff}√${b}/${rc}`;
    }
  }
  return null;
}
