import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { createContactMiddleware } from './server/contact.js';

function contactApi() {
  return {
    name: 'digidev-contact-api',
    configureServer(server) { server.middlewares.use(createContactMiddleware()); },
    configurePreviewServer(server) { server.middlewares.use(createContactMiddleware()); },
  };
}

export default defineConfig({
  plugins: [react(), contactApi()],
  server: { host: '0.0.0.0', allowedHosts: true },
  preview: { host: '0.0.0.0', allowedHosts: true },
});
