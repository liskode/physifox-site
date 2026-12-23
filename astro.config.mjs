// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { remarkVariables } from './src/variables.ts';

export default defineConfig({
  site: 'https://cours.physifox.fr',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { processor: unified({ remarkPlugins: [remarkVariables] }) },
  build: { inlineStylesheets: 'always' },
});
