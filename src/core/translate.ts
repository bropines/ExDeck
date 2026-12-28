import { gmRequest } from './gm';
import {
  loadTranslateSettings,
  resolveLanguage,
  translationChain,
  type ActiveTranslateProvider,
  type TranslateSettings,
} from './translateSettings';

const GOOGLE_API_URL = 'https://translate-pa.googleapis.com/v1/translateHtml';
const GOOGLE_API_KEY = 'AIzaSyATBXajvzQLTDHEQbcpq0Ihe0vWDHmO520';
const YANDEX_API_URL =
  'https://browser.translate.yandex.net/api/v1/tr.json/translate';
const YANDEX_USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/148.0.0.0 YaBrowser/26.6.0.0 Safari/537.36';
const LARA_API_URL = 'https://webapi.laratranslate.com/translate';
const DEEPL_FREE_API_URL = 'https://oneshot-free.www.deepl.com/v1/translate';

const LARA_MAX_CHARS = 4500;
const DEEPL_FREE_MAX_CHARS = 1500;
const BATCH_CHARS = 4000;
const BATCH_LINES = 100;
const CACHE_MAX = 200;
const CHAIN_TIMEOUT_MS = 15000;
const CHAIN_LLM_TIMEOUT_MS = 120000;

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: '\u00a0',
};

const cache = new Map<string, string>();

const escapeHtml = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function decodeHtmlEntities(text: string): string {
  return text.replace(
    /&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,
    (match, entity: string) => {
      if (entity[0] === '#') {
        const isHex = entity[1]?.toLowerCase() === 'x';
        const code = Number.parseInt(
          isHex ? entity.slice(2) : entity.slice(1),
          isHex ? 16 : 10,
        );
        return code >= 0 && code <= 0x10ffff
          ? String.fromCodePoint(code)
          : match;
      }
      return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
    },
  );
}

const llmInstruction = (languageName: string): string =>
  `You are a professional translator. Translate the text from the user into ${languageName}. ` +
  'Preserve line breaks, formatting, URLs, names and emoji. Reply with the translation only, without explanations or quotes.';

export function splitText(text: string, max: number): string[] {
  const pieces: string[] = [];
  let rest = text;
  while (rest.length > max) {
    const head = rest.slice(0, max);
    let cut = head.lastIndexOf('\n') + 1;
    for (const pattern of [/[.!?。！？]+\s*/g, /\s+/g]) {
      if (cut) break;
      const last = [...head.matchAll(pattern)].pop();
      if (last && last.index !== undefined) cut = last.index + last[0].length;
    }
    if (!cut) cut = /[\uD800-\uDBFF]$/.test(head) ? max - 1 : max;
    pieces.push(rest.slice(0, cut));
    rest = rest.slice(cut);
  }
  if (rest) pieces.push(rest);
  return pieces;
}

async function translateByLines(
  text: string,
  translateBatch: (lines: string[]) => Promise<string[]>,
): Promise<string> {
  const lines = text.split('\n');
  const pending = lines
    .map((line, index) => ({ line, index }))
    .filter(({ line }) => line.trim().length > 0);

  for (let start = 0; start < pending.length; ) {
    let end = start;
    let chars = 0;
    while (
      end < pending.length &&
      end - start < BATCH_LINES &&
      (end === start || chars + (pending[end]?.line.length ?? 0) <= BATCH_CHARS)
    ) {
      chars += pending[end]?.line.length ?? 0;
      end += 1;
    }
    const batch = pending.slice(start, end);
    const translated = await translateBatch(batch.map(({ line }) => line));
    batch.forEach(({ index }, i) => {
      const val = translated[i];
      if (val) lines[index] = val;
    });
    start = end;
  }

  return lines.join('\n');
}

async function translateByPieces(
  text: string,
  max: number,
  translatePiece: (piece: string) => Promise<string>,
): Promise<string> {
  let result = '';
  for (const piece of splitText(text, max)) {
    const body = piece.trim();
    if (!body) {
      result += piece;
      continue;
    }
    const start = piece.indexOf(body);
    result +=
      piece.slice(0, start) +
      (await translatePiece(body)).trim() +
      piece.slice(start + body.length);
  }
  return result;
}

async function translateGoogle(
  lines: string[],
  targetCode: string,
  timeout = CHAIN_TIMEOUT_MS,
): Promise<string[]> {
  const res = await gmRequest({
    method: 'POST',
    url: GOOGLE_API_URL,
    headers: {
      'Content-Type': 'application/json+protobuf',
      'X-Goog-API-Key': GOOGLE_API_KEY,
    },
    data: JSON.stringify([[lines.map(escapeHtml), 'auto', targetCode], 'wt_lib']),
    withCredentials: false,
    timeout,
  });
  const parsed = JSON.parse(res.responseText) as unknown;
  const translations = Array.isArray(parsed) ? parsed[0] : null;
  if (!Array.isArray(translations)) {
    throw new Error('Unexpected response from Google Translate');
  }
  return translations.map((item) => decodeHtmlEntities(String(item ?? '')));
}

async function translateYandex(
  lines: string[],
  targetCode: string,
  timeout = CHAIN_TIMEOUT_MS,
): Promise<string[]> {
  const lang = targetCode.split('-')[0] || targetCode;
  const res = await gmRequest({
    method: 'POST',
    url: `${YANDEX_API_URL}?srv=browser_video_translation&lang=${encodeURIComponent(lang)}`,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': YANDEX_USER_AGENT,
    },
    data: new URLSearchParams(lines.map((line) => ['text', line])).toString(),
    withCredentials: false,
    timeout,
  });
  const data = JSON.parse(res.responseText) as {
    code?: number;
    text?: unknown;
    message?: string;
  };
  if (data?.code !== 200 || !Array.isArray(data.text)) {
    throw new Error(data?.message || `Yandex Translate error ${data?.code}`);
  }
  return data.text.map((item) => String(item ?? ''));
}

async function translateLara(
  text: string,
  targetCode: string,
  timeout = CHAIN_TIMEOUT_MS,
): Promise<string> {
  const target =
    targetCode === 'zh-CN'
      ? 'zh-Hans'
      : targetCode === 'zh-TW'
        ? 'zh-Hant'
        : targetCode;
  const res = await gmRequest({
    method: 'POST',
    url: LARA_API_URL,
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    data: JSON.stringify({ q: text, source: '', target, instructions: [] }),
    withCredentials: false,
    timeout,
  });
  const data = JSON.parse(res.responseText) as {
    content?: { translation?: string };
    error?: { message?: string };
  };
  const output = data?.content?.translation;
  if (typeof output !== 'string' || !output) {
    throw new Error(data?.error?.message || 'Unexpected response from Lara');
  }
  return output;
}

const DEEPL_FREE_CODES: Record<string, string> = {
  en: 'en-US',
  pt: 'pt-PT',
  'zh-CN': 'zh-Hans',
  'zh-TW': 'zh-Hant',
};

async function translateDeepLFree(
  text: string,
  targetCode: string,
  timeout = CHAIN_TIMEOUT_MS,
): Promise<string> {
  if (targetCode === 'th') {
    throw new Error('Thai is not supported by DeepL Free');
  }
  const res = await gmRequest({
    method: 'POST',
    url: DEEPL_FREE_API_URL,
    headers: { 'Content-Type': 'application/json' },
    data: JSON.stringify({
      text: [text],
      target_lang: DEEPL_FREE_CODES[targetCode] ?? targetCode,
      usage_type: 'translate',
    }),
    withCredentials: false,
    timeout,
  });
  const data = JSON.parse(res.responseText) as {
    translations?: Array<{ text?: string }>;
    message?: string;
  };
  const output = data?.translations?.[0]?.text;
  if (typeof output !== 'string' || !output) {
    throw new Error(data?.message || 'Unexpected response from DeepL Free');
  }
  return output;
}

function deeplTargetCode(code: string): string {
  const upper = code.toUpperCase();
  if (upper === 'EN') return 'EN-US';
  if (upper === 'PT') return 'PT-PT';
  if (upper.startsWith('ZH')) return upper === 'ZH-TW' ? 'ZH-HANT' : 'ZH-HANS';
  return upper;
}

async function translateDeepL(
  text: string,
  targetCode: string,
  settings: TranslateSettings,
  timeout = CHAIN_TIMEOUT_MS,
): Promise<string> {
  if (!settings.deeplApiKey) throw new Error('DeepL API key is missing');
  const baseUrl =
    settings.deeplTier === 'pro'
      ? 'https://api.deepl.com'
      : 'https://api-free.deepl.com';
  const res = await gmRequest({
    method: 'POST',
    url: `${baseUrl}/v2/translate`,
    headers: {
      Authorization: `DeepL-Auth-Key ${settings.deeplApiKey}`,
      'Content-Type': 'application/json',
    },
    data: JSON.stringify({
      text: [text],
      target_lang: deeplTargetCode(targetCode),
    }),
    withCredentials: false,
    timeout,
  });
  const data = JSON.parse(res.responseText) as {
    translations?: Array<{ text?: string }>;
  };
  const output = data?.translations?.[0]?.text;
  if (!output) throw new Error('Invalid response from DeepL API');
  return output.trim();
}

async function translateGemini(
  text: string,
  languageName: string,
  settings: TranslateSettings,
  timeout = CHAIN_LLM_TIMEOUT_MS,
): Promise<string> {
  if (!settings.geminiApiKey) throw new Error('Gemini API key is missing');
  const model = settings.geminiModel || 'gemini-2.5-flash';
  const res = await gmRequest({
    method: 'POST',
    url: `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': settings.geminiApiKey,
    },
    data: JSON.stringify({
      systemInstruction: { parts: [{ text: llmInstruction(languageName) }] },
      contents: [{ role: 'user', parts: [{ text }] }],
    }),
    withCredentials: false,
    timeout,
  });
  const data = JSON.parse(res.responseText) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const output = data?.candidates?.[0]?.content?.parts
    ?.map((p) => p.text || '')
    .join('');
  if (!output) throw new Error('Invalid response from Gemini API');
  return output.trim();
}

async function translateOpenAiCompatible(
  text: string,
  languageName: string,
  settings: TranslateSettings,
  timeout = CHAIN_LLM_TIMEOUT_MS,
): Promise<string> {
  const baseUrl = (settings.openaiBaseUrl || '').trim().replace(/\/+$/, '');
  if (!baseUrl) throw new Error('OpenAI base URL is missing');
  if (!settings.openaiModel) throw new Error('OpenAI model is missing');

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (settings.openaiApiKey) {
    headers.Authorization = `Bearer ${settings.openaiApiKey}`;
  }

  const res = await gmRequest({
    method: 'POST',
    url: `${baseUrl}/chat/completions`,
    headers,
    data: JSON.stringify({
      model: settings.openaiModel,
      temperature: 0.2,
      messages: [
        { role: 'system', content: llmInstruction(languageName) },
        { role: 'user', content: text },
      ],
    }),
    withCredentials: false,
    timeout,
  });
  const data = JSON.parse(res.responseText) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const output = data?.choices?.[0]?.message?.content;
  if (typeof output !== 'string' || !output.trim()) {
    throw new Error('Invalid response from OpenAI-compatible API');
  }
  return output.replace(/^\s*<think>[\s\S]*?<\/think>/i, '').trim();
}

function translateWith(
  provider: ActiveTranslateProvider,
  text: string,
  settings: TranslateSettings,
  targetLangOverride?: string,
): Promise<string> {
  const lang = resolveLanguage(targetLangOverride || settings.language);
  const timeout =
    provider === 'openai' || provider === 'gemini'
      ? CHAIN_LLM_TIMEOUT_MS
      : CHAIN_TIMEOUT_MS;
  switch (provider) {
    case 'google':
      return translateByLines(text, (lines) =>
        translateGoogle(lines, lang.code, timeout),
      );
    case 'yandex':
      return translateByLines(text, (lines) =>
        translateYandex(lines, lang.code, timeout),
      );
    case 'lara':
      return translateByPieces(text, LARA_MAX_CHARS, (piece) =>
        translateLara(piece, lang.code, timeout),
      );
    case 'deeplfree':
      return translateByPieces(text, DEEPL_FREE_MAX_CHARS, (piece) =>
        translateDeepLFree(piece, lang.code, timeout),
      );
    case 'deepl':
      return translateDeepL(text, lang.code, settings, timeout);
    case 'gemini':
      return translateGemini(text, lang.name, settings, timeout);
    case 'openai':
      return translateOpenAiCompatible(text, lang.name, settings, timeout);
  }
}

export async function translateText(
  text: string,
  targetLangOverride?: string,
): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return text;
  const settings = loadTranslateSettings();
  const chain = translationChain(settings);
  if (chain.length === 0) {
    throw new Error('No translation provider is configured');
  }
  const lang = resolveLanguage(targetLangOverride || settings.language);
  const cacheKey = `${chain.join(',')}\u0000${lang.code}\u0000${trimmed}`;
  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const failures: string[] = [];
  for (const provider of chain) {
    try {
      const translated = await translateWith(
        provider,
        text,
        settings,
        lang.code,
      );
      if (translated.trim()) {
        if (cache.size >= CACHE_MAX) {
          const oldest = cache.keys().next();
          if (!oldest.done) cache.delete(oldest.value);
        }
        cache.set(cacheKey, translated);
        return translated;
      }
      failures.push(`${provider}: empty response`);
    } catch (err) {
      failures.push(
        `${provider}: ${err instanceof Error ? err.message : String(err)}`,
      );
    }
  }

  throw new Error(failures.join('; ') || 'Translation failed');
}
