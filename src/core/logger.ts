export function logInfo(scope: string, message: string): void {
  console.info(`[EHX:${scope}] ${message}`);
}

export function logWarn(scope: string, message: string): void {
  console.warn(`[EHX:${scope}] ${message}`);
}

export function logError(scope: string, message: string, error?: unknown): void {
  if (error !== undefined) {
    console.error(`[EHX:${scope}] ${message}`, error);
  } else {
    console.error(`[EHX:${scope}] ${message}`);
  }
}
