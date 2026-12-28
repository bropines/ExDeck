import { downloadCenter } from './downloadCenter';
import { siteLocaleModule } from './siteLocale';
import type { EhxModule } from '@/core/types';
import { authModule } from './auth';
import { shadcnSiteModule } from './shadcnSite';
import { tagSuggestModule } from './tagSuggest';
import { trackerModule } from './tracker';
import { autopagerModule } from './autopager';
import { enhancerModule } from './enhancer';
import { favExportModule } from './favExport';
import { readerModule } from './reader';
import { shellModule } from './shell';

export const BUILTIN_MODULES: readonly EhxModule[] = [
  authModule,
  shellModule,
  shadcnSiteModule,
  tagSuggestModule,
  trackerModule,
  autopagerModule,
  enhancerModule,
  readerModule,
  favExportModule,
  downloadCenter,
  siteLocaleModule,
];
