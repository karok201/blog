import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://babichenko.dev',
  base: '/blog',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Служебные страницы не нужны поисковикам
      filter: (page) => !page.includes('/privacy/'),
    }),
  ],
});
