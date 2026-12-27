import type { EhxModule } from '@/core/types';
import { authModule } from './auth';
import { shadcnSiteModule } from './shadcnSite';
import { tagSuggestModule } from './tagSuggest';
import { trackerModule } from './tracker';
import { autopagerModule } from './autopager';
import { enhancerModule } from './enhancer';
import { favExportModule } from './favExport';

export const BUILTIN_MODULES: readonly EhxModule[] = [
  authModule,
  shadcnSiteModule,
  tagSuggestModule,
  trackerModule,
  autopagerModule,
  enhancerModule,
  favExportModule,
];
