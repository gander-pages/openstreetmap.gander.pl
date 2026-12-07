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
      sidebar: [{ slug: 'mapillary' }, { slug: 'organic-maps' }, {
          label: 'Projects',
          translations: { pl: 'Projekty' },
          items: [
            { slug: 'projects/osm-tagging-schema-mcp' },
            { slug: 'projects/osm-overpass-mcp' },
            { slug: 'projects/osm-helper' },
          ],
        },
        { slug: 'links' }],
      plugins: [
        starlightThemeTerminal(),
        // Our theme switch replaces the terminal theme's one. Set after the theme, because it warns about an
        // override that is already in `components`.
        {
          name: 'own-theme-select',
          hooks: {
            'config:setup': ({ config, updateConfig }) =>
              updateConfig({ components: { ...config.components, ThemeSelect: './src/components/ThemeSelect.astro' } }),
          },
        },
      ],
      components: {
        SocialIcons: './src/components/SocialIcons.astro',
        Footer: './src/components/Footer.astro',
        LanguageSelect: './src/components/LanguageSelect.astro',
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
