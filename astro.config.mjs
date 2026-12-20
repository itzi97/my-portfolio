// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';
import rehypeSlug from 'rehype-slug';

// Links in the write-ups that leave the site open in a new tab, like every other outside link here.
function externalLinks() {
  /** @param {any} node */
  const walk = (node) => {
    if (node.tagName === 'a' && /^https?:\/\//.test(node.properties?.href ?? '')) {
      node.properties.target = '_blank';
      node.properties.rel = 'noopener';
    }
    node.children?.forEach(walk);
  };
  return walk;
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
  },

  integrations: [mdx(), sitemap(), icon()],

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
