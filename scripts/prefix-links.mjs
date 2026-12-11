// Prefix root-relative HTML/CSS URLs when the site is built for a GitHub Pages
// project path (for example /ucaug-preview/). Production builds (BASE_PATH=/)
// are left untouched.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const rawBase = process.env.BASE_PATH || '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/+|\/+$/g, '')}/`;

if (base === '/') {
  console.log('BASE_PATH is / — no link prefixing needed.');
  process.exit(0);
}

const root = path.resolve('dist');

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
}

function prefix(url) {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  if (url === base || url.startsWith(base)) return url;
  return base + url.slice(1);
}

const attrPattern = /\b(href|src|action)="(\/(?!\/)[^"]*)"/g;
const srcsetPattern = /\bsrcset="([^"]+)"/g;
const cssUrlPattern = /url\((['"]?)(\/(?!\/)[^)'"]+)\1\)/g;

let filesChanged = 0;

for (const file of await walk(root)) {
  const extension = path.extname(file);
  if (!['.html', '.css'].includes(extension)) continue;

  const original = await readFile(file, 'utf8');
  let output = original;

  if (extension === '.html') {
    output = output.replace(attrPattern, (match, attribute, url) => `${attribute}="${prefix(url)}"`);
    output = output.replace(srcsetPattern, (match, value) => {
      const entries = value.split(',').map((part) => {
        const pieces = part.trim().split(/\s+/);
        const url = pieces.shift() || '';
        return [prefix(url), ...pieces].join(' ');
      });
      return `srcset="${entries.join(', ')}"`;
    });
  } else {
    output = output.replace(cssUrlPattern, (match, quote, url) => `url(${quote}${prefix(url)}${quote})`);
  }

  if (output !== original) {
    await writeFile(file, output);
    filesChanged += 1;
  }
}

console.log(`Prefixed root URLs with "${base}" in ${filesChanged} file(s).`);
