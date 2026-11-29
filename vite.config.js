import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base: './' giữ mọi đường dẫn tài nguyên là tương đối, để bản build chạy được cả
// trên GitHub Pages (thư mục con /yhct-vat-ly-ly-sinh-2026/) lẫn khi mở ở máy.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  // Ngân hàng câu hỏi được bundle sẵn nên chunk chính lớn hơn mặc định.
  build: { chunkSizeWarningLimit: 900 },
})
