export type VideoCategory =
  | 'sensibilizacion'
  | 'primeros-pasos'
  | 'sensorial'
  | 'comunicacion'
  | 'escuela-familia'

export type GuideVideo = {
  videoId: string
  title: string
  channel: string
  category: VideoCategory
  categoryLabel: string
  why: string
  watchUrl: string
}

export const VIDEO_FILTERS: { id: 'todos' | VideoCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'sensibilizacion', label: 'Sensibilización' },
  { id: 'primeros-pasos', label: 'Primeros pasos' },
  { id: 'sensorial', label: 'Sensorial y crisis' },
  { id: 'comunicacion', label: 'Comunicación y rutinas' },
  { id: 'escuela-familia', label: 'Escuela y familia' },
]

export const VIDEOS: GuideVideo[] = [
  {
    videoId: 'H2YIsFPoRfg',
    title: 'Autismo: otra forma de ser en el mundo. Melisa Tuya y Diana Bohórquez',
    channel: 'AprendemosJuntos',
    category: 'sensibilizacion',
    categoryLabel: 'Qué es el autismo y sensibilización',
    why: 'Una madre y una psicóloga conversan sobre el autismo desde una mirada respetuosa e invitan a ver primero a la persona.',
    watchUrl: 'https://www.youtube.com/watch?v=H2YIsFPoRfg',
  },
  {
    videoId: 'anZSCyIJVEA',
    title: 'Hablamos con Ruth Vidriales: El trastorno del espectro del autismo',
    channel: 'Confederación Autismo España',
    category: 'sensibilizacion',
    categoryLabel: 'Qué es el autismo y sensibilización',
    why: 'La directora técnica de Autismo España explica qué es el autismo, por qué se habla de espectro y desmonta mitos frecuentes.',
    watchUrl: 'https://www.youtube.com/watch?v=anZSCyIJVEA',
  },
  {
    videoId: 'sJwCC6accVE',
    title: 'Junto al Autismo – Procesamiento sensorial',
    channel: 'Orange España',
    category: 'sensorial',
    categoryLabel: 'Qué es el autismo y percepción sensorial',
    why: 'Vídeo breve que ayuda a la familia y a otras personas cercanas a entender cómo perciben el entorno muchas personas en el espectro del autismo.',
    watchUrl: 'https://www.youtube.com/watch?v=sJwCC6accVE',
  },
  {
    videoId: 'hbBaOCt9ZOA',
    title: 'Autismo: ¿Cómo puedo apoyar a mi hijo/a con autismo?',
    channel: 'Stanford Center for Health Education',
    category: 'primeros-pasos',
    categoryLabel: 'Primeros pasos tras el diagnóstico',
    why: 'Una profesional explica el diagnóstico y las distintas opciones de apoyo. Es una orientación general; los trámites concretos son los de España que se recogen en esta guía.',
    watchUrl: 'https://www.youtube.com/watch?v=hbBaOCt9ZOA',
  },
  {
    videoId: 'oYRC0n7JLdY',
    title: '¿Qué hago tras el diagnóstico TEA, autismo de mi hijo?',
    channel: 'Asociacion Infortea',
    category: 'primeros-pasos',
    categoryLabel: 'Primeros pasos tras el diagnóstico',
    why: 'Orienta a madres y padres sobre las emociones que aparecen tras el diagnóstico y recuerda que la familia no tiene la culpa.',
    watchUrl: 'https://www.youtube.com/watch?v=oYRC0n7JLdY',
  },
  {
    videoId: 'GYVni9dnHHU',
    title:
      'Hablamos con Tony Charman. Promover la autorregulación emocional y conductual en menores con TEA',
    channel: 'Confederación Autismo España',
    category: 'sensorial',
    categoryLabel: 'Sobrecarga sensorial y manejo de crisis',
    why: 'Ofrece claves para favorecer la autorregulación emocional y acompañar los momentos difíciles con apoyo familiar.',
    watchUrl: 'https://www.youtube.com/watch?v=GYVni9dnHHU',
  },
  {
    videoId: 'sR9qqWgvq20',
    title: 'Junto al Autismo – Comunicación y lenguaje',
    channel: 'Orange España',
    category: 'comunicacion',
    categoryLabel: 'Comunicación, pictogramas y rutinas en casa',
    why: 'Muestra de forma breve que hablar no es la única manera de comunicarse y ayuda a valorar otros apoyos.',
    watchUrl: 'https://www.youtube.com/watch?v=sR9qqWgvq20',
  },
  {
    videoId: 'Ck1VYKo340k',
    title:
      'TUTORIAL 3 – PÁGINA WEB DE ARASAAC – BÚSQUEDA DE PICTOGRAMAS – CUADRO DE BÚSQUEDA',
    channel:
      'ARASAAC Portal Aragonés de Sistemas Aumentativos y Alternativos de Comunicación',
    category: 'comunicacion',
    categoryLabel: 'Comunicación, pictogramas y rutinas en casa',
    why: 'Tutorial oficial para buscar pictogramas en ARASAAC y empezar a preparar apoyos visuales para las rutinas de casa.',
    watchUrl: 'https://www.youtube.com/watch?v=Ck1VYKo340k',
  },
  {
    videoId: 'WHh2pYEs1OY',
    title:
      'Hablamos con Carmen Márquez: Bienestar emocional en el entorno educativo del alumnado con autismo',
    channel: 'Confederación Autismo España',
    category: 'escuela-familia',
    categoryLabel: 'Inclusión escolar',
    why: 'Aborda el bienestar emocional en el colegio y el acoso escolar, con pautas útiles para hablar con el centro educativo.',
    watchUrl: 'https://www.youtube.com/watch?v=WHh2pYEs1OY',
  },
  {
    videoId: '2P3kaKeOYHk',
    title:
      'Planeta Fácil 11. Importancia de los hermanos de personas con discapacidad | Plena inclusión',
    channel: 'Plena inclusión',
    category: 'escuela-familia',
    categoryLabel: 'Apoyo a la familia y hermanos',
    why: 'Pone el foco en los hermanos y hermanas de personas con discapacidad intelectual o del desarrollo y en la importancia de tenerles en cuenta.',
    watchUrl: 'https://www.youtube.com/watch?v=2P3kaKeOYHk',
  },
]
