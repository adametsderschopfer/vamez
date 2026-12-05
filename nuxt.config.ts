import { fileURLToPath } from 'node:url'
import webpImages from './tools/webp-module'

const appBaseURL = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/?$/, '/')
const siteUrl = (process.env.NUXT_PUBLIC_SITE_URL || 'https://vamez.ru').replace(/\/$/, '')
const publicAsset = (fileName: string) => `${appBaseURL}${fileName}`

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      siteUrl
    }
  },
  experimental: {
    buildCache: true
  },
  nitro: {
    compressPublicAssets: {
      gzip: false,
      brotli: true
    },
    prerender: {
      concurrency: 10,
      crawlLinks: true,
      routes: [
        '/',
        '/en',
        '/projects',
        '/en/projects',
        '/links',
        '/en/links',
        '/legal',
        '/en/legal',
        '/privacy',
        '/en/privacy',
        '/sitemap.xml'
      ]
    }
  },
  routeRules: {
    '/**': {
      prerender: true,
      headers: {
        'Content-Security-Policy': [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://mc.yandex.ru",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "img-src 'self' data: https://mc.yandex.ru https://mc.yandex.com",
          "font-src 'self' https://fonts.gstatic.com",
          "connect-src 'self' https://mc.yandex.ru https://mc.yandex.com wss://mc.yandex.com",
          'frame-src https://mc.yandex.ru https://mc.yandex.com',
          "object-src 'none'",
          "base-uri 'self'"
        ].join('; '),
        'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
        'X-Frame-Options': 'DENY',
        'X-Content-Type-Options': 'nosniff',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()'
      }
    }
  },
  alias: {
    '@': fileURLToPath(new URL('./app', import.meta.url))
  },
  app: {
    baseURL: appBaseURL,
    head: {
      htmlAttrs: { 'data-theme': 'light' },
      title: 'Vladislav Adamets',
      charset: 'utf-8',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'author', content: 'Vladislav Adamets' },
        { name: 'theme-color', content: '#ffffff' },
        { name: 'yandex-verification', content: '408e9c6c152e0036' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: publicAsset('favicon.svg') },
        { rel: 'icon', type: 'image/x-icon', href: `${publicAsset('favicon.ico')}?v=20261010` },
        { rel: 'icon', type: 'image/png', sizes: '48x48', href: publicAsset('favicon-48x48.png') },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: publicAsset('favicon-96x96.png') },
        { rel: 'apple-touch-icon', sizes: '180x180', href: publicAsset('apple-touch-icon.png') },
        { rel: 'manifest', href: publicAsset('site.webmanifest') }
      ]
    }
  },
  modules: [webpImages, '@nuxt/eslint', '@nuxtjs/i18n', '@nuxt/content'],
  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },
  css: ['@/assets/css/main.css'],
  i18n: {
    defaultLocale: 'ru',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    baseUrl: siteUrl,
    langDir: 'locales',
    locales: [
      { code: 'ru', name: 'Русский', language: 'ru-RU', file: 'ru.json' },
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' }
    ]
  }
})
