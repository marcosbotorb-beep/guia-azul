import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function normalizeBase(value: string | undefined): string {
  const raw = (value ?? '/').trim() || '/'
  const withStart = raw.startsWith('/') ? raw : `/${raw}`
  return withStart.endsWith('/') ? withStart : `${withStart}/`
}

function basePublicUrls(base: string): Plugin {
  return {
    name: 'base-public-urls',
    transform(code, id) {
      if (!id.endsWith('.css') || base === '/') return null
      return code
        .replaceAll('url("/images/', `url("${base}images/`)
        .replaceAll("url('/images/", `url('${base}images/`)
    },
  }
}

const base = normalizeBase(process.env.BASE_PATH)

export default defineConfig({
  base,
  plugins: [react(), basePublicUrls(base)],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(
      (process.env.SITE_URL || 'https://guia-azul.apps.grok.bot').replace(/\/$/, ''),
    ),
  },
  server: {
    host: '127.0.0.1',
    port: 4173,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
})
