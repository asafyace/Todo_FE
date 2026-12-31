import { defineConfig, devices } from '@playwright/test';

// Needs the API from https://github.com/asafyace/Todo_BE on port 5000.
export default defineConfig({
  testDir: 'e2e',
  workers: 1,
  use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:8080' },
  webServer: { command: 'npm run build && npm run preview', url: 'http://localhost:8080', reuseExistingServer: !process.env.CI },
});
