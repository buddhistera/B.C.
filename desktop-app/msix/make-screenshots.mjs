// Microsoft Store screenshots (1920×1080 PNG) — ඇප් එකේම පිටු, පරිගණක ඇප් පෙනුමෙන්.
// ධාවනය (Playwright අවශ්‍යයි):  node desktop-app/msix/make-screenshots.mjs [si en …]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve, dirname, join, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url)), root = resolve(here, '..', '..');
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['si', 'en'];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer(async (q, r) => {
  const f = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  try {
    if (!f.startsWith(root + sep)) throw 0;
    const b = await readFile(f); r.writeHead(200, { 'content-type': MIME[extname(f)] || 'application/octet-stream' }); r.end(b);
  } catch { r.writeHead(404); r.end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${server.address().port}/index.html`;

const SHOTS = [
  { name: '1-calendar' },
  { name: '2-dawn-noon', open: () => window.openSunModal() },
  { name: '3-uposatha', open: () => window.openPoyaModal() },
  { name: '4-chanting', open: () => window.openChanting('pirith') },
  { name: '5-calculation', open: () => window.openCalculation(), wait: 5000 },
  { name: '6-settings', open: () => window.openSettings() },
  { name: '7-night-theme', theme: 'midnight' },
];
const browser = await chromium.launch();
await Promise.all(langs.map(async (lang) => {   // භාෂා සමාන්තරව
  const dir = join(here, 'store', 'screenshots', lang); mkdirSync(dir, { recursive: true });
  for (const s of SHOTS) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3, timezoneId: 'Asia/Colombo', locale: 'en-US' });
    await ctx.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
    await ctx.addInitScript(([l, th, place]) => {
      window.__TAURI__ = { core: { invoke: async () => null } };   // පරිගණක ඇප් පෙනුම (is-desktop-app)
      localStorage.setItem('appLang', l);
      if (th) localStorage.setItem('appTheme', th);
      localStorage.setItem('userLat', '6.9271'); localStorage.setItem('userLng', '79.8612'); localStorage.setItem('userLocName', place);
    }, [lang, s.theme || '', lang === 'si' ? 'කොළඹ' : 'Colombo']);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => console.warn(lang, s.name, e.message));
    await p.goto(base); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(2500);
    if (s.open) { await p.evaluate(s.open); await p.waitForTimeout(s.wait || 3000); }
    await p.screenshot({ path: join(dir, s.name + '.png') });
    await ctx.close();
    console.log(lang, s.name);
  }
}));
await browser.close(); server.close();
