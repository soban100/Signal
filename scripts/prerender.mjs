import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { SITE_URL } from '../src/seo.js';
import {
  blogPosts,
  collections,
  commQ,
  infoPages,
  pathCollections,
  topics,
} from '../src/data.js';

const DIST = path.join(process.cwd(), 'dist');
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

const staticRoutes = [
  '/', '/explore', '/topics', '/article', '/paths', '/community', '/potd',
  '/dashboard', '/bookmarks', '/profile', '/collections', '/history',
  '/privacy', '/terms', '/security',
  ...Object.keys(infoPages).map((k) => '/' + k),
  '/write', '/studio', '/settings',
];

const dynamicRoutes = [
  ...topics.map((t) => `/topics/${t.id}`),
  ...pathCollections.map((c) => `/paths/${c.id}`),
  ...commQ.map((qq) => `/community/${qq.id}`),
  ...blogPosts.map((p) => `/blog/${p.id}`),
  ...collections.map((c) => `/collections/${c.id}`),
];

const routes = [...new Set([...staticRoutes, ...dynamicRoutes])];

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function startServer(port) {
  const child = spawn('npx', ['vite', 'preview', '--port', String(port)], {
    stdio: 'ignore',
    detached: true,
  });
  for (let i = 0; i < 40; i++) {
    await wait(500);
    try {
      const res = await fetch(`http://localhost:${port}/`);
      if (res.ok) return child;
    } catch {}
  }
  throw new Error('preview server did not start');
}

const PORT = 4199;
const child = await startServer(PORT);
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox'],
});

const rendered = [];
for (const route of routes) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle0', timeout: 30000 });
  await wait(300);
  await page.waitForSelector('h1, #root > *', { timeout: 10000 });
  const html = await page.evaluate(() => '<!doctype html>' + document.documentElement.outerHTML);
  const outDir = route === '/' ? DIST : path.join(DIST, route);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'index.html'), html, 'utf8');
  rendered.push(route);
  await page.close();
}
console.log('prerendered', rendered.length, 'routes');

const notFound = await browser.newPage();
await notFound.setViewport({ width: 1440, height: 900 });
await notFound.goto(`http://localhost:${PORT}/some-nonexistent-page`, { waitUntil: 'networkidle0' });
await wait(300);
await notFound.waitForSelector('h1, #root > *', { timeout: 10000 });
const nfHtml = await notFound.evaluate(() => '<!doctype html>' + document.documentElement.outerHTML);
await writeFile(path.join(DIST, '404.html'), nfHtml, 'utf8');
await notFound.close();
console.log('404.html written');

const og = await browser.newPage();
await og.setViewport({ width: 1200, height: 630 });
await og.goto(`http://localhost:${PORT}/`, { waitUntil: 'networkidle0' });
await wait(600);
await og.screenshot({ path: path.join(DIST, 'og.png') });
await og.close();
console.log('og.png written');

await browser.close();
child.kill();

const today = new Date().toISOString().slice(0, 10);
const urls = routes
  .map((r) => `  <url><loc>${SITE_URL}${r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
await writeFile(path.join(DIST, 'sitemap.xml'), xml, 'utf8');
console.log('sitemap.xml:', routes.length, 'urls');
