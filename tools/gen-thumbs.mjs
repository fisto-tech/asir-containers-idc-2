import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const PAGES_DIR = path.join(ROOT, 'public', 'pages');
const THUMBS_DIR = path.join(ROOT, 'public', 'thumbs');

const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Nosifer&family=Outfit:wght@300;400;500;600;700&display=swap';

async function launchBrowser() {
  for (const channel of ['chrome', 'msedge']) {
    try {
      return await chromium.launch({ channel });
    } catch {}
  }
  return chromium.launch();
}

async function main() {
  await fs.mkdir(THUMBS_DIR, { recursive: true });
  const files = (await fs.readdir(PAGES_DIR))
    .filter((f) => f.toLowerCase().endsWith('.svg'))
    .sort();

  const server = http.createServer(async (req, res) => {
    const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (reqPath === '/render') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><html><head>
        <link rel="stylesheet" href="${GOOGLE_FONTS_URL}" />
        <style>html,body{margin:0;padding:0;background:#f7fafd;overflow:hidden;width:320px;height:398px;}
        svg{display:block;width:320px;height:398px;}</style>
      </head><body id="host"></body></html>`);
      return;
    }
    const target = path.resolve(PAGES_DIR, reqPath.replace(/^\/pages\//, ''));
    if (target.startsWith(PAGES_DIR + path.sep) && reqPath.startsWith('/pages/')) {
      try {
        const data = await fs.readFile(target);
        res.writeHead(200, { 'Content-Type': 'image/svg+xml; charset=utf-8' });
        res.end(data);
        return;
      } catch {}
    }
    res.writeHead(404);
    res.end();
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage({
      viewport: { width: 320, height: 398 },
      deviceScaleFactor: 2,
    });
    await page.goto(`${baseUrl}/render`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    for (const file of files) {
      const svgText = await fs.readFile(path.join(PAGES_DIR, file), 'utf8');
      await page.evaluate((raw) => {
        const host = document.getElementById('host');
        const doc = new DOMParser().parseFromString(raw, 'image/svg+xml');
        const svg = doc.documentElement;
        if (!svg.getAttribute('viewBox')) {
          const w = parseFloat(svg.getAttribute('width')) || 449;
          const h = parseFloat(svg.getAttribute('height')) || 558;
          svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        }
        svg.removeAttribute('width');
        svg.removeAttribute('height');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
        host.replaceChildren(svg);
      }, svgText);

      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(80);
      const pngBuf = await page.screenshot({ type: 'png' });
      const webpName = file.replace(/\.svg$/i, '.webp');
      const outPath = path.join(THUMBS_DIR, webpName);

      await sharp(pngBuf)
        .resize({ width: 320, height: 398, fit: 'cover' })
        .webp({ quality: 84, effort: 5 })
        .toFile(outPath);

      const stat = await fs.stat(outPath);
      console.log(`[gen-thumbs] ${webpName}: ${(stat.size / 1024).toFixed(1)} KB`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error('[gen-thumbs] Failed:', err);
  process.exit(1);
});

