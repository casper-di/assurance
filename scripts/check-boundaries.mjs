// Vérifie les frontières entre couches (futurs packages du monorepo).
// Règle : une couche ne peut importer que les couches listées dans ALLOWED.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';

const SRC = fileURLToPath(new URL('../src/', import.meta.url));
const ALLOWED = {
  'design-system': ['design-system'],
  lib: ['lib', 'config'],
  config: ['config'],
  content: ['content', 'lib', 'config'],
  site: ['site', 'design-system', 'content', 'lib', 'config'],
  features: ['features', 'site', 'design-system', 'content', 'lib', 'config'],
  app: ['app', 'features', 'site', 'design-system', 'content', 'lib', 'config'],
};
const ALIAS = { '@ds': 'design-system', '@site': 'site', '@content': 'content', '@features': 'features', '@lib': 'lib', '@config': 'config' };

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : /\.(ts|tsx)$/.test(f) ? [p] : [];
  });
}

let errors = 0;
for (const file of walk(SRC)) {
  const layer = relative(SRC, file).split(sep)[0];
  const allowed = ALLOWED[layer];
  if (!allowed) continue;
  const src = readFileSync(file, 'utf8');
  for (const m of src.matchAll(/from\s+['"](@\w+)\//g)) {
    const target = ALIAS[m[1]];
    if (target && !allowed.includes(target)) {
      console.error(`✗ ${relative(SRC, file)} importe "${m[1]}" (${target}) : interdit pour la couche "${layer}".`);
      errors++;
    }
  }
}
if (errors) process.exit(1);
console.log('✓ Frontières entre couches respectées.');
