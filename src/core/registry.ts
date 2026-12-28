import { gmRegisterMenu, gmUnregisterMenu } from './gm';
import { logError } from './logger';
import { detectPage, detectSite } from './router';
import { readModuleSetting, writeModuleSetting } from './storage';
import type { EhxModule, ModuleContext, PageType, SiteId } from './types';
import { addKitStyles } from '@/ui/kit';

interface ModuleRecord {
  module: EhxModule;
  enabled: boolean;
  setupDone: boolean;
  mounted: boolean;
  cleanups: Array<() => void>;
}

const records = new Map<string, ModuleRecord>();
const orderedIds: string[] = [];
const menuIds: Array<number | string | null> = [];
const listeners = new Set<() => void>();

function emit(): void {
  for (const fn of listeners) {
    try {
      fn();
    } catch {
      // Keep notifying other subscribers
    }
  }
}

export function onRegistryChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/**
 * Kahn topological sort over requires + after dependencies.
 */
export function sortModuleIds(modules: readonly EhxModule[]): string[] {
  const byId = new Map(modules.map((m) => [m.id, m]));
  const inDegree = new Map<string, number>();
  const outgoing = new Map<string, string[]>();

  for (const mod of modules) {
    inDegree.set(mod.id, 0);
    outgoing.set(mod.id, []);
  }

  for (const mod of modules) {
    const deps = new Set([...(mod.requires ?? []), ...(mod.after ?? [])]);
    for (const dep of deps) {
      if (!byId.has(dep) || dep === mod.id) continue;
      outgoing.get(dep)?.push(mod.id);
      inDegree.set(mod.id, (inDegree.get(mod.id) ?? 0) + 1);
    }
  }

  const queue: string[] = [];
  for (const mod of modules) {
    if ((inDegree.get(mod.id) ?? 0) === 0) queue.push(mod.id);
  }

  const result: string[] = [];
  while (queue.length > 0) {
    const id = queue.shift();
    if (!id) continue;
    result.push(id);
    for (const next of outgoing.get(id) ?? []) {
      const deg = (inDegree.get(next) ?? 0) - 1;
      inDegree.set(next, deg);
      if (deg === 0) queue.push(next);
    }
  }

  // Append any cyclic remainders in registration order
  for (const mod of modules) {
    if (!result.includes(mod.id)) result.push(mod.id);
  }

  return result;
}

export function registerModules(modules: readonly EhxModule[]): void {
  records.clear();
  orderedIds.length = 0;

  for (const mod of modules) {
    const enabled = mod.locked
      ? true
      : readModuleSetting<boolean>(mod.id, 'enabled', mod.defaultEnabled);
    records.set(mod.id, {
      module: mod,
      enabled,
      setupDone: false,
      mounted: false,
      cleanups: [],
    });
  }

  orderedIds.push(...sortModuleIds(modules));
}

export function listModules(): ReadonlyArray<{
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  locked: boolean;
}> {
  return orderedIds
    .map((id) => records.get(id))
    .filter((r): r is ModuleRecord => Boolean(r))
    .map((r) => ({
      id: r.module.id,
      name: r.module.name(),
      description: r.module.description ? r.module.description() : '',
      enabled: r.enabled,
      locked: Boolean(r.module.locked),
    }));
}

export function isModuleEnabled(id: string): boolean {
  return records.get(id)?.enabled ?? false;
}

function matchesContext(mod: EhxModule, site: SiteId, page: PageType): boolean {
  if (mod.sites && !mod.sites.includes(site)) return false;
  if (mod.pages === 'any') return true;
  return mod.pages.includes(page);
}

function createContext(
  record: ModuleRecord,
  site: SiteId,
  page: PageType,
): ModuleContext {
  return {
    moduleId: record.module.id,
    site,
    page,
    onCleanup(fn) {
      record.cleanups.push(fn);
    },
  };
}

function safely(id: string, phase: string, fn: () => void): void {
  try {
    fn();
  } catch (error) {
    logError(id, `${phase} failed`, error);
  }
}

export function runEarlyHooks(): void {
  const site = detectSite();
  const page = detectPage();
  for (const id of orderedIds) {
    const record = records.get(id);
    if (!record || !record.enabled) continue;
    if (!matchesContext(record.module, site, page)) continue;
    if (record.module.early) {
      safely(id, 'early', () => record.module.early?.());
    }
  }
}

export function syncMounts(pageOverride?: PageType): void {
  const site = detectSite();
  const page = pageOverride ?? detectPage();

  for (const id of orderedIds) {
    const record = records.get(id);
    if (!record) continue;

    const shouldMount =
      record.enabled && matchesContext(record.module, site, page);

    if (shouldMount && !record.mounted) {
      if (record.module.styles) {
        const css =
          typeof record.module.styles === 'function'
            ? record.module.styles()
            : record.module.styles;
        if (css.trim()) {
          addKitStyles(`ehx-mod-${id}`, css);
        }
      }

      const ctx = createContext(record, site, page);
      if (!record.setupDone && record.module.setup) {
        safely(id, 'setup', () => record.module.setup?.(ctx));
        record.setupDone = true;
      }

      if (record.module.mount) {
        safely(id, 'mount', () => record.module.mount?.(ctx));
      }
      record.mounted = true;
    } else if (shouldMount && record.mounted && record.module.update) {
      const ctx = createContext(record, site, page);
      safely(id, 'update', () => record.module.update?.(ctx));
    } else if (!shouldMount && record.mounted) {
      unmountRecord(record, site, page);
    }
  }
}

function unmountRecord(
  record: ModuleRecord,
  site: SiteId,
  page: PageType,
): void {
  while (record.cleanups.length > 0) {
    const cleanup = record.cleanups.pop();
    if (cleanup) safely(record.module.id, 'cleanup', cleanup);
  }
  if (record.module.unmount) {
    const ctx = createContext(record, site, page);
    safely(record.module.id, 'unmount', () => record.module.unmount?.(ctx));
  }
  record.mounted = false;
}

export function unmountNonPersistent(pageOverride?: PageType): void {
  const site = detectSite();
  const page = pageOverride ?? detectPage();
  for (let i = orderedIds.length - 1; i >= 0; i -= 1) {
    const id = orderedIds[i];
    if (!id) continue;
    const record = records.get(id);
    if (!record || !record.mounted || record.module.persistent) continue;
    unmountRecord(record, site, page);
  }
}

export function remountForSoftNav(pageOverride?: PageType): void {
  unmountNonPersistent(pageOverride);
  syncMounts(pageOverride);
  refreshMenuCommands();
}

export function setModuleEnabled(id: string, enabled: boolean): void {
  const record = records.get(id);
  if (!record || record.module.locked) return;
  record.enabled = enabled;
  writeModuleSetting(id, 'enabled', enabled);
  syncMounts();
  refreshMenuCommands();
  emit();
}

export function refreshMenuCommands(): void {
  while (menuIds.length > 0) {
    gmUnregisterMenu(menuIds.pop() ?? null);
  }
  for (const id of orderedIds) {
    const record = records.get(id);
    if (!record || !record.enabled || !record.module.menuCommands) continue;
    for (const cmd of record.module.menuCommands()) {
      menuIds.push(gmRegisterMenu(cmd.label(), () => void cmd.action()));
    }
  }
}
