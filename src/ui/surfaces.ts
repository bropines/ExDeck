export type SurfaceId = 'auth-dock' | 'tag-suggest' | 'settings-hub';

const closers = new Map<SurfaceId, () => void>();

export function registerSurface(id: SurfaceId, closeFn: () => void): () => void {
  closers.set(id, closeFn);
  return () => {
    if (closers.get(id) === closeFn) closers.delete(id);
  };
}

export function notifySurfaceOpen(opened: SurfaceId): void {
  for (const [id, closeFn] of closers) {
    if (id === opened) continue;
    try {
      closeFn();
    } catch {
      // Ignore individual surface close errors
    }
  }
}

export function closeSurface(id: SurfaceId): void {
  try {
    closers.get(id)?.();
  } catch {
    // Ignore
  }
}
