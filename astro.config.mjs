import { defineConfig } from 'astro/config';

export default defineConfig({
  // Netlify sets URL to the site's main address, so this stays right when
  // the domain is connected.
  site: process.env.URL || 'https://frictiontoflow.com',
  trailingSlash: 'always',
});
