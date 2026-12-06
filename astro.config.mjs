import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import { fileURLToPath } from 'url';

const site = process.env.PUBLIC_SITE_URL || 'https://www.seahillshotels.com';

// https://astro.build/config
export default defineConfig({
  site,
  root: fileURLToPath(new URL('.', import.meta.url)),
  publicDir: fileURLToPath(new URL('./public', import.meta.url)),
  integrations: [tailwind({ applyBaseStyles: false }), react()],
  output: 'static',
  redirects: {
    '/port-blair': '/sri-vijaya-puram-port-blair',
  },
});
