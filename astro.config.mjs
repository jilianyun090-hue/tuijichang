// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

/**
 * Automatically add rel="noopener noreferrer sponsored nofollow" and target="_blank"
 * to all /go/ affiliate redirect links authored inside Markdown content.
 */
function rehypeAffiliateLinks() {
  /** @param {any} node */
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.tagName === 'a' && node.properties?.href) {
      const href = String(node.properties.href);
      if (href.startsWith('/go/')) {
        node.properties.target = '_blank';
        node.properties.rel = 'noopener noreferrer sponsored nofollow';
      }
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) visit(child);
    }
  }
  return visit;
}

export default defineConfig({
  site: 'https://tuijichang.org',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  markdown: {
    rehypePlugins: [rehypeAffiliateLinks],
    shikiConfig: {
      theme: 'one-dark-pro',
    },
  },
});
