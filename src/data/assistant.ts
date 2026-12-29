export type AssistantSource = {
  label: string
  href: string
}

export type AssistantEntry = {
  id: string
  question: string
  shortLabel: string
  keywords: string[]
  answer: string
  guidePath: string
  guideLabel: string
  sources: AssistantSource[]
}

export const ASSISTANT_DISCLAIMER =
  'Esto es orientación práctica a partir de las guías verificadas de este sitio. No sustituye a médicos, terapeutas ni a la lectura de la sede oficial.'

export const ASSISTANT_ENTRIES: AssistantEntry[] = [
  {
    id: 'diagnostico',
    question: 'Acaban de diagnosticar a mi hijo o sobrino. ¿Por dónde empiezo?',
    shortLabel: 'Diagnóstico',
    keywords: [
      'diagnostico',
      'diagnóstico',
      'sospecha',
      'primeros pasos',
      'casa',
      'rutina',
      'rutinas',
    ],
    answer:
      'No hace falta resolverlo todo hoy. En casa suelen ayudar las rutinas previsibles, decir qué viene ahora y qué viene después, y bajar el ruido y las luces. Los planes clínicos los marcan el pediatra, el neuropediatra y los terapeutas. Después, conviene reunir informes, hablar con el colegio y mirar los trámites con calma.',
    guidePath: '/articulos/primeros-pasos-en-casa',
    guideLabel: 'Primeros pasos en casa sin agobiarse',
    sources: [
      { label: 'Autismo España', href: 'https://autismo.org.es/' },
      { label: 'APANATE Tenerife', href: 'https://apanate.org/' },
    ],
  },
  {
    id: 'crisis',
    question: 'Hay mucho ruido, una crisis o una sobrecarga. ¿Qué puedo hacer en casa?',
    shortLabel: 'Crisis o sobrecarga',
    keywords: [
      'crisis',
      'sobrecarga',
      'ruido',
      'luces',
      'sensorial',
      'rabieta',
      'agobio',
    ],
    answer:
      'Baja el volumen, suaviza la luz si hace falta y avisa antes de un ruido fuerte. Deja un rincón tranquilo donde pueda retirarse un momento. Si la sobrecarga es intensa o se repite mucho, coméntalo con el pediatra, el neuropediatra o el terapeuta. Esta guía no marca un plan clínico.',
    guidePath: '/articulos/primeros-pasos-en-casa',
    guideLabel: 'Primeros pasos en casa sin agobiarse',
    sources: [
      { label: 'Autismo España', href: 'https://autismo.org.es/' },
    ],
  },
  {
    id: 'beca',
    question: '¿Cómo funciona la beca NEAE y cuánto es la ayuda de 400 euros?',
    shortLabel: 'Beca y 400 euros',
    keywords: [
      'beca',
      'becas',
      'neae',
      '400',
      '400 euros',
      '400 €',
      '862',
      '617',
      'boe',
    ],
    answer:
      'La convocatoria 2026-2027 se publicó como BOE-B-2026-14562, Resolución de 6 de mayo de 2026. Los umbrales están en el Real Decreto 179/2026. El plazo de esa convocatoria fue del 19 de mayo al 10 de septiembre de 2026. La solicitud es telemática en la sede del Ministerio, no en el colegio. El alumnado con TEA tiene categoría propia desde los 2 años, incluso sin grado de discapacidad, con certificado médico de sanidad pública y certificado del EOEP o del departamento de orientación. Hay una ayuda fija de 400 € y ayudas variables: enseñanza hasta 862 € y transporte interurbano hasta 617 €. Si lees esto fuera de plazo, comprueba en la sede oficial la convocatoria vigente.',
    guidePath: '/articulos/becas-neae-tea',
    guideLabel: 'Becas NEAE para alumnado con autismo',
    sources: [
      {
        label: 'BOE-B-2026-14562',
        href: 'https://www.boe.es/buscar/doc.php?id=BOE-B-2026-14562',
      },
      {
        label: 'Sede electrónica del Ministerio de Educación',
        href: 'https://sede.educacion.gob.es',
      },
    ],
  },
  {
    id: 'discapacidad',
    question: '¿Cómo pido el grado de discapacidad en Canarias?',
    shortLabel: 'Discapacidad',
    keywords: [
      'discapacidad',
      'grado',
      '1978',
      'sede',
      'empadronamiento',
      'certificado',
      'tarjeta',
      '6 meses',
    ],
    answer:
      'La norma estatal vigente es el Real Decreto 888/2022, de 18 de octubre. En Canarias el trámite oficial es el procedimiento 1978, de la Dirección General de Discapacidad. Hace falta estar empadronado en un municipio de Canarias. Se puede presentar en la Sede Electrónica o en oficinas de registro. El plazo legal de resolución es de 6 meses y el silencio administrativo es desestimatorio. Si la resolución es favorable, después se piden el certificado y la tarjeta acreditativa.',
    guidePath: '/articulos/grado-discapacidad-canarias',
    guideLabel: 'Grado de discapacidad en Canarias paso a paso',
    sources: [
      {
        label: 'Sede Electrónica: procedimiento 1978',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/1978',
      },
      {
        label: 'Certificado del grado de discapacidad',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/5450',
      },
      {
        label: 'Tarjeta acreditativa',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/10284',
      },
    ],
  },
  {
    id: '012',
    question: '¿Cuál es el teléfono 012 y en qué horario atienden?',
    shortLabel: 'Teléfono 012',
    keywords: ['012', 'telefono', 'teléfono', '922', '928', 'llamar', 'ayuda ciudadana'],
    answer:
      'En Canarias puedes llamar al 012, también al 922 470 012 o al 928 301 012. Elige la opción 7. El horario es de lunes a viernes, de 8:00 a 20:00. Ten a mano el justificante del trámite si ya lo presentaste.',
    guidePath: '/articulos/grado-discapacidad-canarias',
    guideLabel: 'Grado de discapacidad en Canarias paso a paso',
    sources: [
      {
        label: 'Sede Electrónica del Gobierno de Canarias',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/1978',
      },
    ],
  },
  {
    id: 'eoep',
    question: '¿Qué es el EOEP y cómo empiezan los apoyos en el colegio?',
    shortLabel: 'EOEP y colegio',
    keywords: ['eoep', 'colegio', 'orientacion', 'orientación', 'apoyos', 'aula ordinaria'],
    answer:
      'El camino suele empezar con la evaluación psicopedagógica del EOEP de zona, en coordinación con el EOEP específico de TEA/TGD de Santa Cruz de Tenerife y Las Palmas. En el aula ordinaria se recomienda anticipar la jornada con agendas y apoyos visuales, cuidar el ruido y los cambios bruscos, trabajar en grupos reducidos y enseñar turnos y normas de forma explícita.',
    guidePath: '/articulos/apoyos-colegio-canarias',
    guideLabel: 'Apoyos en el colegio en Canarias',
    sources: [
      {
        label: 'Consejería de Educación de Canarias: alumnado con TEA/TGD',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/necesidades_apoyo_educativo/alumnado_nee/trastornos_generalizados_desarrollo/',
      },
    ],
  },
  {
    id: 'enclave',
    question: '¿Qué son las Aulas Enclave y el Proyecto TEA?',
    shortLabel: 'Aula enclave',
    keywords: [
      'aula enclave',
      'aulas enclave',
      'enclave',
      'proyecto tea',
      '56 centros',
      'decreto',
    ],
    answer:
      'En Canarias, la atención a la diversidad se regula en el Decreto 25/2018. Las Aulas Enclave, según el artículo 13.3, son unidades en centros ordinarios para alumnado con NEE que requiere adaptaciones significativas, de 3 a 14 años en Infantil y Primaria y de 14 a 21 años en IES, con revisión periódica. El Proyecto de Inclusión para alumnado con TEA se amplió a 56 centros públicos en el curso 2026-2027. Pregunta en tu centro si forma parte del proyecto.',
    guidePath: '/articulos/apoyos-colegio-canarias',
    guideLabel: 'Apoyos en el colegio en Canarias',
    sources: [
      {
        label: 'Consejería de Educación de Canarias: alumnado con TEA/TGD',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/necesidades_apoyo_educativo/alumnado_nee/trastornos_generalizados_desarrollo/',
      },
    ],
  },
  {
    id: 'tenerife',
    question: 'Vivo en Tenerife. ¿Dónde puedo pedir un primer contacto local?',
    shortLabel: 'Tenerife y APANATE',
    keywords: ['tenerife', 'apanate', 'asociacion', 'asociación', 'local', 'canarias'],
    answer:
      'En Tenerife puedes empezar por APANATE. A nivel estatal, Autismo España reúne información y orientación para familias. Para trámites de discapacidad en las islas, el procedimiento oficial está en la Sede Electrónica del Gobierno de Canarias.',
    guidePath: '/recursos',
    guideLabel: 'Recursos y enlaces oficiales',
    sources: [
      { label: 'APANATE Tenerife', href: 'https://apanate.org/' },
      { label: 'Autismo España', href: 'https://autismo.org.es/' },
    ],
  },
  {
    id: 'autismo-espana',
    question: '¿Dónde encuentro información estatal sobre autismo?',
    shortLabel: 'Autismo España',
    keywords: ['autismo españa', 'autismo espana', 'confederacion', 'estatal'],
    answer:
      'Autismo España es la confederación estatal con información y orientación para personas autistas y sus familias. En este sitio, las guías de casa, colegio y trámites enlazan también a esa fuente.',
    guidePath: '/recursos',
    guideLabel: 'Recursos y enlaces oficiales',
    sources: [{ label: 'Autismo España', href: 'https://autismo.org.es/' }],
  },
  {
    id: 'cursos',
    question: '¿Dónde hay cursos gratuitos sobre TEA para familias?',
    shortLabel: 'Cursos gratuitos',
    keywords: [
      'cursos',
      'curso',
      'formacion',
      'formación',
      'gratuito',
      'arasaac',
      'campus',
    ],
    answer:
      'En la sección de cursos hay 14 recursos verificados, filtrables por Canarias, toda España y otras comunidades. Algunos son cursos abiertos, como el aula de ARASAAC o los de Plena inclusión. Otros son guías, revistas o pódcast. El Campus Ángel Rivière y la formación de Fundación Orange se abren por convocatorias. en_familia, de Canarias, es un portal general de familias y la edición actual no incluye un curso dedicado al TEA.',
    guidePath: '/cursos',
    guideLabel: 'Cursos gratuitos sobre TEA',
    sources: [
      { label: 'Aula abierta de ARASAAC', href: 'https://aulaabierta.arasaac.org/' },
      {
        label: 'Campus Ángel Rivière',
        href: 'https://formacioncampusautismo.es/cursos/',
      },
    ],
  },
  {
    id: 'consejos',
    question: '¿Qué consejos prácticos hay para el día a día?',
    shortLabel: 'Consejos del día a día',
    keywords: [
      'consejos',
      'tips',
      'pictograma',
      'pictogramas',
      'agenda visual',
      'peluqueria',
      'peluquería',
      'deberes',
    ],
    answer:
      'La guía de consejos está pensada para leerla desde el móvil. Tiene seis categorías: rutinas y anticipación visual, comunicación y lenguaje, sobrecarga sensorial y crisis, colegio y deberes, salidas, citas médicas y peluquería, y cuidar a quien cuida. Cada categoría incluye cinco tips concretos y enlaces a herramientas gratuitas, como ARASAAC y las guías oficiales.',
    guidePath: '/consejos',
    guideLabel: 'Consejos y tips prácticos',
    sources: [
      { label: 'ARASAAC: buscador de pictogramas', href: 'https://arasaac.org/' },
      {
        label: 'ARASAAC: agenda visual con pictogramas',
        href: 'https://aulaabierta.arasaac.org/minitutoriales-caa-elaborando-una-agenda-visual-con-pictogramas',
      },
    ],
  },
  {
    id: 'videos',
    question: '¿Qué vídeos útiles puedo ver con calma?',
    shortLabel: 'Vídeos útiles',
    keywords: ['videos', 'vídeos', 'video', 'vídeo', 'youtube', 'videoteca'],
    answer:
      'La videoteca reúne 10 vídeos reales de YouTube, filtrables por sensibilización, primeros pasos, sensorial y crisis, comunicación y rutinas, y escuela y familia. Puedes verlos en la propia página o abrirlos en YouTube. Cada ficha indica el título, el canal oficial y por qué puede ayudar.',
    guidePath: '/videos',
    guideLabel: 'Vídeos útiles',
    sources: [
      {
        label: 'Autismo: otra forma de ser en el mundo',
        href: 'https://www.youtube.com/watch?v=H2YIsFPoRfg',
      },
      {
        label: 'Hablamos con Ruth Vidriales',
        href: 'https://www.youtube.com/watch?v=anZSCyIJVEA',
      },
    ],
  },
  {
    id: 'atencion-temprana',
    question: '¿Cómo se pide la atención temprana de 0 a 6 años?',
    shortLabel: 'Atención temprana',
    keywords: [
      'atencion temprana',
      'atención temprana',
      'uat',
      '0 a 6',
      'cero a seis',
      'pediatra',
    ],
    answer:
      'En Canarias, la atención temprana es un servicio público, universal y gratuito para niños y niñas de 0 a 6 años, regulado por la Ley 12/2019. Pide cita con pediatría del Servicio Canario de la Salud. No hace falta esperar al certificado de discapacidad, a la dependencia ni a un diagnóstico confirmado. Pediatría puede derivar a la Unidad de Atención Temprana. En el resto de España, cada comunidad organiza el servicio; el acuerdo estatal de enero de 2025 fija una referencia de 45 días como máximo desde la detección hasta la intervención.',
    guidePath: '/ayudas#atencion-temprana',
    guideLabel: 'Atención temprana en Ayudas y trámites',
    sources: [
      {
        label: 'Ley 12/2019 de atención temprana en Canarias',
        href: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2019-8708',
      },
      {
        label: 'Protocolo de Atención Temprana del SCS (2026)',
        href: 'https://www3.gobiernodecanarias.org/sanidad/scs/content/2d7efc46-90ab-11f1-b70e-757fc82b27e5/ProtocoloAtencionTemprana.pdf',
      },
    ],
  },
  {
    id: 'dependencia',
    question: '¿Cómo se pide la Ley de Dependencia?',
    shortLabel: 'Dependencia',
    keywords: [
      'dependencia',
      'saad',
      'ley 39',
      '2066',
      'pia',
      'gran dependencia',
    ],
    answer:
      'La dependencia y la discapacidad son trámites distintos. La dependencia valora cuánta ayuda necesita la persona en la vida diaria y también puede pedirse para menores de 6 años. En Canarias se solicita con el procedimiento 2066, sin tasa y durante todo el año. La ficha autonómica indica un plazo de resolución de 6 meses; el texto estatal actual de la Ley 39/2006, modificado en 2026, establece un máximo de 3 meses. En otras comunidades se presenta ante el organismo autonómico.',
    guidePath: '/ayudas#dependencia',
    guideLabel: 'Ley de Dependencia en Ayudas y trámites',
    sources: [
      {
        label: 'Sede de Canarias: procedimiento 2066',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/2066',
      },
      {
        label: 'BOE: Ley 39/2006 de Dependencia',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-21990',
      },
    ],
  },
  {
    id: 'irpf',
    question: '¿Qué deducciones del IRPF puedo mirar si hay discapacidad?',
    shortLabel: 'IRPF y Modelo 143',
    keywords: [
      'irpf',
      'modelo 143',
      '143',
      'deduccion',
      'deducción',
      'hacienda',
      '1200',
      '1.200',
    ],
    answer:
      'La deducción estatal por descendiente con discapacidad a cargo llega hasta 1.200 € al año si el grado es igual o superior al 33 % y se cumplen el resto de requisitos. Puedes aplicarla en la renta o pedir el cobro anticipado con el Modelo 143. En Canarias, si las rentas no superan los límites publicados, hay una deducción de 600 € por familiar dependiente con discapacidad igual o superior al 65 %. Esa deducción autonómica no se aplica con un grado del 33 % al 64 %.',
    guidePath: '/ayudas#irpf',
    guideLabel: 'Deducciones del IRPF en Ayudas y trámites',
    sources: [
      {
        label: 'Agencia Tributaria: Modelo 143',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ciudadanos-familias-personas-discapacidad/deducciones-personas-discapacidad/modelo-143-abono-anticipado-deduccion-ascendiente.html',
      },
      {
        label: 'Agencia Tributaria: Canarias, familiares dependientes con discapacidad',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025-deducciones-autonomicas/comunidad-autonoma-canarias/familiares-dependientes-discapacidad.html',
      },
    ],
  },
  {
    id: 'inss',
    question: '¿Qué prestación da el INSS por un hijo o menor a cargo con discapacidad?',
    shortLabel: 'Prestación INSS',
    keywords: [
      'inss',
      'seguridad social',
      'hijo a cargo',
      'menor a cargo',
      '83,33',
      '1000',
    ],
    answer:
      'En 2026, la asignación por un menor de 18 años con discapacidad igual o superior al 33 % es de 1.000 € al año, es decir, 83,33 € al mes. No hay límite de ingresos familiares cuando se pide por un hijo o menor con discapacidad. Primero se solicita el grado en la comunidad autónoma y después la prestación al INSS. También puedes presentar la solicitud al INSS mientras esperas la resolución, aportando el justificante de haberla pedido.',
    guidePath: '/ayudas#inss',
    guideLabel: 'Prestación del INSS en Ayudas y trámites',
    sources: [
      {
        label: 'Seguridad Social: asignación por hijo o menor a cargo',
        href: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10967/27924?changeLanguage=es',
      },
      {
        label: 'Sede electrónica de la Seguridad Social',
        href: 'https://sede.seg-social.gob.es/',
      },
    ],
  },
  {
    id: 'cume',
    question: '¿El autismo da derecho a la prestación CUME en 2027?',
    shortLabel: 'CUME 2027',
    keywords: [
      'cume',
      'cuidado de menores',
      'reduccion de jornada',
      'reducción de jornada',
      'permiso laboral',
      'nivel 3',
      '2027',
    ],
    answer:
      'La CUME no se concede automáticamente por un diagnóstico de autismo. Hasta el 4 de enero de 2027, el listado del Real Decreto 1148/2011 no incluye específicamente el autismo. Desde el 5 de enero de 2027, el Real Decreto 957/2026 incorpora el trastorno del espectro autista con nivel 3 de apoyo. No incluye con carácter general los niveles 1 y 2. Además hacen falta un ingreso hospitalario o una situación equivalente, una necesidad de cuidado directo, continuo y permanente acreditada por un médico del servicio público de salud, y una reducción de jornada de al menos el 50 %.',
    guidePath: '/ayudas#cume',
    guideLabel: 'Permisos laborales y CUME en Ayudas y trámites',
    sources: [
      {
        label: 'BOE: Real Decreto 957/2026',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-23176',
      },
      {
        label: 'BOE: Real Decreto 1148/2011',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-13119',
      },
    ],
  },
]
