import { TrapLogEntry } from '../types/knowledge';

const DB_NAME = 'onthi10_db_v1';
const DB_VERSION = 1;
const STORE_TRAP_LOGS = 'trap_logs';
const STORE_AI_ITEMS = 'ai_items';

const FALLBACK_TRAP_LOGS_KEY = 'onthi10_trap_logs_fallback_v1';
const MAX_TRAP_LOGS = 150;

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDB(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_TRAP_LOGS)) {
          const store = db.createObjectStore(STORE_TRAP_LOGS, { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt', { unique: false });
        }
        if (!db.objectStoreNames.contains(STORE_AI_ITEMS)) {
          db.createObjectStore(STORE_AI_ITEMS, { keyPath: 'key' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

function readFallbackTrapLogs(): TrapLogEntry[] {
  try {
    const raw = localStorage.getItem(FALLBACK_TRAP_LOGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TrapLogEntry[]) : [];
  } catch {
    return [];
  }
}

function writeFallbackTrapLogs(entries: TrapLogEntry[]): void {
  try {
    localStorage.setItem(FALLBACK_TRAP_LOGS_KEY, JSON.stringify(entries.slice(0, 60)));
  } catch {
    // Bỏ qua nếu bộ nhớ đầy
  }
}

export async function idbLoadTrapLogs(): Promise<TrapLogEntry[]> {
  const db = await openDB();
  if (!db) return readFallbackTrapLogs();

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_TRAP_LOGS, 'readonly');
      const store = tx.objectStore(STORE_TRAP_LOGS);
      const req = store.getAll();
      req.onsuccess = () => {
        const rows = Array.isArray(req.result) ? (req.result as TrapLogEntry[]) : [];
        rows.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        resolve(rows.slice(0, MAX_TRAP_LOGS));
      };
      req.onerror = () => resolve(readFallbackTrapLogs());
    } catch {
      resolve(readFallbackTrapLogs());
    }
  });
}

export async function idbAddTrapLog(entry: TrapLogEntry): Promise<void> {
  const db = await openDB();
  if (!db) {
    const prev = readFallbackTrapLogs();
    writeFallbackTrapLogs([entry, ...prev].slice(0, 60));
    return;
  }

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_TRAP_LOGS, 'readwrite');
      const store = tx.objectStore(STORE_TRAP_LOGS);
      store.put(entry);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function idbClearTrapLogs(): Promise<void> {
  try {
    localStorage.removeItem(FALLBACK_TRAP_LOGS_KEY);
  } catch {
    // ignore
  }
  const db = await openDB();
  if (!db) return;

  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_TRAP_LOGS, 'readwrite');
      tx.objectStore(STORE_TRAP_LOGS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function idbSetAIItem<T>(key: string, value: T): Promise<void> {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_AI_ITEMS, 'readwrite');
      tx.objectStore(STORE_AI_ITEMS).put({ key, value, updatedAt: new Date().toISOString() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function idbGetAIItem<T>(key: string): Promise<T | null> {
  const db = await openDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_AI_ITEMS, 'readonly');
      const req = tx.objectStore(STORE_AI_ITEMS).get(key);
      req.onsuccess = () => {
        const res = req.result as { value?: T } | undefined;
        resolve(res?.value ?? null);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function idbClearAIItems(): Promise<void> {
  const db = await openDB();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_AI_ITEMS, 'readwrite');
      tx.objectStore(STORE_AI_ITEMS).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}
