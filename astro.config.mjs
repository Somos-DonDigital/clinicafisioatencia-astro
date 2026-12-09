// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://clinicafisioatencia.com',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  image: { responsiveStyles: true, layout: 'constrained' },
  integrations: [sitemap({ filter: (p) => !p.includes('/gracias/') })],
  vite: { plugins: [tailwindcss()] },
});
