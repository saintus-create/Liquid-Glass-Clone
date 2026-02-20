import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://astrodeck.dev',
  integrations: [
    react(),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: [
        "48d68325-1576-4047-9a22-22f57513df85-00-uxttg5u10p39.spock.replit.dev",
        "0.0.0.0"
      ],
      hmr: {
        clientPort: 443,
      },
    },
  },
});
