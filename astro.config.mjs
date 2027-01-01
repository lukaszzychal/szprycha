// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Keep the page a single HTML file, like the approved variant.
  build: { inlineStylesheets: 'always' },
  // The page needs nothing but its own script and styles; Astro adds the hashes of inline styles.
  security: {
    csp: {
      directives: ["default-src 'none'", "img-src 'self' data:", "base-uri 'none'", "form-action 'none'"],
      scriptDirective: { resources: ["'self'"] },
    },
  },
  // HTML-aware whitespace handling: spaces between inline elements are preserved.
  compressHTML: true,
  // Keep `min-width` media queries readable by Safari older than 16.4.
  vite: { build: { cssTarget: ['chrome100', 'firefox100', 'safari15'] } },
});
