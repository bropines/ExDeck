import { bundledRu } from './src/i18n/bundledRu';
import path from 'node:path';
import { readFileSync, realpathSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

const ROOT_DIR = realpathSync.native(__dirname);
const pkg = JSON.parse(
  readFileSync(path.resolve(ROOT_DIR, 'package.json'), 'utf-8'),
) as { version: string };

const REPO_URL = 'https://github.com/bropines/ExDeck';
const LATEST_SCRIPT_URL =
  'https://github.com/bropines/ExDeck/releases/latest/download/exdeck.user.js';

// Local betas must also install before a matching release asset exists.
const splitLocale = !pkg.version.includes('-') || process.env.EXDECK_EXTERNAL_LOCALE === '1';
const localeHeader = splitLocale
  ? '// @grant        GM_getResourceText\n// @resource     exdeckRu ' + REPO_URL +
    '/releases/download/v' + pkg.version + '/exdeck.ru.json\n'
  : '';

const USERSCRIPT_HEADER = `// ==UserScript==
// @name         ExDeck
// @namespace    https://github.com/bropines/exhentai-auth-userscript
// @version      ${pkg.version}
// @description  ExDeck — modular ExHentai / E-Hentai suite: auth & cookie guard, shadcn/ui theme, tag autocomplete & chips, visited tracker & regex filters, infinite scroll & perks, page enhancer, and favorites export.
// @author       bropines
// @homepageURL  ${REPO_URL}
// @supportURL   ${REPO_URL}/issues
// @updateURL    ${LATEST_SCRIPT_URL}
// @downloadURL  ${LATEST_SCRIPT_URL}
// @match        https://exhentai.org/*
// @match        https://e-hentai.org/*
// @match        https://upld.exhentai.org/*
// @match        https://upld.e-hentai.org/*
// @match        https://forums.e-hentai.org/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
${localeHeader}// @grant        GM_cookie
// @connect      hath.network
// @connect      ehgt.org
// @connect      forums.e-hentai.org
// @connect      exhentai.org
// @connect      e-hentai.org
// @connect      upld.e-hentai.org
// @connect      api.e-hentai.org
// @connect      panda.chaika.moe
// @connect      nhentai.net
// @connect      nyaa.si
// @connect      sukebei.nyaa.si
// @connect      api.github.com
// @connect      lensfrontend-pa.googleapis.com
// @connect      translate-pa.googleapis.com
// @connect      browser.translate.yandex.net
// @connect      *
// ==/UserScript==
`;

function userscriptWrapperPlugin(): Plugin {
  return {
    name: 'userscript-wrapper',
    enforce: 'pre',
    load(id) {
      if (splitLocale && id.replaceAll('\\', '/').endsWith('/src/i18n/bundledRu.ts')) {
        return 'export const bundledRu = null;';
      }
    },
    generateBundle(_options, bundle) {
      this.emitFile({ type:'asset', fileName:'exdeck.ru.json', source:JSON.stringify(bundledRu) });
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk' && file.isEntry) {
          file.code = [
            USERSCRIPT_HEADER,
            ';(function () {',
            '  if (window.__ehxUserscriptLoaded) return;',
            '  window.__ehxUserscriptLoaded = true;',
            '  try {',
            file.code,
            '  } catch (error) {',
            '    console.error("[ExDeck] failed to start", error);',
            '  }',
            '})();',
            '',
          ].join('\n');
        }
      }
    },
  };
}

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(ROOT_DIR, 'src'),
    },
  },
  define: {
    __EHX_VERSION__: JSON.stringify(pkg.version),
  },
  plugins: [userscriptWrapperPlugin()],
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'esbuild',
    lib: {
      entry: path.resolve(ROOT_DIR, 'src/index.ts'),
      name: 'EhxUserscript',
      formats: ['iife'],
      fileName: () => 'exdeck.user.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
