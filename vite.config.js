import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { DEFAULT_SITE_URL } from './src/config/site.js';
import { seoPlugin } from './vite.seo.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const configuredUrl = env.VITE_SITE_URL || DEFAULT_SITE_URL;
  const siteUrl = new URL(configuredUrl).origin;

  return {
    plugins: [
      react(),
      seoPlugin({
        siteUrl,
        verificationToken: env.VITE_GOOGLE_SITE_VERIFICATION || '',
      }),
    ],
  };
});
