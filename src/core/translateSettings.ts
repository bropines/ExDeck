import { readModuleSetting, writeModuleSetting } from './storage';

export const TRANSLATE_MODULE_ID = 'core.translate';
const SETTINGS_KEY = 'settings';

export type TextTranslateProvider =
  | 'none'
  | 'google'
  | 'yandex'
  | 'lara'
  | 'deeplfree'
  | 'openai'
  | 'gemini'
  | 'deepl';

export type ActiveTranslateProvider = Exclude<TextTranslateProvider, 'none'>;

export interface TranslationLanguage {
  value: string;
  name: string;
  code: string;
}

export const TRANSLATION_LANGUAGES: TranslationLanguage[] = [
  { value: 'auto', name: 'Auto', code: '' },
  { value: 'russian', name: 'Russian', code: 'ru' },
  { value: 'english', name: 'English', code: 'en' },
  { value: 'ukrainian', name: 'Ukrainian', code: 'uk' },
  { value: 'chinese', name: 'Chinese (Simplified)', code: 'zh-CN' },
  { value: 'chinese_traditional', name: 'Chinese (Traditional)', code: 'zh-TW' },
  { value: 'japanese', name: 'Japanese', code: 'ja' },
  { value: 'korean', name: 'Korean', code: 'ko' },
  { value: 'german', name: 'German', code: 'de' },
  { value: 'french', name: 'French', code: 'fr' },
  { value: 'spanish', name: 'Spanish', code: 'es' },
  { value: 'portuguese', name: 'Portuguese', code: 'pt' },
  { value: 'italian', name: 'Italian', code: 'it' },
  { value: 'polish', name: 'Polish', code: 'pl' },
  { value: 'turkish', name: 'Turkish', code: 'tr' },
  { value: 'vietnamese', name: 'Vietnamese', code: 'vi' },
  { value: 'indonesian', name: 'Indonesian', code: 'id' },
  { value: 'thai', name: 'Thai', code: 'th' },
  { value: 'arabic', name: 'Arabic', code: 'ar' },
];

export const ACTIVE_TRANSLATE_PROVIDERS: ActiveTranslateProvider[] = [
  'google',
  'yandex',
  'lara',
  'deeplfree',
  'openai',
  'gemini',
  'deepl',
];

export const OPENAI_COMPATIBLE_PRESETS = [
  { id: 'openai', name: 'OpenAI', baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' },
  { id: 'gemini', name: 'Google Gemini', baseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai', model: 'gemini-2.5-flash' },
  { id: 'openrouter', name: 'OpenRouter', baseUrl: 'https://openrouter.ai/api/v1', model: 'google/gemini-2.5-flash' },
  { id: 'deepseek', name: 'DeepSeek', baseUrl: 'https://api.deepseek.com/v1', model: 'deepseek-chat' },
  { id: 'groq', name: 'Groq', baseUrl: 'https://api.groq.com/openai/v1', model: 'llama-3.3-70b-versatile' },
  { id: 'mistral', name: 'Mistral', baseUrl: 'https://api.mistral.ai/v1', model: 'mistral-small-latest' },
  { id: 'ollama', name: 'Ollama (local)', baseUrl: 'http://localhost:11434/v1', model: '' },
  { id: 'lmstudio', name: 'LM Studio (local)', baseUrl: 'http://localhost:1234/v1', model: '' },
] as const;

export interface TranslateSettings {
  provider: TextTranslateProvider;
  language: string;
  fallback: boolean;
  fallbackOrder: string;
  openaiBaseUrl: string;
  openaiApiKey: string;
  openaiModel: string;
  geminiApiKey: string;
  geminiModel: string;
  deeplApiKey: string;
  deeplTier: 'free' | 'pro';
}

export const DEFAULT_TRANSLATE_SETTINGS: TranslateSettings = {
  provider: 'google',
  language: 'ru',
  fallback: true,
  fallbackOrder: 'yandex,lara,deeplfree',
  openaiBaseUrl: 'https://api.openai.com/v1',
  openaiApiKey: '',
  openaiModel: 'gpt-4o-mini',
  geminiApiKey: '',
  geminiModel: 'gemini-2.5-flash',
  deeplApiKey: '',
  deeplTier: 'free',
};

const VALID_PROVIDERS = new Set<string>(['none', ...ACTIVE_TRANSLATE_PROVIDERS]);

export function normalizeTranslateSettings(raw: unknown): TranslateSettings {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_TRANSLATE_SETTINGS };
  const obj = raw as Record<string, unknown>;
  const str = (key: keyof TranslateSettings): string =>
    typeof obj[key] === 'string'
      ? (obj[key] as string).trim()
      : String(DEFAULT_TRANSLATE_SETTINGS[key]);
  const provider =
    typeof obj.provider === 'string' && VALID_PROVIDERS.has(obj.provider)
      ? (obj.provider as TextTranslateProvider)
      : DEFAULT_TRANSLATE_SETTINGS.provider;
  const deeplTier = obj.deeplTier === 'pro' ? 'pro' : 'free';
  return {
    provider,
    language: str('language') || DEFAULT_TRANSLATE_SETTINGS.language,
    fallback:
      typeof obj.fallback === 'boolean'
        ? obj.fallback
        : DEFAULT_TRANSLATE_SETTINGS.fallback,
    fallbackOrder: str('fallbackOrder'),
    openaiBaseUrl: str('openaiBaseUrl') || DEFAULT_TRANSLATE_SETTINGS.openaiBaseUrl,
    openaiApiKey: str('openaiApiKey'),
    openaiModel: str('openaiModel') || DEFAULT_TRANSLATE_SETTINGS.openaiModel,
    geminiApiKey: str('geminiApiKey'),
    geminiModel: str('geminiModel') || DEFAULT_TRANSLATE_SETTINGS.geminiModel,
    deeplApiKey: str('deeplApiKey'),
    deeplTier,
  };
}

export function loadTranslateSettings(): TranslateSettings {
  const raw = readModuleSetting<unknown>(
    TRANSLATE_MODULE_ID,
    SETTINGS_KEY,
    DEFAULT_TRANSLATE_SETTINGS,
  );
  return normalizeTranslateSettings(raw);
}

export function saveTranslateSettings(
  patch: Partial<TranslateSettings>,
): TranslateSettings {
  const next = normalizeTranslateSettings({
    ...loadTranslateSettings(),
    ...patch,
  });
  writeModuleSetting(TRANSLATE_MODULE_ID, SETTINGS_KEY, next);
  return next;
}

export const isFreeProvider = (provider: string): boolean =>
  ['google', 'yandex', 'lara', 'deeplfree'].includes(provider);

export function isProviderReady(
  provider: ActiveTranslateProvider,
  settings: TranslateSettings,
): boolean {
  switch (provider) {
    case 'gemini':
      return Boolean(settings.geminiApiKey);
    case 'deepl':
      return Boolean(settings.deeplApiKey);
    case 'openai':
      return Boolean(settings.openaiBaseUrl && settings.openaiModel);
    default:
      return isFreeProvider(provider);
  }
}

export function fallbackOrder(
  settings: TranslateSettings,
): ActiveTranslateProvider[] {
  const ids = String(settings.fallbackOrder || '')
    .split(',')
    .map((id) => id.trim());
  return [...new Set(ids)].filter((id): id is ActiveTranslateProvider =>
    (ACTIVE_TRANSLATE_PROVIDERS as string[]).includes(id),
  );
}

export function translationChain(
  settings: TranslateSettings,
): ActiveTranslateProvider[] {
  if (settings.provider === 'none') return [];
  const chain = [
    settings.provider,
    ...(settings.fallback ? fallbackOrder(settings) : []),
  ];
  return [...new Set(chain)].filter((provider) =>
    isProviderReady(provider, settings),
  );
}

export function resolveLanguage(value: string): TranslationLanguage {
  const norm = (value || '').trim().toLowerCase();
  const byCodeOrValue = TRANSLATION_LANGUAGES.find(
    (l) => l.code && (l.code.toLowerCase() === norm || l.value === norm),
  );
  if (byCodeOrValue) return byCodeOrValue;

  const langs =
    typeof navigator !== 'undefined'
      ? [...(navigator.languages || []), navigator.language]
      : ['en'];
  for (const tag of langs) {
    if (!tag) continue;
    const parts = tag.toLowerCase().split(/[-_]/);
    const code =
      parts[0] === 'zh'
        ? parts.some((p) => ['hant', 'tw', 'hk', 'mo'].includes(p))
          ? 'zh-TW'
          : 'zh-CN'
        : parts[0];
    const match = TRANSLATION_LANGUAGES.find((l) => l.code === code);
    if (match) return match;
  }
  return TRANSLATION_LANGUAGES.find((l) => l.code === 'en')!;
}
