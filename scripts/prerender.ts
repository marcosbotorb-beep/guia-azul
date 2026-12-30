import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

type PublicRoute = {
  path: string
  title: string
  description: string
}

const SITE_NAME = 'Guía Azul en Familia'
const dist = path.resolve('dist')
const siteUrl = (process.env.SITE_URL || 'https://guia-azul.apps.grok.bot').replace(
  /\/$/,
  '',
)
const lastmod = new Date().toISOString().slice(0, 10)

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function canonicalFor(routePath: string): string {
  return routePath === '/' ? `${siteUrl}/` : `${siteUrl}${routePath}`
}

function readArticles(source: string): PublicRoute[] {
  const blocks = source.split(/\n  \{\n    slug: '/).slice(1)
  return blocks.map((block) => {
    const slug = block.slice(0, block.indexOf("'"))
    const titleMatch = block.match(/title:\s*\n?\s*'((?:\\'|[^'])*)'/)
    const excerptMatch = block.match(/excerpt:\s*\n?\s*'((?:\\'|[^'])*)'/)
    const title = (titleMatch?.[1] ?? slug).replaceAll("\\'", "'")
    const excerpt = (excerptMatch?.[1] ?? '').replaceAll("\\'", "'")
    return {
      path: `/articulos/${slug}`,
      title: `${title} | ${SITE_NAME}`,
      description: excerpt,
    }
  })
}

function staticRoutes(): PublicRoute[] {
  return [
    {
      path: '/',
      title: SITE_NAME,
      description:
        'Guía Azul en Familia: orientación calmada y práctica para familias con niños y niñas en el espectro del autismo en España y Canarias. Creada por Marcos Rodríguez, desde Canarias.',
    },
    {
      path: '/dia-a-dia',
      title: `Día a día en familia | ${SITE_NAME}`,
      description:
        'Rutinas, anticipación, descanso y cómo acompañar en casa sin agobiarse.',
    },
    {
      path: '/colegio',
      title: `Colegio y apoyos | ${SITE_NAME}`,
      description:
        'EOEP, aula ordinaria, Proyecto TEA y Aulas Enclave en Canarias.',
    },
    {
      path: '/ayudas',
      title: `Ayudas y trámites | ${SITE_NAME}`,
      description:
        'Becas NEAE, discapacidad, atención temprana, dependencia, IRPF, INSS y CUME.',
    },
    {
      path: '/cursos',
      title: `Cursos gratuitos sobre TEA | ${SITE_NAME}`,
      description:
        'Directorio de cursos, guías y recursos gratuitos sobre TEA para familias, con ámbito, modalidad y enlace oficial.',
    },
    {
      path: '/consejos',
      title: `Consejos y tips prácticos | ${SITE_NAME}`,
      description:
        'Consejos claros para rutinas, comunicación, crisis, colegio, salidas y el descanso de quien cuida.',
    },
    {
      path: '/videos',
      title: `Vídeos útiles | ${SITE_NAME}`,
      description:
        'Videoteca seleccionada para entender el autismo, dar los primeros pasos y acompañar en casa y en el colegio.',
    },
    {
      path: '/recursos',
      title: `Recursos | ${SITE_NAME}`,
      description:
        'Lista de primeros pasos y enlaces oficiales de España y Canarias.',
    },
    {
      path: '/pregunta',
      title: `Pregunta a Guía Azul | ${SITE_NAME}`,
      description:
        'Asistente guiado con respuestas prácticas sobre diagnóstico, colegio, ayudas, cursos, consejos y trámites.',
    },
    {
      path: '/asistente',
      title: `Pregunta a Guía Azul | ${SITE_NAME}`,
      description:
        'Asistente guiado con respuestas prácticas sobre diagnóstico, colegio, ayudas, cursos, consejos y trámites.',
    },
    {
      path: '/sobre-mi',
      title: `Sobre mí | ${SITE_NAME}`,
      description:
        'Marcos Rodríguez, desde Canarias, cuenta por qué creó Guía Azul en Familia.',
    },
    {
      path: '/sobre-este-proyecto',
      title: `Sobre este proyecto | ${SITE_NAME}`,
      description:
        'Marcos Rodríguez, desde Canarias, cuenta por qué creó Guía Azul en Familia.',
    },
    {
      path: '/contacto',
      title: `Contacto | ${SITE_NAME}`,
      description:
        'Escríbeme si tienes una duda, una idea o quieres contar tu experiencia. Esta web es gratuita y altruista.',
    },
  ]
}

function applyMeta(
  html: string,
  route: PublicRoute,
  canonicalPath = route.path,
): string {
  const title = escapeHtml(route.title)
  const description = escapeHtml(route.description)
  const canonical = escapeHtml(canonicalFor(canonicalPath))
  const image = escapeHtml(`${siteUrl}/og.jpg`)

  let next = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
  next = next.replace(
    /<meta[^>]*name="description"[^>]*>/,
    `<meta name="description" content="${description}" />`,
  )
  next = next.replace(
    /<meta[^>]*property="og:title"[^>]*>/,
    `<meta property="og:title" content="${title}" />`,
  )

  if (next.includes('rel="canonical"')) {
    next = next.replace(
      /<link[^>]*rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
  } else {
    next = next.replace(
      '</head>',
      `    <link rel="canonical" href="${canonical}" />\n  </head>`,
    )
  }

  if (next.includes('property="og:description"')) {
    next = next.replace(
      /<meta[^>]*property="og:description"[^>]*>/,
      `<meta property="og:description" content="${description}" />`,
    )
  } else {
    next = next.replace(
      '</head>',
      `    <meta property="og:description" content="${description}" />\n  </head>`,
    )
  }

  if (next.includes('property="og:url"')) {
    next = next.replace(
      /<meta[^>]*property="og:url"[^>]*>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
  } else {
    next = next.replace(
      '</head>',
      `    <meta property="og:url" content="${canonical}" />\n  </head>`,
    )
  }

  if (next.includes('property="og:image"')) {
    next = next.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${image}" />`,
    )
  } else {
    next = next.replace(
      '</head>',
      `    <meta property="og:image" content="${image}" />\n  </head>`,
    )
  }

  if (next.includes('name="twitter:image"')) {
    next = next.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${image}" />`,
    )
  }

  return next
}

async function writeRouteHtml(routePath: string, html: string) {
  if (routePath === '/') {
    await writeFile(path.join(dist, 'index.html'), html)
    return
  }

  const relative = routePath.replace(/^\//, '')
  const dir = path.join(dist, relative)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), html)
  await writeFile(path.join(dist, `${relative}.html`), html)
}

async function main() {
  const template = await readFile(path.join(dist, 'index.html'), 'utf8')
  const articles = readArticles(
    await readFile(path.resolve('src/data/articles.ts'), 'utf8'),
  )
  const routes = [...staticRoutes(), ...articles]

  for (const route of routes) {
    await writeRouteHtml(route.path, applyMeta(template, route))
  }

  const notFound: PublicRoute = {
    path: '/404',
    title: `Esta página no está | ${SITE_NAME}`,
    description:
      'Puede que el enlace esté incompleto. Vuelve al inicio de Guía Azul en Familia y sigue desde ahí.',
  }
  await writeFile(path.join(dist, '404.html'), applyMeta(template, notFound, '/'))
  await writeFile(path.join(dist, '.nojekyll'), '')
  await writeFile(
    path.join(dist, 'vercel.json'),
    await readFile(path.resolve('vercel.json'), 'utf8'),
  )

  const robots = [
    'User-agent: *',
    'Allow: /',
    `Sitemap: ${siteUrl}/sitemap.xml`,
    '',
  ].join('\n')
  await writeFile(path.join(dist, 'robots.txt'), robots)

  const urls = routes
    .map((route) => {
      const loc = canonicalFor(route.path)
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    })
    .join('\n')

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  await writeFile(path.join(dist, 'sitemap.xml'), sitemap)
}

await main()
