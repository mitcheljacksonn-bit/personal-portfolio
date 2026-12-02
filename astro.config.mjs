import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  integrations: [mdx()],
  trailingSlash: 'always',
});
