export type TipCategoryId =
  | 'rutinas'
  | 'comunicacion'
  | 'sensorial'
  | 'colegio'
  | 'salidas'
  | 'cuidar'

export type TipCategory = {
  id: TipCategoryId
  title: string
  shortLabel: string
  intro: string
  tips: { title: string; body: string }[]
  resources: { label: string; href: string }[]
}

export const TIP_CATEGORIES: TipCategory[] = [
  {
    id: 'rutinas',
    title: 'Rutinas y anticipación visual',
    shortLabel: 'Rutinas',
    intro:
      'Una agenda visual ayuda a saber qué viene después. Empieza con poco y usa las mismas imágenes en casa y en el colegio.',
    tips: [
      {
        title: 'Empieza con una agenda pequeña',
        body: 'No hace falta dibujar todo el día desde el principio. Prepara dos o tres imágenes de ARASAAC, por ejemplo «primero el baño, después el cuento», y añade más pasos cuando esa secuencia le resulte familiar.',
      },
      {
        title: 'Haz visible lo que ya terminó',
        body: 'Coloca la agenda a su altura y deja que quite o mueva cada pictograma al acabar la actividad. Así puede ver qué ha hecho y qué viene después.',
      },
      {
        title: 'Avisa antes de cambiar de actividad',
        body: 'Usa siempre la misma señal: un pictograma, un temporizador visual o una frase corta como «dos minutos y recogemos». Mantén los mismos pictogramas en casa y compártelos con el colegio para que reconozca las mismas imágenes.',
      },
      {
        title: 'Prepara un pictograma para los cambios',
        body: 'Incluye una imagen que signifique «cambio» o «plan nuevo». Si algo se cancela, muéstrasela y sustitúyela por la actividad alternativa: «Hoy llueve; no vamos al parque, jugamos en casa».',
      },
      {
        title: 'Usa lo que le gusta',
        body: 'Si le encantan los animales, los trenes o los colores, incorpora esos intereses a la agenda. Prueba una herramienta durante unos días antes de cambiarla.',
      },
    ],
    resources: [
      { label: 'ARASAAC: buscador gratuito de pictogramas', href: 'https://arasaac.org/' },
      {
        label: 'ARASAAC: cómo elaborar una agenda visual con pictogramas',
        href: 'https://aulaabierta.arasaac.org/minitutoriales-caa-elaborando-una-agenda-visual-con-pictogramas',
      },
      {
        label: 'Autismo España: principios de intervención y apoyos',
        href: 'https://autismo.org.es/el-autismo/apoyos-autismo-principios-intervencion/',
      },
    ],
  },
  {
    id: 'comunicacion',
    title: 'Comunicación y lenguaje',
    shortLabel: 'Comunicación',
    intro:
      'Hablar no es la única forma de comunicarse. Frases cortas, tiempo para responder y apoyos visuales pueden ayudar mucho.',
    tips: [
      {
        title: 'Habla con frases cortas y concretas',
        body: 'Da una instrucción cada vez: «Guarda los zapatos en el armario». Explica las bromas, las ironías y las expresiones figuradas, porque pueden entenderse de forma literal.',
      },
      {
        title: 'Dale tiempo para responder',
        body: 'Después de hablar, quédate en silencio unos segundos antes de repetir. Repetir la misma pregunta muchas veces puede hacer que tenga que empezar a procesarla de nuevo.',
      },
      {
        title: 'Reconoce todas sus formas de comunicarse',
        body: 'Un gesto, una mirada, señalar, llevarte de la mano o entregarte una imagen también son mensajes. Pon palabras a lo que expresa: «Quieres agua». No le exijas contacto visual para escucharte.',
      },
      {
        title: 'Ofrece apoyos para comunicarse',
        body: 'La comunicación aumentativa y alternativa (CAA) incluye gestos, pictogramas, tableros y aplicaciones. Estos apoyos complementan el habla y no impiden que hable. Usa tú también los pictogramas durante las comidas y el juego, y deja el sistema de comunicación siempre a su alcance.',
      },
      {
        title: 'Consulta con profesionales',
        body: 'Si necesitas elegir un sistema de comunicación, pide orientación a atención temprana, al servicio de logopedia o al equipo de orientación del colegio, y acuerda usar el mismo sistema en casa y en clase.',
      },
    ],
    resources: [
      {
        label: 'ARASAAC: comunicación aumentativa y alternativa (CAA)',
        href: 'https://aulaabierta.arasaac.org/comunicacion_aumentativa_y_alternativa_caa',
      },
      {
        label: 'ARASAAC: mitos y realidades sobre la CAA',
        href: 'https://aulaabierta.arasaac.org/mitos-y-realidades-sobre-la-comunicacion-aumentativa-y-alternativa',
      },
      {
        label: 'Fundación Orange: soluciones tecnológicas gratuitas',
        href: 'https://fundacionorange.es/junto-al-autismo/soluciones-tecnologicas/',
      },
      {
        label:
          'GuíaSalud y Ministerio de Sanidad: información sobre autismo en la infancia para familias (2026)',
        href: 'https://portal.guiasalud.es/wp-content/uploads/2026/09/gpc_652_trastorno_espectro_autista_ap_aetsa_paciente.pdf',
      },
    ],
  },
  {
    id: 'sensorial',
    title: 'Sobrecarga sensorial y crisis',
    shortLabel: 'Crisis',
    intro:
      'Si notas que está llegando a su límite, actúa pronto, reduce los estímulos y prioriza la seguridad. Si hay riesgo grave, llama al 112.',
    tips: [
      {
        title: 'Aprende a reconocer las señales previas',
        body: 'Taparse los oídos, moverse más, quedarse en silencio, intentar irse, irritarse o negarse a seguir pueden indicar que está llegando a su límite. Anota qué pasaba antes: ruido, luces, mucha gente, hambre, cansancio o un cambio inesperado.',
      },
      {
        title: 'Actúa pronto',
        body: 'Al notar esas señales, ofrece una pausa o ve a un lugar más tranquilo. En casa, prepara un rincón con poca luz y poco ruido donde pueda descansar.',
      },
      {
        title: 'Durante la crisis, reduce los estímulos',
        body: 'Mantén la calma, baja la voz y usa muy pocas palabras o un pictograma. Apaga la televisión o la música, aparta los objetos con los que pueda hacerse daño y deja espacio. En la calle, intenta apartar a la gente que se acerque a mirar y busca un sitio seguro y menos ruidoso.',
      },
      {
        title: 'Evita lo que aumenta la tensión',
        body: 'No grites, no le regañes ni le des explicaciones largas en ese momento. No le dejes sin supervisión. Evita sujetarle o inmovilizarle; prioriza retirar los peligros. Si hay riesgo grave o una lesión, llama al 112. Cuando se calme, dale tiempo para recuperarse y habla de lo ocurrido más tarde, si puede hacerlo.',
      },
      {
        title: 'Prepara un kit sensorial a su medida',
        body: 'Puede incluir auriculares o cascos para el ruido, gafas de sol, un objeto para manipular, su juguete favorito, agua y un tentempié. Respeta los movimientos que le ayudan a regularse, como balancearse o aletear, siempre que no le hagan daño.',
      },
    ],
    resources: [
      {
        label: 'Centro Español sobre TEA: guía de emergencias y autismo (2026)',
        href: 'https://centroautismo.es/wp-content/uploads/2026/04/E2.7.03_Guia-Emergencias-Autismo_accesible_DEF.pdf',
      },
      {
        label: 'AETAPI: guía sobre diversidad sensorial',
        href: 'https://aetapi.org/guia-diversidad-sensorial/',
      },
      {
        label: 'AETAPI: guía de diversidad sensorial en PDF',
        href: 'https://aetapi.org/wp-content/uploads/2026/03/GUIA-DIVERSIDAD-SENSORIAL-1.pdf',
      },
    ],
  },
  {
    id: 'colegio',
    title: 'Colegio y deberes',
    shortLabel: 'Colegio',
    intro:
      'Comparte con el centro lo que le ayuda y pregunta también por el recreo y el comedor, que suelen ser más ruidosos.',
    tips: [
      {
        title: 'Empieza el curso compartiendo una ficha breve',
        body: 'Entrega a su tutor o tutora una página con lo que le gusta, cómo se comunica, qué le molesta, cómo avisa de que está incómodo y qué le ayuda a calmarse. Acuerda un canal sencillo para intercambiar información, como una agenda o una reunión periódica.',
      },
      {
        title: 'Pide la coordinación con orientación',
        body: 'En Canarias, los Equipos de Orientación Educativa y Psicopedagógica (EOEP) orientan a los centros y a las familias. Habla primero con la tutoría y pide una reunión con el EOEP si necesitas revisar los apoyos. En otras comunidades, acude al equipo de orientación del centro.',
      },
      {
        title: 'Acuerda adaptaciones concretas',
        body: 'Por ejemplo, instrucciones por escrito o con imágenes, tareas divididas en pasos, más tiempo, un lugar tranquilo para trabajar o avisar con antelación de excursiones y cambios de profesorado.',
      },
      {
        title: 'No olvides el recreo y el comedor',
        body: 'Pregunta cómo pasa esos momentos, que suelen ser más ruidosos y menos estructurados. Propón juegos organizados, un espacio tranquilo o entrar al comedor con apoyo, y comparte con el personal del comedor sus necesidades con la comida y los cubiertos.',
      },
      {
        title: 'Haz los deberes más llevaderos',
        body: 'Usa una lista visual, divide la tarea en partes pequeñas y alterna trabajo con descansos. Si las tareas generan mucho malestar, habla con la tutoría para ajustar la cantidad o el formato. Si notas aislamiento o señales de acoso, comunícalo al centro cuanto antes.',
      },
    ],
    resources: [
      {
        label: 'Gobierno de Canarias: alumnado con TEA',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/necesidades_apoyo_educativo/alumnado_nee/trastornos_generalizados_desarrollo/',
      },
      {
        label: 'Gobierno de Canarias: qué son los EOEP',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/eoep/que_son/',
      },
      {
        label: 'Gobierno de Canarias: asesoramiento educativo para familias',
        href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/asesoramiento_educativo_familias/',
      },
      {
        label: 'Real Patronato sobre Discapacidad: alumnado con autismo',
        href: 'https://www.rpdiscapacidad.gob.es/estudios-publicaciones/AlumnadoConAutismo.htm',
      },
      {
        label: 'Autismo España: guía para el profesorado',
        href: 'https://autismo.org.es/wp-content/uploads/2018/09/tea_guia_profesor.pdf',
      },
      {
        label: 'Autismo España: guía sobre acoso escolar',
        href: 'https://autismo.org.es/wp-content/uploads/2018/09/guia_bullying_tea_a5_web.pdf',
      },
    ],
  },
  {
    id: 'salidas',
    title: 'Salidas, citas médicas y peluquería',
    shortLabel: 'Salidas',
    intro:
      'Una historia social, fotos reales y una visita corta previa pueden hacer más previsible una cita o una salida.',
    tips: [
      {
        title: 'Prepara una historia social',
        body: 'Escribe unas pocas frases sencillas, en primera persona o con su nombre, y acompáñalas de pictogramas: «Voy a la peluquería. Me siento en la silla. Me ponen una capa. Me cortan el pelo. Después volvemos a casa». Léela con calma los días anteriores.',
      },
      {
        title: 'Anticipa con fotos reales',
        body: 'Pide al centro de salud, al dentista o a la peluquería fotos del lugar y de la persona que le atenderá. Si es posible, haz con tu hijo o hija una visita corta antes, sin hacer ningún procedimiento.',
      },
      {
        title: 'Elige horas tranquilas',
        body: 'Pregunta si puede ser la primera cita del día o si hay horarios con menos gente. Para ir al supermercado o a un parque, elige momentos con menos ruido y planifica una salida corta al principio.',
      },
      {
        title: 'Avisa antes de llegar',
        body: 'Explica al personal sanitario o de la peluquería qué necesita: que le expliquen cada paso antes de tocarle, que le dejen explorar los instrumentos, hacer pausas o usar auriculares. Lleva una nota con esta información por si tienes que entregarla.',
      },
      {
        title: 'Ve poco a poco y deja margen',
        body: 'En la peluquería, una primera visita puede consistir solo en sentarse. Lleva su kit sensorial y termina la salida con algo que le guste. Si no sale como esperabas, pueden volver a intentarlo otro día.',
      },
    ],
    resources: [
      {
        label: 'ARASAAC: cómo elaborar una historia social con pictogramas',
        href: 'https://aulaabierta.arasaac.org/minitutoriales-caa-elaborando-una-historia-social-con-pictogramas-2',
      },
      {
        label: 'ARASAAC: materiales de CAA para la salud',
        href: 'https://aulaabierta.arasaac.org/materiales-caa-materiales-para-la-salud',
      },
      {
        label: 'Autismo España: salud y recursos para acudir a consulta',
        href: 'https://autismo.org.es/que-hacemos/lineas-de-accion/salud/',
      },
    ],
  },
  {
    id: 'cuidar',
    title: 'Cuidar a quien cuida',
    shortLabel: 'Cuidarte',
    intro:
      'Cuidar también cansa. Pedir ayuda concreta, descansar un rato y contar con los hermanos y hermanas forma parte del cuidado.',
    tips: [
      {
        title: 'Reparte las tareas',
        body: 'Haz una lista de citas, trámites, colegio y cuidados, y reparte lo que puedan asumir otras personas de la familia o amistades. Cuando alguien te ofrezca ayuda, propón algo concreto: recogerle del colegio o hacer la compra.',
      },
      {
        title: 'Reserva tiempo para descansar',
        body: 'Aunque sea un rato corto a la semana, busca un momento para dormir, pasear o ver a alguien. Pregunta en los servicios sociales y en las asociaciones por servicios de respiro familiar.',
      },
      {
        title: 'Suelta la culpa',
        body: 'El autismo no se debe a la forma de criar de una familia. Habrá días difíciles; eso no significa que lo estés haciendo mal.',
      },
      {
        title: 'Cuenta con sus hermanos y hermanas',
        body: 'Explícales el autismo con palabras adecuadas a su edad y deja que pregunten. Dedica tiempo a solas con cada uno y no les conviertas en responsables del cuidado.',
      },
      {
        title: 'Busca otras familias y apoyo profesional',
        body: 'Una asociación puede ayudarte a resolver dudas y a sentirte acompañado o acompañada. Si el cansancio, la tristeza o la ansiedad te superan, habla con tu médico o médica de familia.',
      },
    ],
    resources: [
      {
        label: 'Plena inclusión: apoyos para familias',
        href: 'https://www.plenainclusion.org/apoyos-para-familias/',
      },
      {
        label: 'Plena inclusión: grupos de hermanos y hermanas',
        href: 'https://www.plenainclusion.org/familias/grupos-de-hermans/',
      },
      {
        label: 'ASPERCAN: apoyo psicológico y escuelas de familias en Canarias',
        href: 'https://www.aspercan.com/programas-y-servicios/apoyo-psicologico.html',
      },
      {
        label: 'Autismo España: publicaciones y guías',
        href: 'https://autismo.org.es/actualidad/noticias/publicaciones-de-autismo-espana/',
      },
      {
        label: 'Organización Mundial de la Salud: autismo',
        href: 'https://www.who.int/es/news-room/fact-sheets/detail/autism-spectrum-disorders',
      },
    ],
  },
]
