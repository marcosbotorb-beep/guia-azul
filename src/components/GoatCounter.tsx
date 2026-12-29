import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

type GoatCounterApi = {
  count?: (vars?: { path?: string; event?: boolean }) => void
}

declare global {
  interface Window {
    goatcounter?: GoatCounterApi
  }
}

let lastCountedPath = ''

function cleanAnalyticsPath(pathname: string, search: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  let path = pathname

  if (base && (path === base || path.startsWith(`${base}/`))) {
    path = path.slice(base.length) || '/'
  }

  if (path === '/guia-azul' || path.startsWith('/guia-azul/')) {
    path = path.slice('/guia-azul'.length) || '/'
  }

  if (!path.startsWith('/')) path = `/${path}`
  return `${path}${search}`
}

function sendCount(path: string): boolean {
  if (typeof window.goatcounter?.count !== 'function') return false
  if (lastCountedPath === path) return true
  window.goatcounter.count({ path })
  lastCountedPath = path
  return true
}

export function GoatCounter() {
  const routerLocation = useLocation()

  useEffect(() => {
    const path = cleanAnalyticsPath(
      window.location.pathname,
      window.location.search,
    )

    if (sendCount(path)) return

    const script = document.querySelector<HTMLScriptElement>(
      'script[data-goatcounter]',
    )

    const tryCount = () => {
      sendCount(path)
    }

    script?.addEventListener('load', tryCount)

    const interval = window.setInterval(() => {
      if (sendCount(path)) window.clearInterval(interval)
    }, 200)

    const timeout = window.setTimeout(() => {
      window.clearInterval(interval)
    }, 10000)

    return () => {
      script?.removeEventListener('load', tryCount)
      window.clearInterval(interval)
      window.clearTimeout(timeout)
    }
  }, [routerLocation.pathname, routerLocation.search])

  return null
}
