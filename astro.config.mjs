import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import { readdirSync } from 'node:fs';

// /events is noindex while there are no events (events.astro), so keep it out of the sitemap too
const noEvents = (() => { try { return !readdirSync('./src/content/events').some((f) => /\.(md|mdx|json|ya?ml)$/.test(f)); } catch { return true; } })();

export default defineConfig({
  // Live domain. Test branches (v1, v2) keep their own preview addresses.
  site: process.env.SITE_URL || 'https://cybersentinellab.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [react(), mdx(), sitemap({ filter: (p) => !p.includes('/admin') && !(noEvents && /\/events\/?$/.test(p)) })],
});
