import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
    root: './',
    base: '', // Relative base path for subdirectory support
    build: {
        outDir: 'dist',
        assetsDir: 'asset',
        rollupOptions: {
            input: {
                main: resolve('index.html'),
                // 다음 해 미리보기: /2027/ 로 접속 (운영 서버가 /2027 → /2027/ 리디렉션)
                y2027: resolve('2027/index.html'),
            },
        },
    },
    resolve: {
        alias: {
            '@': resolve('./'),
        },
    },
    css: {
        devSourcemap: true
    },
    optimizeDeps: {
        include: ['app.js', 'app.scss']
    }
})
