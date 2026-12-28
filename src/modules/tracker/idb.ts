import type { StoreName, TrackerStoreMap, VisitRecord } from './store';

const DB_NAME = 'exdeck_tracker_v1';
const DB_VERSION = 1;
const STORE_NAME = 'entries';

interface IdbEntryRow {
  id: string;
  store: StoreName;
  key: string;
  record: VisitRecord;
}

let dbPromise: Promise<IDBDatabase | null> | null = null;

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

export function idbPutEntry(
  store: StoreName,
  key: string,
  record: VisitRecord,
): void {
  void openDb().then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const row: IdbEntryRow = {
        id: `${store}:${key}`,
        store,
        key,
        record: { ...record },
      };
      tx.objectStore(STORE_NAME).put(row);
    } catch {
      // Ignore quota / transient IDB failures
    }
  });
}

export function idbDeleteEntry(store: StoreName, key: string): void {
  void openDb().then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(`${store}:${key}`);
    } catch {
      // Ignore transient IDB failures
    }
  });
}

export function idbClearStore(store: StoreName): void {
  void openDb().then((db) => {
    if (!db) return;
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const os = tx.objectStore(STORE_NAME);
      const req = os.openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) return;
        const row = cursor.value as IdbEntryRow | undefined;
        if (row?.store === store) {
          cursor.delete();
        }
        cursor.continue();
      };
    } catch {
      // Ignore transient IDB failures
    }
  });
}

export async function idbReadAll(): Promise<Partial<Record<StoreName, TrackerStoreMap>>> {
  const db = await openDb();
  if (!db) return {};

  return new Promise((resolve) => {
    const out: Partial<Record<StoreName, TrackerStoreMap>> = {};
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).getAll();
      req.onsuccess = () => {
        const rows = (req.result ?? []) as IdbEntryRow[];
        for (const row of rows) {
          if (!row?.store || !row?.key || !row?.record) continue;
          const bucket = (out[row.store] ??= {});
          bucket[row.key] = row.record;
        }
        resolve(out);
      };
      req.onerror = () => resolve({});
    } catch {
      resolve({});
    }
  });
}
