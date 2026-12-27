import path from 'node:path';
import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(
  readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'),
) as { version: string };

const REPO_URL = 'https://github.com/bropines/exhentai-auth-userscript';
const LATEST_SCRIPT_URL = `${REPO_URL}/releases/latest/download/exhentai-auth.user.js`;

const USERSCRIPT_HEADER = `// ==UserScript==
// @name         ExHentai Auth Guard
// @namespace    ${REPO_URL}
// @version      ${pkg.version}
// @description  Automates ExHentai/E-Hentai sign-in, guards igneous against mystery overwrites, and keeps technical cookie details tucked away until needed.
// @author       bropines
// @homepageURL  ${REPO_URL}
// @supportURL   ${REPO_URL}/issues
// @updateURL    ${LATEST_SCRIPT_URL}
// @downloadURL  ${LATEST_SCRIPT_URL}
// @match        https://exhentai.org/*
// @match        https://e-hentai.org/*
// @match        https://forums.e-hentai.org/*
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_cookie
// @connect      forums.e-hentai.org
// @connect      exhentai.org
// @connect      e-hentai.org
// @connect      api.github.com
// ==/UserScript==
`;

function userscriptHeaderPlugin(): Plugin {
  return {
    name: 'userscript-header',
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === 'chunk' && file.isEntry) {
          file.code = `${USERSCRIPT_HEADER}\n${file.code}`;
        }
      }
    },
  };
}

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  plugins: [react(), userscriptHeaderPlugin()],
  build: {
    target: 'es2022',
    outDir: 'dist',
    emptyOutDir: true,
    minify: 'esbuild',
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, 'src/main.tsx'),
      name: 'ExHentaiAuthGuard',
      formats: ['iife'],
      fileName: () => 'exhentai-auth.user.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
