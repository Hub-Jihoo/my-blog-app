import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base 用相对路径，构建产物可以直接部署到 GitHub Pages 的仓库子路径下
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    port: 5173,
    host: '127.0.0.1',
  },
});
