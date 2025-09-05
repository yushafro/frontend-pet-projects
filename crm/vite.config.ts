/// <reference types="vitest/config" />

import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import { defineConfig } from 'vite'
import checker from 'vite-plugin-checker'
import { createHtmlPlugin } from 'vite-plugin-html'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'
import vueDevTools from 'vite-plugin-vue-devtools'
import { configDefaults } from 'vitest/config'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools({
      launchEditor: 'codium'
    }),
    checker({
      vueTsc: true,
      biome: {
        command: "lint"
      }
    }),
    ViteImageOptimizer({
      png: {
        quality: 70
      },
      jpeg: {
        quality: 70
      },
      jpg: {
        quality: 70
      },
      webp: {
        quality: 70
      }
    }),
    createHtmlPlugin({
      minify: true
    })
  ],
  resolve: {
    alias: {
      '@app': path.resolve(import.meta.dirname, './src/app/'),
      '@pages': path.resolve(import.meta.dirname, './src/pages/'),
      '@widgets': path.resolve(import.meta.dirname, './src/widgets/'),
      '@features': path.resolve(import.meta.dirname, './src/features/'),
      '@entities': path.resolve(import.meta.dirname, './src/entities/'),
      '@shared': path.resolve(import.meta.dirname, './src/shared/')
    }
  },

  css: {
    devSourcemap: true,
    modules: {
      localsConvention: 'camelCaseOnly',
      generateScopedName: '[local]__[hash:base64:10]'
    },
    transformer: 'lightningcss',
    lightningcss: {
      drafts: {
        customMedia: true
      } 
    }
  },

  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, '')
      }
    }
  },

  preview: {
    port: 8000,
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, '')
      }
    }
  },

  build: {
    outDir: 'build',
    target: 'esnext',
    sourcemap: 'hidden',
    cssMinify: 'lightningcss',
  },

  test: {
    globals: true,
    restoreMocks: true,
    exclude: [...configDefaults.exclude, 'e2e/**'],
    include: ['src/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
  }
})
