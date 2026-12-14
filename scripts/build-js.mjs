import { build } from 'esbuild';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');

await build({
  entryPoints: [resolve(rootDir, 'js/main.js')],
  bundle: true,
  format: 'iife',
  target: ['es2020'],
  minify: true,
  sourcemap: false,
  outfile: resolve(rootDir, 'js/bundle.js')
});

console.log('Built js/bundle.js (IIFE)');
