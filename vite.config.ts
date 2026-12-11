import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(({command}) => {
  // Default to relative './' in production builds so dist/ works out-of-the-box on both
  // root domains and GitHub Pages project subpaths (/repo-name/).
  // GitHub Actions sets VITE_BASE_PATH=/<repo-name>/ for deep-link 404.html support.
  const base = command === 'build' ? process.env.VITE_BASE_PATH || './' : '/';

  return {
    base,
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and prepares GitHub Pages SPA files (404.html, .nojekyll).
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          if (fs.existsSync(distDir)) {
            // Prevent GitHub Pages from running Jekyll processing
            fs.writeFileSync(path.resolve(distDir, '.nojekyll'), '');

            // Provide SPA fallback 404.html for GitHub Pages direct deep-link visits
            const indexHtml = path.resolve(distDir, 'index.html');
            const notFoundHtml = path.resolve(distDir, '404.html');
            if (fs.existsSync(indexHtml)) {
              fs.copyFileSync(indexHtml, notFoundHtml);
            }

            // Preserve GitHub Pages custom domain CNAME in dist/
            const rootCname = path.resolve(__dirname, 'CNAME');
            if (fs.existsSync(rootCname)) {
              fs.copyFileSync(rootCname, path.resolve(distDir, 'CNAME'));
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
