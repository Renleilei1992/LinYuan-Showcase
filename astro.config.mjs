import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Static-first: no server adapter, secrets, APIs, or application database.
// Set the production site URL only after an official domain is configured.
export default defineConfig({
  output: 'static',
  integrations: [mdx()],
  trailingSlash: 'always',
});
