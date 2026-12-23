import fs from 'node:fs';
import path from 'node:path';

const ASSET_EXT = 'png|jpe?g|webp|gif|svg|ico|mp3|wav|ogg|mp4|webm|pdf|woff2?|ttf|json|txt|md';
// A quoted or url()-wrapped absolute path ending in an asset extension.
const REF_RE = new RegExp(`["'\`(](/[A-Za-z0-9_\\-./]+\\.(?:${ASSET_EXT}))(?=[?#"'\`)\\s])`, 'g');
const SCAN_EXT = /\.(tsx?|jsx?|css|json|html)$/;

const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (SCAN_EXT.test(entry.name)) out.push(p);
  }
  return out;
};

/**
 * Find absolute asset paths referenced from source/config that have no file in
 * public/. Dynamic paths (template literals with ${}) are not checked.
 */
export function findMissingAssets(projectRoot) {
  const files = [
    ...walk(path.join(projectRoot, 'src')),
    ...walk(path.join(projectRoot, 'shared-config')),
    path.join(projectRoot, 'index.html'),
  ].filter(f => fs.existsSync(f));
  const missing = [];
  for (const file of files) {
    const text = fs.readFileSync(file, 'utf8');
    for (const match of text.matchAll(REF_RE)) {
      const ref = match[1];
      if (!fs.existsSync(path.join(projectRoot, 'public', ref))) {
        missing.push({ file: path.relative(projectRoot, file).split(path.sep).join('/'), ref });
      }
    }
  }
  return missing;
}
