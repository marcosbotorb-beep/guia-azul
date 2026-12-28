export type CourseScope = 'canarias' | 'espana' | 'comunidades'

export type CourseResource = {
  id: string
  title: string
  entity: string
  scope: CourseScope
  scopeLabel: string
  modality: string
  availability: 'siempre abierto' | 'por convocatorias'
  audience: string
  description: string
  nuance: string
  links: { label: string; href: string }[]
}

export const COURSE_SCOPES: { id: 'todos' | CourseScope; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'canarias', label: 'Canarias' },
  { id: 'espana', label: 'Toda España' },
  { id: 'comunidades', label: 'Comunidades Autónomas' },
]

export const COURSES: CourseResource[] = [
  {
    id: 'guia-familia-las-palmas',
    title: 'Guía de familia: Intervención Escuela-Familia. Trastorno del Espectro Autista',
    entity: 'EOEP Específico de TGD de Las Palmas, Consejería de Educación del Gobierno de Canarias',
    scope: 'canarias',
    scopeLabel: 'Canarias',
    modality: 'Online gratuito, guía descargable, a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias y profesionales educativos',
    description:
      'Explica el proceso de detección y diagnóstico en Canarias y cómo colaborar entre la escuela y la familia. Incluye un directorio de asociaciones y recursos.',
    nuance: 'Es una guía descargable, no un curso con inscripción.',
    links: [
      {
        label: 'Abrir la guía oficial',
        href: 'https://www3.gobiernodecanarias.org/medusa/edublog/eoepe_tgdlaspalmas/wp-content/uploads/sites/154/2021/01/guia-de-familia-.pdf',
      },
    ],
  },
  {
    id: 'en-familia',
    title: 'en_familia: plataforma de formación para las familias (edición octubre 2026 – agosto 2027)',
    entity:
      'Consejería de Educación, Formación Profesional, Actividad Física y Deportes del Gobierno de Canarias',
    scope: 'canarias',
    scopeLabel: 'Canarias',
    modality: 'Online gratuito, autoformación a tu ritmo (requiere registro)',
    availability: 'siempre abierto',
    audience: 'Familias del alumnado canario',
    description:
      'Ofrece cursos de apoyo a la crianza, como desarrollo de 0 a 6 años, estimulación del lenguaje, adaptación a la escuela y control de esfínteres.',
    nuance:
      'No es una formación específica sobre autismo. La edición actual no incluye un curso dedicado al TEA.',
    links: [
      {
        label: 'Entrar en la plataforma',
        href: 'https://www3.gobiernodecanarias.org/medusa/campus2/familias/',
      },
      {
        label: 'Información oficial',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/en_familias/',
      },
    ],
  },
  {
    id: 'apanate-sobre-autismo',
    title: 'Sobre el autismo — APANATE',
    entity: 'APANATE (Tenerife)',
    scope: 'canarias',
    scopeLabel: 'Canarias',
    modality: 'Online gratuito, lectura a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias y cualquier persona que quiera comprender el autismo',
    description:
      'Página abierta de APANATE que explica el autismo como una condición del neurodesarrollo.',
    nuance:
      'Es un recurso informativo, no un curso. Los servicios de atención de APANATE pueden tener coste para las familias.',
    links: [
      {
        label: 'Leer la página de APANATE',
        href: 'https://apanate.org/quienes-somos/sobre-autismo/',
      },
    ],
  },
  {
    id: 'revistea',
    title: 'RevisTEA, revista digital de ASPERCAN',
    entity: 'ASPERCAN, Asociación Asperger Islas Canarias',
    scope: 'canarias',
    scopeLabel: 'Canarias',
    modality: 'Online gratuito, lectura a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias, jóvenes y entorno cercano',
    description:
      'Revista elaborada por jóvenes en el espectro del autismo de Canarias, útil para conocer su manera de ver el mundo.',
    nuance:
      'ASPERCAN también organiza escuelas de familias. Consulta con la asociación las condiciones de acceso.',
    links: [
      {
        label: 'Abrir RevisTEA',
        href: 'https://www.aspercan.com/programas-y-servicios/revistea.html',
      },
    ],
  },
  {
    id: 'arasaac',
    title: 'Aula abierta de ARASAAC: curso online y tutoriales de pictogramas',
    entity: 'ARASAAC (Portal Aragonés de Sistemas Aumentativos y Alternativos de Comunicación)',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, a tu ritmo, sin tutoría',
    availability: 'siempre abierto',
    audience: 'Familias, docentes y profesionales',
    description:
      'Enseña a buscar y usar pictogramas y a crear apoyos para la comunicación. Incluye el curso online gratuito y tutoriales sobre agendas visuales e historias sociales.',
    nuance: 'Puedes empezar por el aula abierta o por el curso online.',
    links: [
      { label: 'Abrir el aula abierta', href: 'https://aulaabierta.arasaac.org/' },
      { label: 'Abrir el curso online', href: 'https://libros.catedu.es/books/arasaac' },
    ],
  },
  {
    id: 'plena-emocional',
    title: 'Apoyo emocional en la etapa de atención temprana',
    entity: 'Plena inclusión',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, a tu ritmo (6 horas, autoformación permanente, con certificado)',
    availability: 'siempre abierto',
    audience: 'Familiares de niños y niñas en la etapa de atención temprana',
    description:
      'Ayuda a gestionar las emociones de los primeros momentos, cuidar de ti y conocer los servicios y ayudas disponibles.',
    nuance:
      'Está pensado para familias de personas con discapacidad intelectual o del desarrollo en general.',
    links: [
      {
        label: 'Abrir el curso',
        href: 'https://formacion.plenainclusion.org/curso/apoyo-emocional-at/',
      },
    ],
  },
  {
    id: 'plena-saac',
    title: 'Sistemas alternativos de comunicación',
    entity: 'Plena inclusión',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, a tu ritmo (15 horas, autoformación permanente, con certificado)',
    availability: 'siempre abierto',
    audience:
      'Profesionales; también puede servir a familias que quieran profundizar en la comunicación aumentativa',
    description:
      'Explica qué son los sistemas aumentativos y alternativos de comunicación y cómo diseñar apoyos para que la persona pueda comunicarse con su entorno.',
    nuance: 'El curso está dirigido principalmente a profesionales.',
    links: [
      {
        label: 'Abrir el curso',
        href: 'https://formacion.plenainclusion.org/curso/saac-aut/',
      },
    ],
  },
  {
    id: 'campus-riviere',
    title: 'Campus Ángel Rivière — Formación Autismo España',
    entity: 'Confederación Autismo España',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality:
      'Online gratuito en los cursos marcados como gratuitos (el campus también ofrece cursos de pago)',
    availability: 'por convocatorias',
    audience: 'Familias, personas en el espectro del autismo y profesionales, según el curso',
    description:
      'Catálogo donde puedes filtrar por «Familias» y «Gratuito».',
    nuance:
      'Los cursos se abren por convocatorias. A fecha de consulta, varios cursos gratuitos para familias tenían la inscripción cerrada.',
    links: [
      { label: 'Ver el catálogo', href: 'https://formacioncampusautismo.es/cursos/' },
    ],
  },
  {
    id: 'orange',
    title: 'Formación de la Fundación Orange sobre autismo y tecnología',
    entity: 'Fundación Orange',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, por convocatorias',
    availability: 'por convocatorias',
    audience:
      'Familias de personas en el espectro del autismo, formadores y público general',
    description:
      'Reúne cursos gratuitos sobre tecnología, aplicaciones móviles y comunicación para personas en el espectro del autismo.',
    nuance:
      'Las ediciones consultadas de los cursos concretos ya habían finalizado. Revisa esta página para conocer nuevas convocatorias.',
    links: [
      {
        label: 'Ver la formación',
        href: 'https://fundacionorange.es/junto-al-autismo/formacion/',
      },
    ],
  },
  {
    id: 'radio-conectea',
    title: 'Radio ConecTEA: Tras el diagnóstico',
    entity: 'Fundación ConecTEA',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, pódcast a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias, especialmente tras un diagnóstico reciente',
    description:
      'Una terapeuta ocupacional conversa con dos madres sobre cómo vive la familia la noticia del diagnóstico.',
    nuance: 'Es un recurso formativo abierto, no un curso con certificado.',
    links: [
      {
        label: 'Escuchar el pódcast',
        href: 'https://www.fundacionconectea.org/novedades/radio-conectea/segundo-podcast-radio-conectea',
      },
    ],
  },
  {
    id: 'intef-dua',
    title: 'Diseño Universal para el Aprendizaje — Aula En Abierto',
    entity: 'INTEF (Instituto Nacional de Tecnologías Educativas y de Formación del Profesorado)',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Principalmente docentes; útil también para familias que quieran entender las adaptaciones escolares',
    description:
      'Curso abierto sobre educación inclusiva y diseño de entornos de aprendizaje accesibles.',
    nuance: 'No trata exclusivamente sobre autismo.',
    links: [
      {
        label: 'Abrir el curso',
        href: 'https://formacion.intef.es/aulaenabierto/course/view.php?id=68',
      },
    ],
  },
  {
    id: 'uned',
    title: 'Charlando sobre las personas con autismo',
    entity: 'Canal UNED',
    scope: 'espana',
    scopeLabel: 'Toda España',
    modality: 'Online gratuito, serie audiovisual a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias y público general',
    description:
      'Serie de programas sobre atención temprana, educación inclusiva, vida adulta y apoyo a las familias.',
    nuance:
      'Son grabaciones de 2013-2014, por lo que conviene contrastar cualquier dato sobre trámites.',
    links: [
      {
        label: 'Ver la serie',
        href: 'https://canal.uned.es/series/5a6f29f9b1111ff1618b4569',
      },
    ],
  },
  {
    id: 'andalucia',
    title: 'Escuela de Familias: recursos sobre Trastornos del Espectro Autista',
    entity: 'Consejería de Educación, Junta de Andalucía',
    scope: 'comunidades',
    scopeLabel: 'Andalucía, accesible desde toda España',
    modality: 'Online gratuito, a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias',
    description:
      'Recopila artículos y materiales educativos para familias sobre el autismo dentro de la Escuela de Familias andaluza.',
    nuance: 'Es un portal de recursos para familias, no un curso con certificado.',
    links: [
      {
        label: 'Abrir los recursos',
        href: 'https://www.juntadeandalucia.es/educacion/portales/web/escuela-familias/recursos-educativos?category=2871929&redirect=/educacion/portales/web/escuela-familias/necesidades-especificas-de-apoyo-educativo/necesidades-educativas-especiales',
      },
    ],
  },
  {
    id: 'madrid',
    title: 'Guías informativas para las familias — Equipo Específico de Alteraciones Graves del Desarrollo',
    entity: 'EducaMadrid, Comunidad de Madrid',
    scope: 'comunidades',
    scopeLabel: 'Comunidad de Madrid, accesible desde toda España',
    modality: 'Online gratuito, a tu ritmo',
    availability: 'siempre abierto',
    audience: 'Familias de alumnado en el espectro del autismo',
    description:
      'Organiza información desde las primeras sospechas hasta después del diagnóstico, con apartados educativo, sanitario y social, y guías para el curso 2026-2027.',
    nuance: 'Son guías informativas para familias.',
    links: [
      {
        label: 'Abrir las guías',
        href: 'https://www.educa2.madrid.org/web/centro.eoep.alteracionesdesarrollo.madrid/servicios-de-apoyo-a-la-familia',
      },
    ],
  },
]
