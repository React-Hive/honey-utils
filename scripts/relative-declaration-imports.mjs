import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(import.meta.dirname, '../dist');

/**
 * `tsc` writes the `~/` alias into the declarations as it found it in the source
 * (`import type { Nullable } from '~/types'`), and a consumer would resolve that against its own
 * `~`, or not at all - and under `skipLibCheck` the type then falls to `any`. Rewrites every alias
 * in an emitted `.d.ts` to the relative path it stands for.
 */
const files = fs.globSync('**/*.d.ts', { cwd: DIST_DIR });

if (!files.length) {
  throw new Error(`No declarations in ${DIST_DIR}`);
}

for (const file of files) {
  const filePath = path.join(DIST_DIR, file);
  const declaration = fs.readFileSync(filePath, 'utf8');

  const rewritten = declaration.replace(
    /(from\s+|import\(\s*)(['"])~\/([^'"]+)\2/g,
    (_, prefix, quote, target) => {
      const relativePath =
        path.relative(path.dirname(filePath), path.join(DIST_DIR, target)).replaceAll('\\', '/') ||
        '.';

      return `${prefix}${quote}${relativePath.startsWith('.') ? relativePath : `./${relativePath}`}${quote}`;
    },
  );

  if (rewritten !== declaration) {
    fs.writeFileSync(filePath, rewritten);
  }
}
