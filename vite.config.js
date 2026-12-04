import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const GLB_SOURCE_DIR = path.resolve(__dirname, 'src/GLB');

function createGlbMiddleware() {
  return (req, res, next) => {
    const urlPath = (req.url || '').split('?')[0];
    if (!urlPath.startsWith('/GLB/')) return next();

    const rel = decodeURIComponent(urlPath.slice('/GLB/'.length));
    const filePath = path.resolve(GLB_SOURCE_DIR, rel);
    if (
      !filePath.startsWith(GLB_SOURCE_DIR + path.sep) ||
      !fs.existsSync(filePath) ||
      !fs.statSync(filePath).isFile()
    ) {
      return next();
    }

    const stat = fs.statSync(filePath);
    const total = stat.size;
    res.setHeader('Content-Type', 'model/gltf-binary');
    res.setHeader('Accept-Ranges', 'bytes');
    res.setHeader('Cache-Control', 'public, max-age=3600');

    const range = req.headers.range;
    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);
      if (match) {
        const start = match[1] ? parseInt(match[1], 10) : 0;
        const end = match[2] ? Math.min(parseInt(match[2], 10), total - 1) : total - 1;
        if (start <= end && start < total) {
          res.statusCode = 206;
          res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
          res.setHeader('Content-Length', end - start + 1);
          if (req.method === 'HEAD') return res.end();
          fs.createReadStream(filePath, { start, end }).pipe(res);
          return;
        }
      }
    }

    res.statusCode = 200;
    res.setHeader('Content-Length', total);
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(filePath).pipe(res);
  };
}

function glbAssetsPlugin() {
  let outDir = path.resolve(__dirname, 'dist');
  return {
    name: 'asir-glb-assets',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(createGlbMiddleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(createGlbMiddleware());
    },
    closeBundle() {
      if (fs.existsSync(GLB_SOURCE_DIR)) {
        fs.cpSync(GLB_SOURCE_DIR, path.join(outDir, 'GLB'), { recursive: true });
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), glbAssetsPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
});
