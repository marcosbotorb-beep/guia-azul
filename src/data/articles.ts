import type { Article } from '../types'

export const ARTICLES: Article[] = [
  {
    slug: 'primeros-pasos-en-casa',
    title:
      'Acaban de diagnosticar a tu hijo o sobrino: primeros pasos en casa sin agobiarse',
    category: 'dia-a-dia',
    excerpt:
      'Una guía calmada para los primeros días en casa: rutinas, anticipación, menos ruido y cómo cuidar también a quien cuida.',
    publishedLabel: 'diciembre 2026',
    verifiedLabel: 'Orientación familiar revisada en diciembre 2026',
    readingMinutes: 8,
    summary: [
      'No hace falta resolverlo todo el mismo día. Un paso claro vale más que diez prisas.',
      'En casa ayudan las rutinas previsibles, decir qué viene ahora y qué viene después, y bajar el ruido y las luces.',
      'Padres, tíos, tías, abuelos y abuelas pueden acompañar de formas distintas, sin juicios.',
      'El descanso de quien cuida también forma parte del cuidado.',
      'Los planes clínicos los marcan el pediatra, el neuropediatra y los terapeutas.',
    ],
    sections: [
      {
        id: 'despues-del-diagnostico',
        title: 'Después del diagnóstico, la casa necesita calma',
        paragraphs: [
          'Si acabas de oír la palabra autismo, o TEA, es normal que el día se quede un poco en silencio. A veces hay alivio, porque por fin hay un nombre. A veces hay miedo, cansancio o muchas preguntas a la vez. Las dos cosas pueden convivir.',
          'Esta guía nace de la experiencia de una familia en Tenerife. No sustituye a ningún profesional. Solo quiere acompañarte con ideas sencillas para los primeros días en casa, cuando todavía no sabes por dónde empezar.',
          'Un diagnóstico no cambia a tu hijo o a tu sobrino de un día para otro. Sigue siendo la misma persona, con sus gustos, su risa y su manera de estar en el mundo. Lo que cambia es que ahora puedes mirar con más claridad qué le ayuda y qué le cansa.',
        ],
      },
      {
        id: 'papel-de-la-familia',
        title: 'El papel de padres, tíos, tías, abuelos y abuelas',
        paragraphs: [
          'En muchas casas de las islas el cuidado se reparte. Están quienes viven el día a día, y también tíos, tías, abuelos y abuelas que recogen del colegio, se quedan una tarde o acompañan a un trámite.',
          'Si eres padre o madre, no tienes que saberlo todo esta semana. Puedes pedir ayuda concreta: una tarde de descanso, una llamada al colegio o alguien que se quede con el niño mientras reúnes papeles.',
          'Si eres tío o tía, tu sitio puede ser muy valioso y muy concreto. Escuchar sin corregir. Acompañar a una cita. Quedarte un rato para que quien cuida pueda ducharse o dormir. Preguntar “¿qué te vendría bien hoy?” suele ayudar más que dar consejos sin que te los pidan.',
          'Si eres abuelo o abuela, tu calma cuenta. A veces basta con mantener la misma merienda, el mismo cuento o el mismo paseo. La previsibilidad también es una forma de cariño.',
        ],
        note: 'Cada familia organiza el cuidado a su manera. Lo importante es que nadie se quede solo con todas las tareas.',
      },
      {
        id: 'rutinas',
        title: 'Mantener rutinas previsibles',
        paragraphs: [
          'Muchos niños y niñas en el espectro se sienten más seguros cuando el día tiene un orden reconocible. Eso no significa vivir con un reloj rígido. Significa que las cosas importantes ocurren de una forma parecida: levantarse, desayunar, salir, volver, merendar, baño, cuento, dormir.',
          'Si un día se tuerce, no hace falta compensarlo con más exigencia. Puedes volver al siguiente paso conocido. “Ahora toca merendar” a veces basta para recuperar el hilo.',
        ],
        bullets: [
          'Elige tres o cuatro momentos fijos del día y cuídalos con especial cariño.',
          'Avisa con un poco de tiempo cuando algo va a cambiar: “en un ratito nos vamos”.',
          'Si hay visita, médico o un plan distinto, explícalo con frases cortas y, si ayuda, con un dibujo o una foto.',
          'Repite las mismas palabras para las mismas acciones. La repetición da seguridad.',
        ],
      },
      {
        id: 'anticipacion-visual',
        title: 'Anticipación visual sencilla: qué viene ahora y qué viene después',
        paragraphs: [
          'No hace falta un material caro ni una pared llena de pictogramas. Al principio puede bastar con dos tarjetas, dos fotos del móvil o dos dibujos: ahora y después.',
          'Por ejemplo: ahora el baño, después el cuento. Ahora el colegio, después el parque. Esa secuencia corta reduce la incertidumbre, que para muchas familias es una de las fuentes de más tensión.',
        ],
        steps: [
          {
            title: 'Elige dos momentos del día que suelan costar',
            detail:
              'La salida de casa, el baño o la hora de apagar la pantalla suelen ser buenos puntos de partida.',
          },
          {
            title: 'Prepara una señal clara',
            detail:
              'Una foto, un dibujo o incluso el objeto real: el pijama, la mochila, el cepillo.',
          },
          {
            title: 'Di la secuencia en voz baja y sin prisa',
            detail:
              '“Ahora nos ponemos el pijama. Después, el cuento.” Espera un momento antes de repetir.',
          },
          {
            title: 'Mantén la misma señal varios días',
            detail:
              'Si cambias el dibujo cada tarde, la anticipación pierde fuerza. La sencillez ayuda.',
          },
        ],
      },
      {
        id: 'sobrecarga-sensorial',
        title: 'Bajar la sobrecarga sensorial',
        paragraphs: [
          'Hay días en que el ruido, las luces fuertes o un cambio brusco pesan más. No siempre se ve desde fuera. A veces el niño se tapa los oídos, se irrita, se queda quieto o necesita salir de la habitación.',
          'En casa puedes probar cosas sencillas, sin convertir el salón en un laboratorio. Observa qué le calma y qué le altera, y anótalo si te ayuda a recordarlo.',
        ],
        bullets: [
          'Baja el volumen de la televisión y evita tener varias pantallas a la vez.',
          'Si la luz del techo resulta dura, prueba una luz más suave en ese rincón.',
          'Avisa antes de un ruido fuerte: la batidora, el secador, el timbre.',
          'Deja un sitio tranquilo, aunque sea un cojín y una manta, donde pueda retirarse un momento.',
          'Evita, cuando se pueda, pasar de una actividad a otra de golpe.',
        ],
        note: 'Si la sobrecarga es intensa o se repite mucho, coméntalo con el pediatra, el neuropediatra o el terapeuta. Ellos pueden orientar el plan clínico.',
      },
      {
        id: 'familia-extensa',
        title: 'Cómo hablar con la familia extensa sin juicios',
        paragraphs: [
          'A veces el comentario duele más que el trámite. “Eso es una rabieta.” “En mi época no había tanto diagnóstico.” “Lo que necesita es mano dura.” Esas frases cansan, aunque vengan de personas que quieren ayudar.',
          'Puedes responder con calma y con un límite claro. No hace falta ganar una discusión en la comida del domingo.',
        ],
        bullets: [
          'Explica lo esencial: “Le ayuda saber qué viene después” o “El ruido alto le cansa mucho”.',
          'Pide una ayuda concreta: bajar la tele, avisar antes de irse, no insistir con un abrazo si hoy no lo quiere.',
          'Si alguien no está preparado para oírlo, puedes aplazar la conversación. Cuidarte también es cuidar.',
          'Agradece lo que sí hacen bien. Un abuelo que respeta la rutina merece que se lo digas.',
        ],
      },
      {
        id: 'descanso',
        title: 'Cuidar el descanso de quien cuida',
        paragraphs: [
          'El cansancio se acumula en silencio. Noches cortas, citas, papeles, el colegio, las miradas. Si quien cuida no descansa, la casa entera lo nota.',
          'Pedir relevo no es fallar. Es una forma de sostener el cuidado en el tiempo. Diez minutos de silencio, una ducha sin prisa o una noche en la que otra persona se queda a cargo pueden cambiar el día siguiente.',
        ],
        bullets: [
          'Anota una tarea que otra persona de confianza pueda hacer esta semana.',
          'Protege, aunque sea un rato corto, un momento sin pantallas y sin gestiones.',
          'Si el agotamiento te desborda, habla con tu médico de cabecera. Pedir ayuda también es un paso práctico.',
        ],
      },
      {
        id: 'profesionales',
        title: 'Apoyarte en pediatras, neuropediatras y terapeutas',
        paragraphs: [
          'Esta guía habla de la vida en casa. Los planes clínicos, las terapias y cualquier decisión de salud corresponden a los profesionales: pediatría, neuropediatría y el equipo terapéutico que acompañe a la familia, si ya está en marcha o si va a empezar.',
        ],
      },
    ],
    sources: [
      {
        label: 'Autismo España',
        href: 'https://autismo.org.es/',
      },
      {
        label: 'APANATE Tenerife',
        href: 'https://apanate.org/',
      },
      {
        label:
          'Consejería de Educación de Canarias: atención al alumnado con TEA/TGD',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/necesidades_apoyo_educativo/alumnado_nee/trastornos_generalizados_desarrollo/',
      },
    ],
    podcastScript:
      'Hola. Soy Marcos, tío de un niño con autismo, y te hablo desde Tenerife. Si acabas de recibir el diagnóstico de tu hijo o de tu sobrino, no hace falta que lo resuelvas todo hoy. En casa suele ayudar lo sencillo: una rutina que se pueda prever, decir con calma qué viene ahora y qué viene después, y bajar el ruido y las luces cuando el día se pone pesado. Si eres tío, tía, abuelo o abuela, puedes acompañar de una forma muy concreta: escuchar, respetar la rutina y dar un rato de descanso a quien cuida. Habla con la familia extensa sin juicios, pidiendo ayudas claras. Cuida también tu sueño, porque el cansancio se nota en toda la casa. Los planes clínicos los marcan el pediatra, el neuropediatra y los terapeutas. Esta guía solo acompaña con experiencia familiar. Un paso cada vez.',
  },
  {
    slug: 'becas-neae-tea',
    title:
      'Becas NEAE para alumnado con autismo (TEA): cómo funcionan y qué documentos preparar',
    category: 'ayudas',
    excerpt:
      'Qué dice la convocatoria 2026-2027, qué documentos reunir y dónde se presenta la solicitud, sin pasar por el colegio.',
    publishedLabel: 'diciembre 2026',
    verifiedLabel: 'Datos oficiales contrastados en diciembre 2026',
    readingMinutes: 9,
    summary: [
      'La convocatoria 2026-2027 la publicó el Ministerio de Educación en el BOE-B-2026-14562, Resolución de 6 de mayo de 2026. Los umbrales están en el Real Decreto 179/2026.',
      'El plazo de esa convocatoria fue del 19 de mayo al 10 de septiembre de 2026. La solicitud es telemática, en la sede del Ministerio, no en el colegio.',
      'El alumnado con TEA tiene categoría propia desde los 2 años, incluso sin grado de discapacidad reconocido.',
      'Hay una ayuda fija de 400 € y otras ayudas directas variables según renta y patrimonio.',
      'Si lees esto fuera de plazo, entra en la sede oficial para comprobar la convocatoria vigente.',
    ],
    sections: [
      {
        id: 'que-es',
        title: 'Qué es la beca NEAE y por qué importa a las familias',
        paragraphs: [
          'NEAE significa necesidades específicas de apoyo educativo. La beca es una ayuda del Ministerio de Educación, Formación Profesional y Deportes para alumnado que necesita apoyos. El alumnado con trastorno del espectro del autismo, TEA, cuenta con una categoría propia.',
          'Para muchas familias, esta ayuda alivia gastos que llegan juntos: material, desplazamientos, comedor u otras necesidades educativas. Conviene leer la convocatoria con calma y reunir los papeles antes de sentarte a presentar la solicitud.',
        ],
      },
      {
        id: 'convocatoria',
        title: 'La convocatoria del curso 2026-2027',
        paragraphs: [
          'La convocatoria para el curso 2026-2027 se publicó en el Boletín Oficial del Estado como BOE-B-2026-14562, mediante Resolución de 6 de mayo de 2026. Los umbrales de renta y patrimonio figuran en el Real Decreto 179/2026.',
          'El plazo de esa convocatoria fue del 19 de mayo al 10 de septiembre de 2026. Si estás leyendo esta guía después de esa fecha, entra en la sede oficial para comprobar si hay una convocatoria nueva y cuáles son sus fechas. Esta página no inventa plazos posteriores.',
        ],
        note: 'La solicitud se presenta de forma telemática en la sede electrónica del Ministerio de Educación. No se presenta en el colegio. La presentación en papel solo cabe de forma excepcional. Los enlaces oficiales están al final de esta guía.',
      },
      {
        id: 'categoria-tea',
        title: 'El alumnado con TEA tiene categoría propia',
        paragraphs: [
          'En esta convocatoria, el alumnado con TEA cuenta con categoría propia desde los 2 años, cumplidos a 31 de diciembre del año de la convocatoria.',
          'Esa categoría puede acreditarse incluso sin grado de discapacidad reconocido. Para ello se aporta un certificado médico de servicios de salud sostenidos con fondos públicos y un certificado del equipo de orientación educativa y psicopedagógica, el EOEP, o del departamento de orientación.',
          'Si todavía no tienes el grado de discapacidad, no des por hecho que la beca queda fuera de alcance. Reúne esos dos certificados y confirma en la sede oficial qué pide la convocatoria vigente.',
        ],
      },
      {
        id: 'cuantias',
        title: 'Cuantías verificadas de esta convocatoria',
        paragraphs: [
          'Según la información oficial de la convocatoria 2026-2027, hay un subsidio o ayuda complementaria fija de 400 € para gastos adicionales generales.',
          'Además, pueden existir ayudas directas variables según renta y patrimonio: enseñanza hasta 862 €, transporte interurbano hasta 617 €, y también comedor, residencia, reeducación pedagógica o del lenguaje. Las cuantías concretas de comedor, residencia y reeducación dependen de la convocatoria y de la situación de cada familia. Consúltalas en el texto oficial antes de hacer cuentas.',
        ],
        bullets: [
          'Ayuda fija: 400 € para gastos adicionales generales.',
          'Enseñanza: hasta 862 €, según renta y patrimonio.',
          'Transporte interurbano: hasta 617 €, según renta y patrimonio.',
          'También pueden contemplarse comedor, residencia, reeducación pedagógica o del lenguaje.',
        ],
      },
      {
        id: 'documentos',
        title: 'Qué documentos conviene preparar',
        paragraphs: [
          'Cada convocatoria detalla la documentación. Aun así, a las familias les suele ayudar tener a mano, con copias legibles, lo siguiente.',
        ],
        steps: [
          {
            title: 'Certificado médico de servicios de salud públicos',
            detail:
              'Debe proceder de servicios de salud sostenidos con fondos públicos. Guarda el original y una copia clara.',
          },
          {
            title: 'Certificado del EOEP o del departamento de orientación',
            detail:
              'Pídelo en el colegio o al equipo de orientación. A veces tarda unos días, así que conviene solicitarlo pronto.',
          },
          {
            title: 'Datos de identidad y de la unidad familiar',
            detail:
              'Ten a mano la documentación que pida la sede para identificar al alumno o alumna y a la familia.',
          },
          {
            title: 'Información de renta y patrimonio, si te la requieren',
            detail:
              'Las ayudas variables dependen de esos umbrales. El Real Decreto 179/2026 recoge los de esta convocatoria.',
          },
          {
            title: 'Acceso a la sede electrónica',
            detail:
              'La presentación ordinaria es telemática. Si necesitas ayuda con el certificado digital o con el trámite, el colegio no sustituye a la sede, aunque sí puede orientarte sobre el certificado del EOEP.',
          },
        ],
      },
      {
        id: 'donde-presentar',
        title: 'Dónde se presenta y qué no hacer',
        paragraphs: [
          'Presenta la solicitud en la sede electrónica del Ministerio. No la dejes en conserjería ni esperes a que el colegio la envíe por ti.',
          'Si el plazo de 2026-2027 ya cerró, no rellenes formularios antiguos por tu cuenta. Entra en la web oficial, lee la convocatoria vigente y, si algo no queda claro, pide orientación en los canales oficiales del Ministerio.',
        ],
        note: 'Esta guía resume datos publicados. No calcula tu beca ni sustituye la lectura de la convocatoria oficial.',
      },
    ],
    sources: [
      {
        label: 'BOE-B-2026-14562: convocatoria de becas NEAE 2026-2027',
        href: 'https://www.boe.es/buscar/doc.php?id=BOE-B-2026-14562',
      },
      {
        label: 'Sede electrónica del Ministerio de Educación',
        href: 'https://sede.educacion.gob.es',
      },
      {
        label: 'Ministerio de Educación, Formación Profesional y Deportes',
        href: 'https://www.educacionyfp.gob.es',
      },
    ],
    podcastScript:
      'Hola. Soy Marcos, y hoy te cuento, con calma, cómo funcionan las becas NEAE para alumnado con autismo. La convocatoria del curso 2026-2027 la publicó el Ministerio de Educación en el BOE, con la referencia BOE-B-2026-14562, Resolución de 6 de mayo de 2026. Los umbrales están en el Real Decreto 179/2026. El plazo de esa convocatoria fue del 19 de mayo al 10 de septiembre de 2026. La solicitud se presenta en la sede electrónica del Ministerio, no en el colegio. El alumnado con TEA tiene categoría propia desde los 2 años, incluso sin grado de discapacidad, si aporta certificado médico de la sanidad pública y certificado del EOEP o del departamento de orientación. Hay una ayuda fija de 400 euros, y otras ayudas variables según renta y patrimonio. Si lees esto fuera de plazo, entra en la sede oficial y comprueba la convocatoria vigente. Guarda copias claras de los informes. Un papel bien preparado ahorra muchos nervios.',
  },
  {
    slug: 'grado-discapacidad-canarias',
    title:
      'Grado de discapacidad en Canarias paso a paso: Sede Electrónica, plazos y teléfono 012',
    category: 'ayudas',
    excerpt:
      'Cómo se pide el grado de discapacidad en Canarias: empadronamiento, Sede Electrónica, plazo de 6 meses y teléfonos de ayuda.',
    publishedLabel: 'diciembre 2026',
    verifiedLabel: 'Trámite oficial contrastado en diciembre 2026',
    readingMinutes: 8,
    summary: [
      'El procedimiento estatal vigente es el Real Decreto 888/2022, de 18 de octubre.',
      'En Canarias el trámite oficial es el procedimiento 1978, de la Dirección General de Discapacidad.',
      'Hace falta estar empadronado en un municipio de Canarias.',
      'El plazo legal de resolución es de 6 meses. El silencio administrativo es desestimatorio.',
      'Para ayuda ciudadana: 012, opción 7, de lunes a viernes de 8:00 a 20:00.',
    ],
    sections: [
      {
        id: 'para-que-sirve',
        title: 'Para qué sirve pedir el grado, sin prisas y sin mitos',
        paragraphs: [
          'El grado de discapacidad es un reconocimiento administrativo. No define a tu hijo o a tu sobrino. Sirve para acreditar una situación y, cuando corresponde, abrir la puerta a apoyos y trámites.',
          'Algunas ayudas, como la categoría TEA de la beca NEAE, pueden pedirse incluso sin este grado. Aun así, muchas familias en Canarias deciden iniciar el procedimiento porque otros pasos lo piden más adelante.',
          'Esta guía explica el camino oficial. No valora el grado que pueda corresponder ni sustituye el criterio de la Administración ni el de los profesionales sanitarios.',
        ],
      },
      {
        id: 'normativa',
        title: 'La norma estatal que ordena el procedimiento',
        paragraphs: [
          'La normativa estatal vigente es el Real Decreto 888/2022, de 18 de octubre, que regula el procedimiento para el reconocimiento, declaración y calificación del grado de discapacidad.',
          'En Canarias, la gestión del trámite corresponde a la Dirección General de Discapacidad. El procedimiento publicado en la Sede Electrónica es el 1978.',
        ],
      },
      {
        id: 'requisito-previo',
        title: 'Requisito previo: empadronamiento en Canarias',
        paragraphs: [
          'Antes de presentar la solicitud, hace falta estar empadronado en un municipio de Canarias. Si acabas de llegar a las islas o el padrón no está actualizado, resuelve eso primero en tu ayuntamiento.',
          'Ten a mano el certificado o el volante de empadronamiento cuando prepares el expediente. Un dato desactualizado puede retrasar un trámite que ya de por sí pide paciencia.',
        ],
      },
      {
        id: 'como-presentar',
        title: 'Cómo presentar la solicitud',
        paragraphs: [
          'Puedes hacer la presentación telemática completa en la Sede Electrónica del Gobierno de Canarias, en el trámite 1978. También puedes presentarla de forma presencial en las oficinas de registro del Gobierno de Canarias y en los demás registros previstos en el artículo 16.4 de la Ley 39/2015.',
          'Si te resulta más fácil el papel y la ventanilla, esa vía existe. Si te manejas mejor en casa, con calma y un rato tranquilo, la sede electrónica permite completar el trámite sin desplazarte.',
        ],
        steps: [
          {
            title: 'Comprueba el empadronamiento',
            detail:
              'Debe ser un municipio de Canarias. Actualiza el padrón si ha cambiado el domicilio.',
          },
          {
            title: 'Reúne los informes de salud que ya tengas',
            detail:
              'Los informes de servicios públicos ayudan a documentar la solicitud. Pide copias legibles.',
          },
          {
            title: 'Entra en el trámite 1978 de la Sede Electrónica',
            detail:
              'Lee las instrucciones de la propia sede. Ahí figura la forma oficial de presentar la solicitud.',
          },
          {
            title: 'Guarda el justificante',
            detail:
              'Tanto si presentas en línea como en registro, conserva el resguardo con la fecha.',
          },
          {
            title: 'Anota el plazo',
            detail:
              'La Administración tiene 6 meses para resolver. El silencio administrativo es desestimatorio.',
          },
        ],
      },
      {
        id: 'plazos',
        title: 'Plazo de resolución y silencio administrativo',
        paragraphs: [
          'El plazo legal de resolución es de 6 meses. Si pasa ese tiempo sin respuesta, el efecto del silencio administrativo es desestimatorio. Eso significa que la falta de respuesta no equivale a una concesión.',
          'Si se acerca el plazo y no tienes noticias, pide información por los canales oficiales y conserva cualquier escrito. El teléfono 012 puede orientarte sobre el estado del trámite.',
        ],
      },
      {
        id: 'telefono-012',
        title: 'Teléfono 012: ayuda ciudadana en Canarias',
        paragraphs: [
          'El soporte a la ciudadanía en Canarias es el teléfono 012. También puedes llamar al 922 470 012 o al 928 301 012. Elige la opción 7. El horario es de lunes a viernes, de 8:00 a 20:00.',
          'Ten a mano el justificante y los datos de la persona solicitante. Una llamada preparada suele ser más corta y más clara.',
        ],
      },
      {
        id: 'despues-de-la-resolucion',
        title: 'Si la resolución es favorable: certificado y tarjeta',
        paragraphs: [
          'Tras una resolución favorable, puedes tramitar la emisión del certificado en la Sede Electrónica, trámite 5450.',
          'La tarjeta acreditativa se pide en el trámite 10284. La tramitan los Centros Base de Santa Cruz de Tenerife y Las Palmas.',
          'Guarda copias del certificado y de la tarjeta. Te las pueden pedir en el colegio, en una ayuda o en otro trámite posterior.',
        ],
      },
    ],
    sources: [
      {
        label:
          'Sede Electrónica del Gobierno de Canarias: procedimiento 1978',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/1978',
      },
      {
        label: 'Emisión del certificado del grado de discapacidad',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/5450',
      },
      {
        label: 'Tarjeta acreditativa del grado de discapacidad',
        href: 'https://sede.gobiernodecanarias.org/sede/tramites/10284',
      },
    ],
    podcastScript:
      'Hola. Soy Marcos, desde Tenerife. Si estás pensando en pedir el grado de discapacidad en Canarias, vamos paso a paso. La norma estatal vigente es el Real Decreto 888/2022, de 18 de octubre. En las islas, el trámite oficial es el procedimiento 1978, de la Dirección General de Discapacidad, en la Sede Electrónica del Gobierno de Canarias. Antes de presentar nada, hace falta estar empadronado en un municipio de Canarias. Puedes hacerlo todo en línea, o en papel en una oficina de registro. Guarda siempre el justificante. El plazo legal para resolver es de 6 meses, y si no hay respuesta, el silencio es desestimatorio. Si necesitas ayuda, llama al 012, o al 922 470 012 o al 928 301 012, opción 7, de lunes a viernes de 8 a 8. Si la resolución es favorable, pide después el certificado y la tarjeta acreditativa. Prepara los papeles con calma. Un trámite claro se lleva mejor.',
  },
  {
    slug: 'apoyos-colegio-canarias',
    title:
      'Apoyos en el colegio en Canarias para niños con TEA: EOEP, aula ordinaria, Proyecto TEA y Aulas Enclave',
    category: 'colegio',
    excerpt:
      'Cómo empiezan los apoyos escolares en Canarias: evaluación del EOEP, aula ordinaria, Proyecto TEA y Aulas Enclave.',
    publishedLabel: 'diciembre 2026',
    verifiedLabel: 'Información educativa oficial contrastada en diciembre 2026',
    readingMinutes: 9,
    summary: [
      'En Canarias, la atención a la diversidad se regula en el Decreto 25/2018. Las concreciones de las aulas enclave están en la Orden de 10 de febrero de 2016.',
      'El camino suele empezar con la evaluación psicopedagógica del EOEP de zona, en coordinación con el EOEP específico de TEA/TGD.',
      'En el aula ordinaria se recomienda anticipar la jornada, cuidar el entorno y enseñar de forma explícita turnos y normas.',
      'El Proyecto de Inclusión para alumnado con TEA se amplió a 56 centros públicos en el curso 2026-2027.',
      'Las Aulas Enclave son unidades en centros ordinarios para alumnado con NEE que requiere adaptaciones significativas.',
    ],
    sections: [
      {
        id: 'primera-conversacion',
        title: 'La primera conversación con el colegio',
        paragraphs: [
          'Cuando el diagnóstico llega, muchas familias miran el colegio con una mezcla de esperanza y miedo. ¿Le van a entender? ¿Habrá apoyos? ¿Tengo que pelearme? Puedes empezar por una conversación clara con el tutor o la tutora y con el equipo directivo.',
          'Lleva, si ya los tienes, los informes de salud. Pregunta cómo se pide la valoración del equipo de orientación. Anota nombres, fechas y lo que te digan. Un cuaderno sencillo evita que se pierdan detalles en una semana cargada.',
        ],
      },
      {
        id: 'normativa-canarias',
        title: 'La normativa de Canarias que conviene conocer',
        paragraphs: [
          'En Canarias, la atención a la diversidad en las enseñanzas no universitarias se regula en el Decreto 25/2018, de 26 de febrero.',
          'Las concreciones curriculares en las aulas enclave se recogen en la Orden de 10 de febrero de 2016.',
          'Conocer el nombre de la norma no te convierte en especialista. Solo te ayuda a preguntar con más precisión en una reunión: qué evaluación se ha hecho, qué apoyos se proponen y cuándo se revisan.',
        ],
      },
      {
        id: 'eoep',
        title: 'Cómo empieza: el EOEP de zona y el EOEP específico',
        paragraphs: [
          'El camino suele empezar con la evaluación psicopedagógica del EOEP de zona, en coordinación con el EOEP específico de TEA/TGD. En Canarias hay equipos específicos en Santa Cruz de Tenerife y en Las Palmas.',
          'EOEP significa equipo de orientación educativa y psicopedagógica. Su valoración orienta los apoyos educativos. No sustituye el diagnóstico clínico, y el diagnóstico clínico tampoco sustituye la mirada educativa.',
          'Pide cita y pregunta qué documentos necesitan. Si el colegio te indica un plazo interno, anótalo. Mientras tanto, en casa puedes seguir cuidando rutinas y descanso.',
        ],
        steps: [
          {
            title: 'Habla con el tutor o la tutora',
            detail:
              'Cuenta lo esencial y pregunta cuál es el siguiente paso en ese centro.',
          },
          {
            title: 'Solicita la intervención del EOEP',
            detail:
              'La evaluación psicopedagógica la realiza el EOEP de zona, en coordinación con el EOEP específico de TEA/TGD.',
          },
          {
            title: 'Aporta los informes que te pidan',
            detail:
              'Los informes médicos públicos y cualquier documento escolar previo suelen facilitar la valoración.',
          },
          {
            title: 'Pide por escrito las medidas acordadas',
            detail:
              'Así la familia y el colegio miran el mismo papel en la siguiente reunión.',
          },
        ],
      },
      {
        id: 'aula-ordinaria',
        title: 'Criterios de atención en el aula ordinaria',
        paragraphs: [
          'Cuando el alumno o la alumna está en aula ordinaria, los criterios oficiales de atención incluyen medidas concretas que las familias pueden reconocer y preguntar.',
        ],
        bullets: [
          'Planificar con anticipación la jornada escolar, con agendas y apoyos visuales.',
          'Estructurar espacios y materiales, evitando cambios bruscos y el exceso de estímulos auditivos.',
          'Trabajar en grupos reducidos.',
          'Enseñar de forma explícita los turnos, las reglas y la resolución de conflictos.',
        ],
        note: 'Si en una reunión te hablan de apoyos, puedes preguntar con calma cómo se anticipa la jornada y cómo se cuida el ruido en el aula.',
      },
      {
        id: 'proyecto-tea',
        title: 'Proyecto de Inclusión para alumnado con TEA en Canarias',
        paragraphs: [
          'El Proyecto de Inclusión para alumnado con TEA en Canarias se amplió a 56 centros educativos públicos en el curso 2026-2027.',
          'Según la información oficial de esa ampliación, el proyecto incluye incremento de horas de profesorado especialista NEAE, dotación extraordinaria de Audición y Lenguaje, docencia compartida dentro del aula y formación obligatoria al claustro y a los EOEP.',
          'No todos los centros forman parte del proyecto. Pregunta en tu colegio o en la Consejería si el centro está incluido y qué apoyos concretos hay este curso.',
        ],
      },
      {
        id: 'aulas-enclave',
        title: 'Aulas Enclave: qué son y a quién se dirigen',
        paragraphs: [
          'Las Aulas Enclave, según el artículo 13.3 del Decreto 25/2018, son unidades de escolarización en centros ordinarios. Se dirigen a alumnado con necesidades educativas especiales que requiere adaptaciones significativas y recursos extraordinarios.',
          'En Infantil y Primaria, la atención abarca de 3 a 14 años. En los IES, de 14 a 21 años. La medida se revisa de forma periódica.',
          'Una propuesta de Aula Enclave merece una conversación serena, con la evaluación delante y con tiempo para preguntar. La familia puede pedir que le expliquen los objetivos, los apoyos y cómo se revisará la medida.',
        ],
      },
      {
        id: 'reunion',
        title: 'Cómo preparar una reunión en el colegio',
        paragraphs: [
          'Imprime esta guía si te ayuda. Lleva las preguntas escritas. Si puedes, ve acompañado de otra persona de la familia que tome notas.',
        ],
        bullets: [
          '¿Se ha pedido ya la evaluación del EOEP?',
          '¿Qué apoyos hay ahora mismo en el aula?',
          '¿Cómo se anticipa la jornada y cómo se cuida el ruido?',
          '¿El centro forma parte del Proyecto TEA este curso?',
          '¿Cuándo será la próxima revisión?',
        ],
      },
    ],
    sources: [
      {
        label:
          'Consejería de Educación de Canarias: alumnado con TEA/TGD',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/necesidades_apoyo_educativo/alumnado_nee/trastornos_generalizados_desarrollo/',
      },
      {
        label: 'Autismo España',
        href: 'https://autismo.org.es/',
      },
      {
        label: 'APANATE Tenerife',
        href: 'https://apanate.org/',
      },
    ],
    podcastScript:
      'Hola. Soy Marcos, tío de un niño con autismo, y te hablo desde Tenerife. Si estás mirando los apoyos del colegio en Canarias, empieza por una conversación clara. En las islas, la atención a la diversidad se regula en el Decreto 25/2018, y las aulas enclave tienen concreciones en la Orden de 10 de febrero de 2016. El camino suele empezar con la evaluación del EOEP de zona, en coordinación con el EOEP específico de TEA, en Santa Cruz de Tenerife y en Las Palmas. En el aula ordinaria se recomienda anticipar la jornada con agendas y apoyos visuales, cuidar el ruido y los cambios bruscos, trabajar en grupos reducidos y enseñar turnos y normas de forma explícita. El Proyecto TEA se amplió a 56 centros públicos en el curso 2026-2027. Las Aulas Enclave son unidades en centros ordinarios, con revisión periódica. Lleva las preguntas por escrito. Una reunión preparada se vive con más calma.',
  },
]

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug)
}

export function getArticlesByCategory(
  category: Article['category'],
): Article[] {
  return ARTICLES.filter((article) => article.category === category)
}

export function articleSearchText(article: Article): string {
  const sectionText = article.sections
    .map((section) =>
      [
        section.title,
        ...(section.paragraphs ?? []),
        ...(section.bullets ?? []),
        ...(section.steps?.flatMap((step) => [step.title, step.detail]) ?? []),
        section.note ?? '',
      ].join(' '),
    )
    .join(' ')

  return [
    article.title,
    article.excerpt,
    article.category,
    ...article.summary,
    sectionText,
  ]
    .join(' ')
    .toLocaleLowerCase('es')
}
