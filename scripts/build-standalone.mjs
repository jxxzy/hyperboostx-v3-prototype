import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const shell = read('index.html');
const css = read('assets/styles.css');
const data = read('data/catalog.js');
const app = read('assets/app.js');

const standalone = shell
  .replace('<link rel="stylesheet" href="assets/styles.css">', `<style>${css}</style>`)
  .replace('<script src="data/catalog.js"></script>\n  <script src="assets/app.js"></script>', `<script>${data}</script>\n  <script>${app}</script>`)
  .replace(/\s+href="assets\/styles\.css"/g, '')
  .replace(/\s+src="(?:data\/catalog\.js|assets\/app\.js)"/g, '');

fs.writeFileSync(path.join(root, 'HyperBoostX-V3-Unified-Standalone.html'), standalone);
console.log('Built HyperBoostX-V3-Unified-Standalone.html from index.html, assets/styles.css, data/catalog.js, and assets/app.js');
