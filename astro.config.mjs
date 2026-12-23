// @ts-check
import { defineConfig } from 'astro/config';
import allAccess from './scripts/all-access-integration.mjs';

// https://astro.build/config
// Served from the root of the custom domain (see public/CNAME).
export default defineConfig({
  site: 'https://jeremyhoover.ai',
  integrations: [allAccess()],
});
