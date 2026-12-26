import { defineConfig } from '@playwright/test';
import chromiumBinary, { inflate } from '@sparticuz/chromium';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const libraries = await inflate(fileURLToPath(new URL('./node_modules/@sparticuz/chromium/bin/al2023.tar.br', import.meta.url)));

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:5173',
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
    headless: true,
    launchOptions: { executablePath: await chromiumBinary.executablePath(), args: chromiumBinary.args, env: { ...process.env, LD_LIBRARY_PATH: [path.join(libraries, 'lib'), process.env.LD_LIBRARY_PATH].filter(Boolean).join(':') } },
  },
  webServer: {
    command: 'npm run dev -- --port 5173',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: true,
    timeout: 30_000,
    env: { LEAD_STORAGE_PATH: '.artifacts/browser-leads.jsonl' },
  },
});
