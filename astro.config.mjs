// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://patricknasralla.com',
  trailingSlash: 'ignore',
  markdown: {
    // Keep Prism so the existing prism.css theme still applies to code blocks.
    syntaxHighlight: 'prism',
    smartypants: true,
  },
});
