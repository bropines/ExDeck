import { gmGetValue, gmSetValue } from './gm';

type Listener = (key: string, value: unknown) => void;

const listeners = new Set<Listener>();

/**
 * JSON-safe GM storage wrapper (AdGuard for Android drops non-primitive values).
 */
export function readStored<T>(key: string, fallback: T): T {
  const raw = gmGetValue<unknown>(key, undefined);
  if (raw === undefined || raw === null) return fallback;

  if (typeof raw === 'string' && typeof fallback !== 'string') {
    try {
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }
  return raw as T;
}

export function writeStored<T>(key: string, value: T): void {
  const isPrimitive =
    value === null ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    typeof value === 'boolean';

  gmSetValue(key, isPrimitive ? value : JSON.stringify(value));
  for (const fn of listeners) {
    try {
      fn(key, value);
    } catch {
      // Keep notifying other subscribers
    }
  }
}

export function onStoredChange(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function readModuleSetting<T>(
  moduleId: string,
  key: string,
  fallback: T,
): T {
  return readStored<T>(`mod.${moduleId}.${key}`, fallback);
}

export function writeModuleSetting<T>(
  moduleId: string,
  key: string,
  value: T,
): void {
  writeStored(`mod.${moduleId}.${key}`, value);
}

export function readModuleSlice<T extends Record<string, unknown>>(
  moduleId: string,
  defaults: T,
): T {
  const saved = readStored<Partial<T>>(`mod.${moduleId}.state`, {});
  return { ...defaults, ...(saved && typeof saved === 'object' ? saved : {}) };
}

export function writeModuleSlice<T extends Record<string, unknown>>(
  moduleId: string,
  defaults: T,
  patch: Partial<T>,
): T {
  const next = { ...readModuleSlice(moduleId, defaults), ...patch };
  writeStored(`mod.${moduleId}.state`, next);
  return next;
}
