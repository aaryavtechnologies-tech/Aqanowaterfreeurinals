import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const distHtml = path.resolve('dist/index.dev.html');
const targetHtml = path.resolve('dist/index.html');
if (fs.existsSync(distHtml)) {
  fs.copyFileSync(distHtml, targetHtml);
}

// Ensure folders exist
if (!fs.existsSync(path.resolve('assets'))) {
  fs.mkdirSync(path.resolve('assets'), { recursive: true });
}
if (!fs.existsSync(path.resolve('public/assets'))) {
  fs.mkdirSync(path.resolve('public/assets'), { recursive: true });
}

// Copy compiled bundles to assets/ and public/assets/
const appJs = path.resolve('dist/assets/app.js');
const appCss = path.resolve('dist/assets/app.css');

const hashFile = (filePath) => {
  if (!fs.existsSync(filePath)) return Date.now().toString(36);
  const data = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(data).digest('hex').slice(0, 8);
};

const jsHash = hashFile(appJs);
const cssHash = hashFile(appCss);

if (fs.existsSync(appJs)) {
  fs.copyFileSync(appJs, path.resolve('assets/app.js'));
  fs.copyFileSync(appJs, path.resolve('public/assets/app.js'));
}
if (fs.existsSync(appCss)) {
  fs.copyFileSync(appCss, path.resolve('assets/app.css'));
  fs.copyFileSync(appCss, path.resolve('public/assets/app.css'));
}

const injectCacheBusting = (filePath) => {
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, 'utf8');
  html = html.replace(/\/assets\/app\.js(\?v=[a-zA-Z0-9]+)?/g, `/assets/app.js?v=${jsHash}`);
  html = html.replace(/\/assets\/app\.css(\?v=[a-zA-Z0-9]+)?/g, `/assets/app.css?v=${cssHash}`);
  fs.writeFileSync(filePath, html, 'utf8');
};

// Update root HTML entry files and dist equivalents
['index.html', '404.html', 'dist/index.html', 'dist/index.dev.html'].forEach((rel) => {
  injectCacheBusting(path.resolve(rel));
});

if (fs.existsSync(path.resolve('404.html'))) {
  fs.copyFileSync(path.resolve('404.html'), path.resolve('dist/404.html'));
}

// Ensure route directories exist in dist and receive cache-busted HTML
const routes = ['about', 'features', 'applications', 'how-it-works', 'live-demo', 'contact', 'products'];
routes.forEach((r) => {
  const dir = path.resolve(`dist/${r}`);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const srcHtml = path.resolve(`${r}/index.html`);
  if (fs.existsSync(srcHtml)) {
    injectCacheBusting(srcHtml);
    fs.copyFileSync(srcHtml, path.join(dir, 'index.html'));
  }
});

// Ensure Cloudflare Pages config files are in dist/
['_headers', '_redirects'].forEach((cfg) => {
  const srcCfg = path.resolve(cfg);
  if (fs.existsSync(srcCfg)) {
    fs.copyFileSync(srcCfg, path.resolve(`dist/${cfg}`));
  }
});

console.log(`✓ Postbuild: synced production assets (app.js?v=${jsHash}, app.css?v=${cssHash})`);
