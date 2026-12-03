// Builds the whole site as ONE self-contained HTML file (no server needed).
// Run from dfk-website-v2: pnpm single
import { fileURLToPath } from 'node:url';
import { defineConfig, type UserConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/postcss';
import { viteSingleFile } from 'vite-plugin-singlefile';

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig(<UserConfig>{
  root: here('.'),
  publicDir: false,
  plugins: [react(), viteSingleFile({ removeViteModuleLoader: true })],
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- postcss type versions differ between packages
  css: { postcss: { plugins: [tailwind({ base: here('..') }) as any] } },
  define: { 'process.env': JSON.stringify({ NODE_ENV: 'production' }) },
  resolve: {
    alias: [
      { find: /^@\//, replacement: here('../src/') + '/' },
      { find: /^\/public\//, replacement: here('../public/') + '/' },
      { find: /^next\/link$/, replacement: here('./shims/link.tsx') },
      { find: /^next\/image$/, replacement: here('./shims/image.tsx') },
      { find: /^next\/navigation$/, replacement: here('./shims/navigation.ts') },
      { find: /^next\/dynamic$/, replacement: here('./shims/dynamic.tsx') },
      { find: /^next\/script$/, replacement: here('./shims/script.tsx') },
      { find: /^next\/headers$/, replacement: here('./shims/headers.ts') },
      { find: /^next$/, replacement: here('./shims/empty.ts') },
    ],
  },
  build: {
    outDir: here('./dist'),
    emptyOutDir: true,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    chunkSizeWarningLimit: 100000,
  },
});
