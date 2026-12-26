import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defaultLocale, languageTags } from './src/i18n';

export default defineConfig({
  site: 'https://agustincastets.vercel.app',
  output: 'static',
  trailingSlash: 'never',
  adapter: vercel(),
  devToolbar: { enabled: false },
  integrations: [mdx(), sitemap({ i18n: { defaultLocale, locales: languageTags } })],
  redirects: {
    '/': `/${defaultLocale}`,
    '/en/projects': '/en',
    '/es/projects': '/es',
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
