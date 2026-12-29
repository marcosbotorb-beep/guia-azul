import type { SectionInfo } from '../types'

export const SITE_NAME = 'Guía Azul en Familia'
export const AUTHOR_NAME = 'Marcos Rodríguez'
export const BRAND_SEAL = 'Desde Canarias · Para familias de Canarias y toda España'
export const QUIET_MODE_KEY = 'guia-azul-quiet-mode'

export const DISCLAIMER =
  'Este sitio comparte experiencia familiar vivida e información práctica y administrativa verificada. No es consejo médico, terapéutico ni jurídico individual, y nunca sustituye a los profesionales sanitarios ni a los terapeutas.'

export const SECTIONS: SectionInfo[] = [
  {
    id: 'dia-a-dia',
    path: '/dia-a-dia',
    title: 'Día a día en familia',
    shortTitle: 'Día a día',
    description:
      'Rutinas, anticipación, descanso y cómo acompañar en casa sin agobiarse.',
  },
  {
    id: 'colegio',
    path: '/colegio',
    title: 'Colegio y apoyos',
    shortTitle: 'Colegio',
    description:
      'EOEP, aula ordinaria, Proyecto TEA y Aulas Enclave en Canarias.',
  },
  {
    id: 'ayudas',
    path: '/ayudas',
    title: 'Ayudas y trámites',
    shortTitle: 'Ayudas',
    description:
      'Becas NEAE, discapacidad, atención temprana, dependencia, IRPF, INSS y CUME.',
  },
  {
    id: 'recursos',
    path: '/recursos',
    title: 'Recursos',
    shortTitle: 'Recursos',
    description:
      'Lista de primeros pasos y enlaces oficiales de España y Canarias.',
  },
]

export const LEARN_NAV = [
  {
    path: '/cursos',
    title: 'Cursos gratuitos',
    shortTitle: 'Cursos',
    description:
      'Directorio filtrable de cursos, guías y recursos gratuitos sobre TEA.',
  },
  {
    path: '/consejos',
    title: 'Consejos prácticos',
    shortTitle: 'Consejos',
    description:
      'Tips claros para rutinas, comunicación, crisis, colegio, salidas y descanso.',
  },
  {
    path: '/videos',
    title: 'Vídeos útiles',
    shortTitle: 'Vídeos',
    description:
      'Videoteca seleccionada para entender, acompañar y dar los primeros pasos.',
  },
] as const

export const EXTRA_NAV = [
  { path: '/pregunta', title: 'Pregunta', shortTitle: 'Pregunta' },
  { path: '/sobre-mi', title: 'Sobre mí', shortTitle: 'Sobre mí' },
  { path: '/contacto', title: 'Contacto', shortTitle: 'Contacto' },
] as const

export const CATEGORY_LABEL: Record<Exclude<SectionInfo['id'], 'recursos'>, string> = {
  'dia-a-dia': 'Día a día en familia',
  colegio: 'Colegio y apoyos',
  ayudas: 'Ayudas y trámites',
}

export const ABOUT = {
  title: 'Hola, soy Marcos Rodríguez.',
  paragraphs: [
    'Vivo en Canarias y soy tío de un niño autista de cuatro años. No monté esta web desde un despacho ni desde la teoría: la monté porque la vida me puso delante al mejor maestro que he tenido nunca.',
    'Hubo una etapa en la que yo mismo estaba pasando por un proceso psicológico difícil, buscando respuestas en terapia y tratando de recomponerme. Y entonces, sin grandes discursos, fue él —con sus cuatro años y su manera limpia de mirar el mundo— quien me cambió la perspectiva por completo. Me enseñó a bajar el ruido, a tener paciencia de verdad y a fijarme en lo que importa. Un niño de cuatro años consiguió que luchara cada día por mejorar y por sacar la mejor versión de mí.',
    'Guía Azul en Familia nace para devolverle un poco de todo lo que él me ha dado. Para que cuando una familia en Canarias o en cualquier rincón de España reciba una sospecha o un diagnóstico, no tenga que dar tumbos sola entre papeles, plazos imposibles y noches sin dormir.',
  ],
  heartLead: 'Si hoy entras aquí con miedo o sintiéndote perdido, quédate con esto:',
  heartBody:
    'No estás fallando y no vas tarde. Tu hijo o tu sobrino no viene roto ni necesita que lo arreglen: viene a enseñarte a mirar la vida con otros ojos. Respira hondo. No tienes que resolverlo todo hoy; solo tienes que dar el primer paso, y aquí no lo vas a dar solo.',
}
