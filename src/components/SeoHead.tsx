import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { findPublicRoute, NOT_FOUND_ROUTE } from '../data/seo'

function siteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL
  if (configured) return configured.replace(/\/$/, '')
  if (typeof window !== 'undefined') return window.location.origin
  return 'https://guia-azul.apps.grok.bot'
}

function upsertMeta(selector: string, create: () => HTMLElement, content: string) {
  let node = document.head.querySelector(selector)
  if (!node) {
    node = create()
    document.head.appendChild(node)
  }
  node.setAttribute('content', content)
}

export function SeoHead() {
  const { pathname } = useLocation()

  useEffect(() => {
    const route = findPublicRoute(pathname) ?? NOT_FOUND_ROUTE
    const canonicalPath = route.path === '/404' ? pathname : route.path
    const canonical = `${siteUrl()}${canonicalPath === '/' ? '/' : canonicalPath}`
    const image = `${siteUrl()}/og.jpg`

    document.title = route.title
    upsertMeta(
      'meta[name="description"]',
      () => {
        const meta = document.createElement('meta')
        meta.setAttribute('name', 'description')
        return meta
      },
      route.description,
    )
    upsertMeta(
      'meta[property="og:title"]',
      () => {
        const meta = document.createElement('meta')
        meta.setAttribute('property', 'og:title')
        return meta
      },
      route.title,
    )
    upsertMeta(
      'meta[property="og:description"]',
      () => {
        const meta = document.createElement('meta')
        meta.setAttribute('property', 'og:description')
        return meta
      },
      route.description,
    )
    upsertMeta(
      'meta[property="og:image"]',
      () => {
        const meta = document.createElement('meta')
        meta.setAttribute('property', 'og:image')
        return meta
      },
      image,
    )

    const twitterImage = document.head.querySelector(
      'meta[name="twitter:image"]',
    )
    if (twitterImage) twitterImage.setAttribute('content', image)

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.setAttribute('rel', 'canonical')
      document.head.appendChild(link)
    }
    link.setAttribute('href', canonical)
  }, [pathname])

  return null
}
