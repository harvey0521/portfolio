// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://harvey0521.github.io',
  base: '/portfolio',
  vite: {
    // server: {
    //   allowedHosts: true, // 允許所有 Host
    // },
    plugins: [tailwindcss()]
  }
});