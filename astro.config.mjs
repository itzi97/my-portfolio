// @ts-check

import { existsSync } from 'node:fs';
import { rename, rm } from 'node:fs/promises';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import rehypeSlug from 'rehype-slug';

// Two small touches to the write-ups' HTML: outside links open in a new tab like every other outside
// link here, and tables can be scrolled by keyboard.
function externalLinks() {
  /** @param {any} node */
  const walk = (node) => {
    if (node.tagName === 'a' && /^https?:\/\//.test(node.properties?.href ?? '')) {
      node.properties.target = '_blank';
      node.properties.rel = 'noopener';
      node.children.push({ type: 'element', tagName: 'span', properties: { className: ['sr'] }, children: [{ type: 'text', value: ' (opens in a new tab)' }] });
    }
    // a wide table scrolls sideways inside the text column: make it reachable by keyboard
    if (node.tagName === 'table') {
      node.properties = { ...node.properties, tabIndex: 0, role: 'region', ariaLabel: 'Table' };
    }
    node.children?.forEach(walk);
  };
  return walk;
}

// The Spanish "not found" page is built as es/404/index.html; hosts that look for the nearest 404.html
// (Cloudflare Pages does) need it as es/404.html, so it is moved there once the build is done.
function spanish404() {
  return {
    name: 'spanish-404',
    hooks: {
      /** @param {{ dir: URL }} options */
      'astro:build:done': async ({ dir }) => {
        const from = new URL('es/404/index.html', dir);
        if (!existsSync(from)) return;
        await rename(from, new URL('es/404.html', dir));
        await rm(new URL('es/404/', dir), { recursive: true });
      },
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://itziar.dev',

  redirects: {
    '/blog': '/notes',
    '/blog/[...slug]': '/notes/[...slug]',
    // Pages of the previous design that the redesign folds into others (the old pages are on archive/terminal-design-2026-12)
    '/now': '/about#now',
    '/projects': '/work',
    '/stack': '/cv#skills',
    '/log': '/about#outside',
    // write-ups held back for a correction
    '/notes/firearm-homicides': '/notes',
    '/notes/first-game-engine': '/notes',
  },

  // The sitemap pairs each page with its Spanish version (the pages under /es/).
  integrations: [mdx(), sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } }, filter: (page) => !page.includes('/es/404') }), icon(), spanish404()],

  // Scripts are emitted as files, never inlined, so the Content-Security-Policy in public/_headers
  // can allow scripts from this site only.
  vite: { build: { assetsInlineLimit: 0 } },

  markdown: {
    rehypePlugins: [rehypeSlug, externalLinks],
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' },
      defaultColor: false,
    },
  },

});
