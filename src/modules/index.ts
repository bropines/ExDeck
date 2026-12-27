import type { EhxModule } from '@/core/types';
import { authModule } from './auth';
import { shadcnSiteModule } from './shadcnSite';
import { tagSuggestModule } from './tagSuggest';

export const BUILTIN_MODULES: readonly EhxModule[] = [
  authModule,
  shadcnSiteModule,
  tagSuggestModule,
];
