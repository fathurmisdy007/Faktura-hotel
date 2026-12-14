import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const vendorDir = resolve(rootDir, 'js/vendor');

mkdirSync(vendorDir, { recursive: true });

const filesToCopy = [
  {
    src: resolve(rootDir, 'node_modules/gsap/dist/gsap.min.js'),
    dest: resolve(vendorDir, 'gsap.min.js')
  },
  {
    src: resolve(rootDir, 'node_modules/gsap/dist/ScrollTrigger.min.js'),
    dest: resolve(vendorDir, 'ScrollTrigger.min.js')
  },
  {
    src: resolve(rootDir, 'node_modules/lucide/dist/umd/lucide.min.js'),
    dest: resolve(vendorDir, 'lucide.min.js')
  }
];

for (const file of filesToCopy) {
  if (!existsSync(file.src)) {
    throw new Error(`Vendor file tidak ditemukan: ${file.src}`);
  }
  copyFileSync(file.src, file.dest);
  console.log(`Copied ${file.dest}`);
}
