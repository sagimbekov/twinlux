import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Where the site lives. Canonical links, the sitemap and structured data are built from these.
// By default this is the real domain at its root. A preview build (GitHub Pages) passes its own
// address and sub-path through the environment: see .github/workflows/deploy.yml.
const site = process.env.SITE_URL || 'https://twinlux.kz';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Pages marked noindex stay out of the sitemap, in every language.
      // That is the certificates page (placeholders) and the projects page (sample entries) for now.
      filter: (page) => !page.includes('/sertifikaty/') && !page.includes('/obekty/'),
      // Languages (see src/i18n/index.ts): the first part of the address and its language code.
      // Every address in the sitemap lists the same page in the other languages.
      i18n: { defaultLocale: 'ru', locales: { ru: 'ru', kz: 'kk', en: 'en' } },
    }),
  ],
});
