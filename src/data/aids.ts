export type AidBlock = {
  id: string
  title: string
  kicker?: string
  paragraphs: string[]
  bullets?: string[]
  steps?: string[]
  table?: { headers: string[]; rows: string[][] }
  highlight?: string
  sources: { label: string; href: string }[]
}

export const AID_SECTIONS: AidBlock[] = [
  {
    id: 'atencion-temprana',
    title: 'Atención temprana (0 a 6 años)',
    kicker: 'Canarias y resto de España',
    paragraphs: [
      'En Canarias, la atención temprana está regulada por la Ley 12/2019. Es un servicio público, universal y gratuito para niños y niñas de 0 a 6 años con trastornos del desarrollo o riesgo de tenerlos.',
      'No hace falta esperar a tener el certificado de discapacidad, el reconocimiento de dependencia ni un diagnóstico confirmado.',
    ],
    bullets: [
      'Pide cita con el pediatra o la pediatra de atención primaria del Servicio Canario de la Salud y explica qué observas. Lleva informes del colegio o de otros profesionales si los tienes.',
      'Si la detección se hace en la familia, el centro educativo o los servicios sociales, la derivación se canaliza a través de pediatría de atención primaria.',
      'Pediatría puede derivar directamente a la Unidad de Atención Temprana (UAT) de referencia. También pueden derivar algunos servicios hospitalarios especializados.',
      'La UAT realiza una primera visita de valoración y acogida, evalúa las necesidades y establece la intervención y el seguimiento.',
      'Al cumplir 6 años termina esta etapa y se coordina el paso a los apoyos que necesite. La discapacidad y la dependencia se solicitan por separado.',
    ],
    highlight:
      'En el resto de España, cada comunidad autónoma organiza su servicio. Empieza consultando en pediatría del centro de salud; también puedes preguntar en los servicios sociales o en el centro educativo. El acuerdo estatal de enero de 2025 establece un marco común para que la atención temprana de 0 a 6 años sea gratuita y de calidad, con una referencia de 45 días como máximo desde la detección hasta la intervención.',
    sources: [
      {
        label: 'Ley 12/2019, de atención temprana en Canarias',
        href: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2019-8708',
      },
      {
        label: 'Protocolo de la Red de Atención Temprana de Canarias, SCS (2026)',
        href: 'https://www3.gobiernodecanarias.org/sanidad/scs/content/2d7efc46-90ab-11f1-b70e-757fc82b27e5/ProtocoloAtencionTemprana.pdf',
      },
      {
        label: 'Ministerio de Derechos Sociales: acuerdo estatal sobre atención temprana',
        href: 'https://www.dsca.gob.es/es/comunicacion/notas-prensa/se-aprueba-primer-acuerdo-estatal-mejorar-atencion-temprana-reducir',
      },
      {
        label: 'Publicación del acuerdo en el BOE',
        href: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-3770',
      },
    ],
  },
  {
    id: 'dependencia',
    title: 'Ley de Dependencia (SAAD — Ley 39/2006)',
    kicker: 'Canarias y España',
    paragraphs: [
      'La dependencia y la discapacidad son trámites distintos. La dependencia valora cuánta ayuda necesita la persona para las actividades de la vida diaria. También pueden solicitarla las familias de niños y niñas menores de 6 años, para quienes existe una escala de valoración específica.',
      'Los importes dependen del grado y, según la prestación, de la capacidad económica. Los apoyos concretos se recogen en el Programa Individual de Atención (PIA).',
    ],
    bullets: [
      'Grado I, dependencia moderada: necesita ayuda para varias actividades de la vida diaria al menos una vez al día, o apoyos intermitentes o limitados.',
      'Grado II, dependencia severa: necesita ayuda dos o tres veces al día, sin apoyo permanente de una persona cuidadora, o apoyos extensos.',
      'Grado III, gran dependencia: necesita ayuda varias veces al día y apoyo continuo de otra persona, o apoyos generalizados.',
      'Servicios: prevención, promoción de la autonomía personal, teleasistencia, ayuda a domicilio, asistencia personal, centros de día y de noche, atención residencial y productos de apoyo, entre otros.',
      'Prestación económica vinculada al servicio: ayuda a pagar un servicio cuando no es posible acceder a uno público o concertado.',
      'Prestación económica para cuidados en el entorno familiar: apoya a la familia cuando la persona recibe cuidados en casa y se dan las condiciones adecuadas.',
      'Asistencia personal: facilita contratar a una persona que apoye la autonomía.',
      'Requisitos generales: estar en alguno de los grados de dependencia y residir en España. Con carácter general se exigen cinco años de residencia, dos de ellos inmediatamente anteriores a la solicitud; para menores de cinco años, este periodo se exige a quien tenga su guarda y custodia. Hay excepciones previstas en la ley.',
    ],
    steps: [
      'Pide el informe de salud y prepara el certificado de empadronamiento.',
      'Rellena la solicitud del procedimiento 2066 y adjunta el documento de identidad, la acreditación de representación y, cuando corresponda, la declaración de la persona cuidadora no profesional.',
      'Preséntala por internet en la sede electrónica o en una oficina de registro. No tiene tasa y se puede presentar durante todo el año.',
      'Acude a la valoración y espera la resolución del grado y del PIA.',
      'Si las necesidades cambian, puedes pedir una revisión.',
    ],
    highlight:
      'La ficha del Gobierno de Canarias indica un plazo de resolución de 6 meses. El texto estatal actual de la Ley 39/2006, modificado en 2026, establece un máximo de 3 meses. En otras comunidades, presenta la solicitud ante el organismo de tu comunidad autónoma. Los servicios sociales municipales pueden orientarte. En Ceuta y Melilla interviene el IMSERSO.',
    sources: [
      {
        label: 'BOE: Ley 39/2006 de Dependencia',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-21990',
      },
      {
        label: 'Sede del Gobierno de Canarias: reconocimiento de la dependencia',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/2066',
      },
      {
        label: 'IMSERSO: tramitación de la dependencia',
        href: 'https://imserso.es/autonomia-personal-dependencia/sistema-autonomia-atencion-dependencia-saad/preguntas-frecuentes/tramitacion-reconocimiento-situacion-dependencia-derecho-prestaciones-sistema',
      },
      {
        label: 'IMSERSO: órganos gestores de cada comunidad',
        href: 'https://imserso.es/autonomia-personal-dependencia/sistema-autonomia-atencion-dependencia-saad/organos-gestores-ca-direcciones-territoriales-imserso',
      },
    ],
  },
  {
    id: 'irpf',
    title: 'Deducciones fiscales en el IRPF',
    kicker: 'Hasta 1.200 € al año, Modelo 143 y deducciones de Canarias',
    paragraphs: [
      'La deducción estatal por descendiente con discapacidad a cargo llega hasta 1.200 € al año por cada descendiente con un grado de discapacidad igual o superior al 33 %. El hijo o la hija debe convivir contigo y no tener rentas anuales superiores a 8.000 €, sin contar las exentas. Con discapacidad, no hay límite de edad para aplicar el mínimo por descendientes.',
      'Quien la solicita debe trabajar por cuenta ajena o propia y estar de alta en la Seguridad Social o mutualidad, o cobrar prestaciones por desempleo o una pensión de las previstas en la ley. Se calcula por los meses en que se cumplen los requisitos. Para personas trabajadoras, tiene como límite las cotizaciones a la Seguridad Social. Si ambos progenitores tienen derecho, se reparte a partes iguales, salvo que uno ceda su derecho al otro conforme a las reglas de Hacienda.',
      'Cobro anticipado: presenta el Modelo 143 en la Agencia Tributaria, uno por cada hijo o hija. En la modalidad colectiva, ambos progenitores solicitan juntos el pago y se abonan 100 € al mes a la persona designada. En la modalidad individual se cobra la parte que corresponda. También puedes aplicarla directamente en la declaración de la renta. Si cambian las circunstancias, comunícalo a la Agencia Tributaria.',
      'El mínimo por discapacidad no es un pago directo: es una parte de la renta que recibe un tratamiento favorable en el cálculo del impuesto. Son 3.000 € con discapacidad de entre el 33 % y el 64 %. Se suman 3.000 € si necesita ayuda de otra persona o tiene movilidad reducida. Con discapacidad igual o superior al 65 %, el mínimo es de 12.000 € en total (9.000 € más 3.000 € por gastos de asistencia). Revisa en el borrador de la renta que aparecen correctamente los datos de discapacidad de tu hijo o hija.',
    ],
    bullets: [
      'Las deducciones autonómicas de Canarias se aplican a contribuyentes con residencia habitual en Canarias y requieren que las rentas no superen 46.455 € en tributación individual o 61.770 € en tributación conjunta.',
      'Familiares dependientes con discapacidad: 600 € por cada descendiente o ascendiente con discapacidad igual o superior al 65 % que dé derecho al mínimo por discapacidad. No se aplica con un grado del 33 % al 64 %. Además, si necesita ayuda de otra persona, se puede deducir el 20 % de las cuotas a la Seguridad Social de una persona empleada de hogar, hasta 500 € al año.',
      'Gastos de estudios no superiores: libros de texto, material didáctico, transporte, uniforme y comedor escolar. Máximo de 133 € por el primer hijo o hija y 66 € adicionales por cada uno de los demás. No es exclusiva para familias con discapacidad.',
      'Gastos de guardería: 18 % de lo pagado en guarderías autorizadas por menores de 3 años, con un máximo de 530 € al año por hijo o hija. Tampoco es exclusiva por discapacidad.',
      'Guarda las facturas e incluye estas deducciones en la declaración de la renta, en el apartado de deducciones de Canarias.',
    ],
    highlight:
      'Los manuales publicados por la Agencia Tributaria corresponden al IRPF 2025. Las mismas cantidades autonómicas figuran en el texto consolidado del Decreto Legislativo 1/2009 de Canarias.',
    sources: [
      {
        label: 'BOE: Ley 35/2006 del IRPF',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764',
      },
      {
        label: 'Agencia Tributaria: solicitud de abono anticipado con el Modelo 143',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-especifico-personas-discapacidad/irpf-2025/deducciones-personas-discapacidad-cargo-dafas/abono-anticipado-deducciones/solicitud-abono-anticipado-tramitacion.html',
      },
      {
        label: 'Agencia Tributaria: Modelo 143',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ciudadanos-familias-personas-discapacidad/deducciones-personas-discapacidad/modelo-143-abono-anticipado-deduccion-ascendiente.html',
      },
      {
        label: 'Agencia Tributaria: mínimo por discapacidad',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/manual-especifico-personas-discapacidad/irpf-2025/minimos/minimo-discapacidad.html',
      },
      {
        label: 'Agencia Tributaria: Canarias, familiares dependientes con discapacidad',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025-deducciones-autonomicas/comunidad-autonoma-canarias/familiares-dependientes-discapacidad.html',
      },
      {
        label: 'Agencia Tributaria: Canarias, gastos de estudios no superiores',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025-deducciones-autonomicas/comunidad-autonoma-canarias/gastos-estudios-no-superiores.html',
      },
      {
        label: 'Agencia Tributaria: Canarias, gastos de custodia en guarderías',
        href: 'https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025-deducciones-autonomicas/comunidad-autonoma-canarias/gastos-custodia-guarderias.html',
      },
      {
        label: 'BOE: Decreto Legislativo 1/2009 de Canarias',
        href: 'https://www.boe.es/buscar/act.php?id=BOC-j-2009-90008',
      },
    ],
  },
  {
    id: 'inss',
    title: 'Prestación de la Seguridad Social (INSS) por hijo o menor a cargo con discapacidad',
    kicker: 'Importes de 2026',
    paragraphs: [
      'Para 2027, el Gobierno ha anunciado 6.171,60 € anuales para mayores de 18 años con discapacidad igual o superior al 65 % y 9.255,60 € para el supuesto del 75 %.',
      'No hay límite de ingresos familiares cuando se solicita por un hijo o menor con discapacidad. No debe existir otra prestación de la misma naturaleza que sea incompatible.',
    ],
    table: {
      headers: ['Situación', 'Importe anual', 'Importe mensual'],
      rows: [
        [
          'Menor de 18 años con discapacidad igual o superior al 33 %',
          '1.000,00 €',
          '83,33 €',
        ],
        [
          'Mayor de 18 años con discapacidad igual o superior al 65 %',
          '5.962,80 €',
          '496,90 €',
        ],
        [
          'Mayor de 18 años con discapacidad igual o superior al 75 % que necesita ayuda de otra persona',
          '8.942,40 €',
          '745,20 €',
        ],
      ],
    },
    bullets: [
      'Tener a cargo a un hijo, una hija o un menor en acogimiento familiar permanente o guarda con fines de adopción, que conviva con la familia y dependa económicamente de ella.',
      'Residir en territorio español, en las condiciones que establece la Seguridad Social.',
      'Tener reconocido el grado de discapacidad correspondiente.',
    ],
    steps: [
      'Solicita el reconocimiento del grado de discapacidad en tu comunidad autónoma.',
      'Presenta la solicitud al INSS con los documentos de identidad y el libro de familia o certificado de nacimiento. Puedes hacerlo a través de la sede electrónica de la Seguridad Social o en un centro de atención.',
      'También puedes presentar la solicitud al INSS mientras esperas la resolución de discapacidad, aportando el justificante de haberla pedido. El INSS suspenderá el trámite hasta recibir esa resolución.',
    ],
    sources: [
      {
        label: 'Seguridad Social: asignación por hijo o menor a cargo con discapacidad',
        href: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10967/27924?changeLanguage=es',
      },
      {
        label: 'Seguridad Social: cuantías',
        href: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10967/27924/27936?changeLanguage=es',
      },
      {
        label: 'Seguridad Social: requisitos',
        href: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10967/27924/27930?changeLanguage=es',
      },
      {
        label: 'Seguridad Social: solicitud y documentos',
        href: 'https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/PrestacionesPensionesTrabajadores/10967/27924/27942?changeLanguage=es',
      },
      {
        label: 'Sede electrónica de la Seguridad Social',
        href: 'https://sede.seg-social.gob.es/',
      },
      {
        label: 'BOE: Real Decreto 241/2026, revalorización de prestaciones en 2026',
        href: 'https://www.boe.es/boe/dias/2026/03/26/pdfs/BOE-A-2026-6977.pdf',
      },
      {
        label: 'La Moncloa: revalorización para 2027',
        href: 'https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/paginas/2026/171226-revalorizacion-pensiones.aspx',
      },
    ],
  },
  {
    id: 'cume',
    title: 'Permisos laborales, reducción de jornada y prestación CUME',
    kicker: 'Novedad oficial desde el 5 de enero de 2027',
    paragraphs: [
      'Estos derechos corresponden al personal laboral. El convenio colectivo puede mejorarlos. La prestación por cuidado de menores afectados por cáncer u otra enfermedad grave (CUME) no se concede automáticamente por tener un diagnóstico de autismo.',
      'Hasta el 4 de enero de 2027, el listado del Real Decreto 1148/2011 no incluye específicamente el autismo. Puede corresponder si el niño o la niña tiene otra enfermedad incluida en ese listado y cumple el resto de requisitos.',
      'Desde el 5 de enero de 2027, el Real Decreto 957/2026 incorpora al listado el «Trastorno del espectro autista, nivel 3 de apoyo» (anexo I, punto 39). No incluye con carácter general los niveles 1 y 2.',
    ],
    bullets: [
      'Adaptar la jornada (art. 34.8): puedes solicitar cambios en la duración o distribución del horario, incluido el trabajo a distancia, para conciliar. Se aplica hasta que el hijo o la hija cumpla 12 años y también después si tiene necesidades de cuidado. La empresa debe negociar la solicitud.',
      'Reducción de jornada (art. 37.6): entre un octavo y la mitad de la jornada diaria, con reducción proporcional del salario, para cuidar a menores de 12 años o a una persona con discapacidad que no trabaje de forma remunerada. Avisa a la empresa con 15 días de antelación o con el plazo que marque el convenio (art. 37.7).',
      'Permiso retribuido de cinco días (art. 37.3.b): por accidente o enfermedad grave, hospitalización o intervención quirúrgica sin hospitalización que requiera reposo en casa.',
      'Ausencias urgentes (art. 37.9): puedes ausentarte por motivos familiares urgentes relacionados con enfermedad o accidente. Son retribuidas las horas de ausencia equivalentes a cuatro días al año, conforme al convenio colectivo o al acuerdo entre la empresa y la representación de las personas trabajadoras.',
      'Excedencia (art. 46.3): hasta tres años para cuidar a cada hijo o hija desde el nacimiento, adopción o acogimiento, y hasta dos años, salvo mejora por convenio, para cuidar a un familiar con discapacidad que no pueda valerse por sí mismo y no trabaje de forma remunerada. En general, la excedencia no está retribuida.',
      'Permiso parental (art. 48 bis): hasta ocho semanas para cuidar a un hijo o hija hasta que cumpla 8 años.',
      'Nacimiento o adopción (art. 48.6): si el hijo o la hija tiene una discapacidad, el permiso por nacimiento o adopción se amplía dos semanas, una para cada progenitor; en familias monoparentales, la única persona progenitora disfruta de la ampliación completa.',
      'Para la CUME debe existir un ingreso hospitalario o una situación equivalente, y una necesidad de cuidado directo, continuo y permanente acreditada por un médico del servicio público de salud. La escolarización puede ser compatible si se mantienen esas necesidades.',
      'La persona trabajadora debe reducir su jornada al menos un 50 %. Con carácter general, ambos progenitores deben trabajar, salvo en familias monoparentales y otros supuestos previstos.',
      'La prestación equivale al 100 % de la base reguladora, aplicada al porcentaje de jornada reducido. La gestionan el INSS o la mutua.',
    ],
    steps: [
      'Consulta con el equipo médico que atiende a tu hijo o hija si cumple los requisitos.',
      'Pide la declaración médica.',
      'Presenta la solicitud ante la mutua o el INSS antes de organizar la reducción de jornada. Confirma con ellos el procedimiento.',
    ],
    highlight:
      'Desde el 5 de enero de 2027, el autismo con nivel 3 de apoyo entra en el listado de la CUME. Siguen haciendo falta el resto de requisitos: no basta el diagnóstico por sí solo.',
    sources: [
      {
        label: 'BOE: Estatuto de los Trabajadores',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430',
      },
      {
        label: 'BOE: Real Decreto 1148/2011, CUME hasta el 4 de enero de 2027',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2011-13119',
      },
      {
        label: 'BOE: Real Decreto 957/2026, CUME desde el 5 de enero de 2027',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-23176',
      },
    ],
  },
  {
    id: 'otras-ayudas',
    title: 'Otras ayudas y bonificaciones útiles',
    kicker: 'Tarjeta de discapacidad, familia numerosa, bono social y servicios sociales',
    paragraphs: [
      'En Canarias, solicita el reconocimiento del grado de discapacidad mediante el procedimiento 1978, por internet o en un registro. Adjunta informes clínicos actualizados. No tiene tasa y está abierto todo el año. En otras comunidades se solicita al organismo autonómico correspondiente.',
      'Con un grado reconocido igual o superior al 33 %, puedes obtener la tarjeta digital en la aplicación Discapacidad Canarias, entrando con Cl@ve, DNIe o certificado electrónico. Si el reconocimiento es provisional, existe un trámite específico para la tarjeta provisional.',
    ],
    bullets: [
      'Bono social eléctrico: es un descuento en la factura de la luz de la vivienda habitual. La persona titular debe estar acogida al precio voluntario para el pequeño consumidor (PVPC). Puede solicitarse por ingresos bajos o por tener título de familia numerosa, entre otros supuestos.',
      'Si algún miembro de la unidad de convivencia tiene una discapacidad igual o superior al 33 % o una dependencia de grado II o III, el límite de ingresos aumenta en una cantidad equivalente a 1 IPREM. La discapacidad por sí sola no da derecho automático al bono.',
      'Cómo solicitar el bono social: presenta la solicitud a una comercializadora de referencia. Con carácter general dura dos años y después hay que renovarlo. El porcentaje de descuento ha cambiado en distintas ocasiones; consulta el vigente en la información del Ministerio.',
      'Familia numerosa: una familia con dos hijos o hijas, cuando al menos uno tiene una discapacidad igual o superior al 33 %, se equipara a familia numerosa. Cada hijo o hija con discapacidad cuenta como dos únicamente para determinar la categoría de la familia (general o especial).',
      'En 2026, la categoría especial corresponde, con carácter general, a familias de cinco o más hijos. Desde el 1 de enero de 2027, el Real Decreto-ley 35/2026 la amplía a familias de cuatro o más hijos, además de otros supuestos.',
      'Cómo solicitar el título de familia numerosa: en Canarias, mediante el procedimiento 2058, por internet o en un registro, sin tasa y durante todo el año. En el resto de España, ante el organismo de la comunidad autónoma. Adjunta la documentación familiar y la resolución de discapacidad.',
      'Ayudas municipales y autonómicas: en Canarias, la Ley 16/2019 contempla prestaciones económicas para necesidades básicas, apoyo a las personas que cuidan en el entorno familiar, cuidados personales y domésticos, accesibilidad de la vivienda y situaciones de urgencia social. Las cuantías y convocatorias dependen de cada ayuntamiento, cabildo o comunidad autónoma.',
      'Cómo solicitar las ayudas de servicios sociales: pide cita en los servicios sociales de tu ayuntamiento. Lleva un documento de identidad, el empadronamiento, justificantes de ingresos y los informes de discapacidad o dependencia que tengas. Explica qué necesitas y pregunta por ayudas abiertas, servicios de respiro y apoyo para presentar otras solicitudes.',
    ],
    sources: [
      {
        label: 'Gobierno de Canarias: reconocimiento del grado de discapacidad',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/1978',
      },
      {
        label: 'Guía de la tarjeta acreditativa digital',
        href: 'https://www.gobiernodecanarias.org/derechossociales/documentos/discapacidad/Guia_interactiva_de_Tarjeta_Acreditativa.pdf',
      },
      {
        label: 'Tarjeta acreditativa provisional',
        href: 'https://sede.gobiernodecanarias.org/sede/movil/tramites/10438',
      },
      {
        label: 'BOE: Real Decreto 897/2017 del bono social',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2017-11505',
      },
      {
        label: 'MITECO: preguntas frecuentes sobre el bono social',
        href: 'https://www.miteco.gob.es/es/energia/pobreza-energetica/pe-001/preguntas-frecuentes-bono-social.html',
      },
      {
        label: 'BOE: Ley 40/2003 de protección a las familias numerosas',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-21052',
      },
      {
        label: 'BOE: Real Decreto-ley 35/2026',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2026-23604',
      },
      {
        label: 'Gobierno de Canarias: título de familia numerosa',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/2058',
      },
      {
        label: 'BOE: Ley 16/2019 de Servicios Sociales de Canarias',
        href: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-8794',
      },
      {
        label: 'BOE: mapa común de servicios y prestaciones de los servicios sociales en España',
        href: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-14002',
      },
    ],
  },
]
