import { ARTICLES } from './articles'
import { SITE_NAME } from './site'

export type PublicRoute = {
  path: string
  title: string
  description: string
}

const HOME_DESCRIPTION =
  'Guía Azul en Familia: orientación calmada y práctica para familias con niños y niñas en el espectro del autismo en España y Canarias. Creada por Marcos Rodríguez, desde Canarias.'

export const PUBLIC_ROUTES: PublicRoute[] = [
  {
    path: '/',
    title: SITE_NAME,
    description: HOME_DESCRIPTION,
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
  ...ARTICLES.map((article) => ({
    path: `/articulos/${article.slug}`,
    title: `${article.title} | ${SITE_NAME}`,
    description: article.excerpt,
  })),
]

export const NOT_FOUND_ROUTE: PublicRoute = {
  path: '/404',
  title: `Esta página no está | ${SITE_NAME}`,
  description:
    'Puede que el enlace esté incompleto. Vuelve al inicio de Guía Azul en Familia y sigue desde ahí.',
}

export function findPublicRoute(pathname: string): PublicRoute | undefined {
  const normalized =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname
  return PUBLIC_ROUTES.find((route) => route.path === normalized)
}
