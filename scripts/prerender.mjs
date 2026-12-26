import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const indexFile = path.join(distDir, 'index.html');
const ssrDir = path.join(root, 'dist-ssr');

async function main() {
  const template = await fs.readFile(indexFile, 'utf8');

  if (!template.includes('<div id="root"></div>')) {
    throw new Error('No se encontró el contenedor <div id="root"></div> en dist/index.html');
  }

  const ssrFiles = await fs.readdir(ssrDir);
  const entryFile = ssrFiles.find(
    (file) => file.startsWith('entry-server') && (file.endsWith('.js') || file.endsWith('.mjs'))
  );

  if (!entryFile) {
    throw new Error('No se encontró el bundle SSR entry-server en dist-ssr');
  }

  const { render } = await import(pathToFileURL(path.join(ssrDir, entryFile)).href);
  const appHtml = render();

  if (!appHtml || !appHtml.includes('Jose Luis Guzman')) {
    throw new Error('El render SSR no produjo el contenido esperado');
  }

  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  await fs.writeFile(indexFile, html, 'utf8');
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(`Prerender listo: dist/index.html (${appHtml.length} caracteres de HTML renderizado).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
