// @ts-check
import { copyFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeTerminal from 'starlight-theme-terminal';
import { externalInlineScripts } from './src/integrations/external-inline-scripts.mjs';

export default defineConfig({
  site: 'https://openstreetmap.gander.pl',
  trailingSlash: 'never',
  // The statistics page was folded into the home page.
  redirects: { '/stats': '/', '/pl/stats': '/pl' },
  vite: {
    // Never inline small hoisted scripts into the HTML; they become /_astro/*.js files instead.
    build: { assetsInlineLimit: 0 },
  },
  integrations: [
    starlight({
      title: 'OpenStreetMap',
      description: 'My OpenStreetMap contributions, tools and notes.',
      logo: { src: './src/assets/gander-duck.png', alt: 'Gander duck' },
      favicon: '/favicon.ico',
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        pl: { label: 'Polski', lang: 'pl' },
      },
      social: [
        { icon: 'external', label: 'OpenStreetMap', href: 'https://www.openstreetmap.org/user/GanderPL' },
        { icon: 'github', label: 'GitHub', href: 'https://github.com/gander' },
        { icon: 'link', label: 'gander.pl', href: 'https://gander.pl' },
      ],
      sidebar: [{ slug: 'mapillary' }, { slug: 'organic-maps' }, { slug: 'my-work' }, { slug: 'links' }],
      plugins: [starlightThemeTerminal()],
      components: {
        Footer: './src/components/Footer.astro',
        LanguageSelect: './src/components/LanguageSelect.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
      },
      customCss: ['./src/styles/custom.css'],
    }),
    // After starlight(), so it sees the final HTML, and before polish-404, which copies the rewritten page.
    externalInlineScripts(),
    {
      // Cloudflare serves the nearest 404.html, so the Polish page needs that file name under /pl/.
      name: 'polish-404',
      hooks: {
        'astro:build:done': ({ dir }) => copyFileSync(new URL('pl/404/index.html', dir), new URL('pl/404.html', dir)),
      },
    },
  ],
});
