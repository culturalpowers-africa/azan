import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const mainJs = readFileSync('main.js', 'utf8');
const css = readFileSync('styles.css', 'utf8');
const html = readFileSync('index.html', 'utf8');

// 1) Every imported image file must exist on disk.
const imports = [...mainJs.matchAll(/import\s+(\w+)\s+from\s+'\.\/images\/([^']+)'/g)];
if (!imports.length) throw new Error('No image imports found in main.js');
const constToFile = {};
for (const [, name, file] of imports) {
  constToFile[name] = file;
  if (!existsSync(join('images', file))) throw new Error(`Missing imported image: images/${file}`);
}

// 2) Every assets{} key must resolve to an existing file.
const assetsBlock = mainJs.match(/const assets = \{([\s\S]*?)\n\};/)?.[1] || '';
const assetKeys = new Set();
for (const [, key, name] of assetsBlock.matchAll(/^\s*([a-z]+):\s*(\w+),?$/gm)) {
  assetKeys.add(key);
  if (!constToFile[name]) throw new Error(`assets.${key} references unknown import ${name}`);
}
if (!assetKeys.size) throw new Error('No asset keys parsed from main.js');

// 3) Every content page imageKey must resolve.
const collect = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? collect(join(dir, e.name)) : (e.name.endsWith('.json') ? [join(dir, e.name)] : []));
const pages = collect('content/pages').map((f) => JSON.parse(readFileSync(f, 'utf8')));
for (const page of pages) {
  if (!assetKeys.has(page.imageKey)) {
    throw new Error(`${page.path}: imageKey "${page.imageKey}" is not in assets { ${[...assetKeys].join(', ')} }`);
  }
}

// 4) Every catalogue pathway must carry a valid image key.
const catalogue = mainJs.match(/const serviceCatalog = \[([\s\S]*?)\n\];/)?.[1] || '';
const catalogueImages = [...catalogue.matchAll(/image:\s*'([a-z]+)'/g)].map((m) => m[1]);
if (catalogueImages.length !== 14) throw new Error(`Expected 14 catalogue images, found ${catalogueImages.length}`);
for (const key of catalogueImages) {
  if (!assetKeys.has(key)) throw new Error(`Catalogue image key "${key}" is not in assets`);
}

// 5) Every CSS/HTML-referenced image file must exist.
for (const [source, name] of [[css, 'styles.css'], [html, 'index.html']]) {
  for (const [, file] of source.matchAll(/images\/([a-z0-9-]+\.jpg)/g)) {
    if (!existsSync(join('images', file))) throw new Error(`${name} references missing images/${file}`);
  }
}

console.log(`Images valid: ${imports.length} imports, ${assetKeys.size} asset keys, ${pages.length} content pages, ${catalogueImages.length} catalogue pathways — every picture resolves.`);
