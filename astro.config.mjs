// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

/** @returns {(tree: any) => void} */
function rehypeLinksNewTab() {
  return (tree) => {
    /** @param {any} node */
    const visit = (node) => {
      if (node?.type === 'element' && node.tagName === 'a' && node.properties?.href) {
        const href = String(node.properties.href);
        if (!href.startsWith('#')) {
          node.properties.target = '_blank';
          node.properties.rel = 'noopener noreferrer';
        }
      }
      if (Array.isArray(node?.children)) {
        for (const child of node.children) visit(child);
      }
    };
    visit(tree);
  };
}

export default defineConfig({
  // Update with your production domain once deployed
  site: 'https://slupx.dev',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    rehypePlugins: [rehypeLinksNewTab],
    shikiConfig: {
      themes: {
        light: 'catppuccin-latte',
        dark: 'github-dark',
      },
      defaultColor: false,
      wrap: true,
    },
  },
});
