/**
 * Production build → build/
 *
 *  1. client bundle
 *  2. the page rendered to static HTML inside index.html, so content is there
 *     before (and without) JavaScript
 *  3. service worker, whose precache list is taken from the finished files
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { build } from 'vite';
import { injectManifest } from 'workbox-build';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'build');
const temp = path.join(root, 'node_modules', '.cache', 'aes-build');

const replaceOnce = (text, search, replacement) => {
  if (text.split(search).length !== 2) throw new Error(`Build: expected exactly one "${search}" in index.html`);
  return text.replace(search, () => replacement);
};

await fs.rm(temp, { recursive: true, force: true });

const client = await build({ root });

await build({ root, logLevel: 'warn', build: { ssr: 'src/entry-server.jsx', outDir: path.join(temp, 'ssr'), copyPublicDir: false } });
const { render } = await import(pathToFileURL(path.join(temp, 'ssr', 'entry-server.js')));

const font = client.output.find(({ fileName }) => /Archivo-sk.*\.woff2$/.test(fileName));
if (!font) throw new Error('Build: the Archivo font is missing from the bundle');

const page = path.join(out, 'index.html');
let html = await fs.readFile(page, 'utf8');
html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${render()}</div>`);
html = replaceOnce(html, '</title>', `</title>\n  <link rel="preload" as="font" type="font/woff2" crossorigin href="/${font.fileName}">`);
await fs.writeFile(page, html);

await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: 'warn',
  build: {
    outDir: path.join(temp, 'sw'),
    rolldownOptions: { input: 'src/service-worker.js', output: { entryFileNames: 'service-worker.js', codeSplitting: false } }
  }
});
const { count, size } = await injectManifest({
  swSrc: path.join(temp, 'sw', 'service-worker.js'),
  swDest: path.join(out, 'service-worker.js'),
  globDirectory: out,
  globPatterns: ['index.html', 'static/**/*.{js,css,avif,webp,woff2}'],
  dontCacheBustURLsMatching: /^static\//
});

console.log(`Prerendered index.html; service worker precaches ${count} files (${Math.round(size / 1024)} kB)`);
