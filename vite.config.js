import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

// The API only answers to this address, so a busy port should fail and not move on.
export default defineConfig({ plugins: [vue()], server: { port: 8080, strictPort: true }, preview: { port: 8080, strictPort: true } });
