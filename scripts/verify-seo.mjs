import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = await fs.readFile(path.join(root, 'dist', 'index.html'), 'utf8');

const rootStart = html.indexOf('<div id="root">');
const bodyEnd = html.indexOf('</body>', rootStart);
const rendered = rootStart !== -1 && bodyEnd !== -1 ? html.slice(rootStart, bodyEnd) : '';

const checks = [
  ['Título con nombre completo', /<title>[^<]*Jose Luis Guzman/i.test(html)],
  ['Meta description', /<meta\s+name="description"\s+content="[^"]*Web, Mobile & AI/i.test(html)],
  ['Canonical a portfolio.ruisu.tech', /<link\s+rel="canonical"\s+href="https:\/\/portfolio\.ruisu\.tech\/"/i.test(html)],
  ['Open Graph completo', /property="og:title"/.test(html) && /property="og:description"/.test(html) && /property="og:image"/.test(html) && /property="og:url"/.test(html)],
  ['Twitter Card', /name="twitter:card"\s+content="summary_large_image"/.test(html)],
  ['JSON-LD Person', /"@type":\s*"Person"/.test(html) && /"name":\s*"Jose Luis Guzman"/.test(html)],
  ['Contenido SSR presente', rendered.includes('<main') && rendered.includes('Jose Luis Guzman')],
  ['Especialidad en HTML inicial', rendered.includes('Web, Mobile & AI') || html.includes('Web, Mobile & AI')],
  ['Caso Fimaza con demo', rendered.includes('Fimaza') && rendered.includes('https://fimaza.ruisu.tech')],
  ['Caso NextWAIFU', rendered.includes('NextWAIFU') && html.includes('waifu.ruisu.tech')],
  ['Caso Huella con demo', rendered.includes('Huella') && rendered.includes('https://huella.ruisu.tech')],
  ['Proyecto ConverSAfe', rendered.includes('ConverSAfe') && rendered.includes('ConverSAfe-AI-Powered')],
  ['Enlace de descarga de CV', rendered.includes('CV_Jose_Luis_Guzman.pdf')],
  ['Enlace a ruisu.tech', /href="https:\/\/ruisu\.tech"/.test(rendered)],
  ['Sin referencias heredadas www.ruisu.tech', !html.includes('www.ruisu.tech')],
];

let failed = 0;
for (const [label, ok] of checks) {
  console.log(`${ok ? 'OK ' : 'FAIL'}  ${label}`);
  if (!ok) failed += 1;
}

if (failed > 0) {
  console.error(`\n${failed} verificación(es) fallaron.`);
  process.exit(1);
}

console.log('\nTodas las verificaciones SEO y de prerender pasaron.');
