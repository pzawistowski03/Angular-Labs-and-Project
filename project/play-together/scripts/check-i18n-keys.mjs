// Verifies that every statically referenced translation key
// (e.g. 'POST.FORM.TITLE') exists in the translation files and reports keys
// that are never referenced. Keys built dynamically (e.g. 'ERROR.' + code)
// cannot be detected, so unused keys are only listed as a warning.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname.replace(
  /^\/([A-Za-z]:)/,
  '$1'
);
const i18nDir = join(root, 'public', 'assets', 'i18n');

function flatten(tree, prefix = '') {
  return Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string'
      ? [prefix + key]
      : flatten(value, `${prefix}${key}.`)
  );
}

function sourceFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return sourceFiles(path);
    }

    return /\.(ts|html)$/.test(name) && !name.endsWith('.spec.ts')
      ? [path]
      : [];
  });
}

const keys = new Set(
  flatten(JSON.parse(readFileSync(join(i18nDir, 'en.json'), 'utf8')))
);
const keyPattern = /['"`]([A-Z][A-Z0-9_]*(?:\.[A-Z][A-Z0-9_]*)+)['"`]/g;
const used = new Map();

for (const file of sourceFiles(join(root, 'src'))) {
  const text = readFileSync(file, 'utf8');
  for (const [, key] of text.matchAll(keyPattern)) {
    used.set(key, [...(used.get(key) ?? []), file.replace(root, '')]);
  }
}

const missing = [...used.keys()].filter((key) => !keys.has(key));
const unused = [...keys].filter((key) => !used.has(key));

if (unused.length) {
  console.warn(
    `Possibly unused keys (${unused.length}, dynamic keys are not detected):`
  );
  unused.forEach((key) => console.warn(`  ${key}`));
}

if (missing.length) {
  console.error('Keys used in the code but missing from en.json:');
  missing.forEach((key) => console.error(`  ${key}  (${used.get(key)[0]})`));
  process.exit(1);
}

console.log(`OK: ${used.size} translation keys referenced, all defined.`);
