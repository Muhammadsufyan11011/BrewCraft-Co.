import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/n8n-customer': {
        target: 'https://present19298.app.n8n.cloud',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/n8n-customer/, '/webhook-test/coffe'),
      },
      '/n8n-customer-prod': {
        target: 'https://present19298.app.n8n.cloud',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/n8n-customer-prod/, '/webhook/coffe'),
      },
      '/n8n-admin': {
        target: 'https://present19298.app.n8n.cloud',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/n8n-admin/, '/webhook-test/2'),
      },
      '/n8n-admin-prod': {
        target: 'https://present19298.app.n8n.cloud',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/n8n-admin-prod/, '/webhook/2'),
      },
    },
  },
});
