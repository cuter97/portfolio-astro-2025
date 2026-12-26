import { defineConfig, fontProviders } from 'astro/config';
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
  image: { layout: 'constrained', responsiveStyles: true },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Oswald',
      cssVariable: '--font-display',
      weights: ['200 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-body',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
