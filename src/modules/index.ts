import type { EhxModule } from '@/core/types';
import { authModule } from './auth';

export const BUILTIN_MODULES: readonly EhxModule[] = [
  authModule,
  // Future modules plug in here (reader, gallery, search, downloader, etc.)
];
