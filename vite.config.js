import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/my-portfolio/', // <--- Thay "my-portfolio" bằng tên repo GitHub thực tế của bạn
})
