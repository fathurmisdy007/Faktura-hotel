import { defineConfig } from 'vite';
import { cpSync, copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

function copyStaticFolders() {
  return {
    name: 'copy-static-folders',
    closeBundle() {
      const rootDir = __dirname;
      const distDir = resolve(rootDir, 'dist');
      const folderCopies = [
        { src: resolve(rootDir, 'assets'), dest: resolve(distDir, 'assets') },
        { src: resolve(rootDir, 'js/vendor'), dest: resolve(distDir, 'js/vendor') },
        { src: resolve(rootDir, 'docs'), dest: resolve(distDir, 'docs') }
      ];

      for (const item of folderCopies) {
        if (existsSync(item.src)) {
          mkdirSync(item.dest, { recursive: true });
          cpSync(item.src, item.dest, { recursive: true });
        }
      }

      const bundleSrc = resolve(rootDir, 'js/bundle.js');
      const bundleDest = resolve(distDir, 'js/bundle.js');
      if (existsSync(bundleSrc)) {
        mkdirSync(resolve(distDir, 'js'), { recursive: true });
        copyFileSync(bundleSrc, bundleDest);
      }
    }
  };
}

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        tentang: resolve(__dirname, 'tentang.html'),
        kamar: resolve(__dirname, 'kamar.html'),
        fasilitas: resolve(__dirname, 'fasilitas.html'),
        galeri: resolve(__dirname, 'galeri.html'),
        kontak: resolve(__dirname, 'kontak.html'),
        confirmation: resolve(__dirname, 'confirmation.html')
      }
    }
  },
  plugins: [copyStaticFolders()]
});
