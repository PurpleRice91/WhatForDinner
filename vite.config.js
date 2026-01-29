import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // ⚠️ 重要: 把下面的 'your-repo-name' 改成你的 GitHub repository 名稱
  // 例如: base: '/dinner-roulette/',
  base: '/WhatForDinner/',
})
