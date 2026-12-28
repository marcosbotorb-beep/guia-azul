import type { ResourceLink } from '../types'

export const RESOURCE_GROUPS = [
  'Educación',
  'Canarias: discapacidad y atención ciudadana',
  'Asociaciones',
] as const

export const RESOURCES: ResourceLink[] = [
  {
    group: 'Educación',
    name: 'Ministerio de Educación, Formación Profesional y Deportes',
    href: 'https://www.educacionyfp.gob.es',
    detail:
      'Información oficial de becas y ayudas al estudio, incluidas las becas NEAE.',
  },
  {
    group: 'Educación',
    name: 'Sede electrónica del Ministerio de Educación',
    href: 'https://sede.educacion.gob.es',
    detail:
      'Aquí se presenta la solicitud telemática de la beca. La presentación en papel es excepcional.',
  },
  {
    group: 'Educación',
    name: 'Convocatoria de becas NEAE 2026-2027 en el BOE',
    href: 'https://www.boe.es/buscar/doc.php?id=BOE-B-2026-14562',
    detail:
      'Resolución de 6 de mayo de 2026, publicada como BOE-B-2026-14562. Los umbrales figuran en el Real Decreto 179/2026.',
  },
  {
    group: 'Educación',
    name: 'Consejería de Educación del Gobierno de Canarias: alumnado con TEA/TGD',
    href: 'https://www.gobiernodecanarias.org/educacion/web/servicios/necesidades_apoyo_educativo/alumnado_nee/trastornos_generalizados_desarrollo/',
    detail:
      'Página oficial sobre la atención educativa al alumnado con trastornos generalizados del desarrollo en Canarias.',
  },
  {
    group: 'Canarias: discapacidad y atención ciudadana',
    name: 'Sede Electrónica del Gobierno de Canarias: reconocimiento del grado de discapacidad',
    href: 'https://sede.gobiernodecanarias.org/sede/tramites/1978',
    detail:
      'Procedimiento 1978, Dirección General de Discapacidad. Presentación telemática o en oficinas de registro.',
  },
  {
    group: 'Canarias: discapacidad y atención ciudadana',
    name: 'Emisión del certificado del grado de discapacidad',
    href: 'https://sede.gobiernodecanarias.org/sede/tramites/5450',
    detail:
      'Trámite para obtener el certificado después de una resolución favorable.',
  },
  {
    group: 'Canarias: discapacidad y atención ciudadana',
    name: 'Tarjeta acreditativa del grado de discapacidad',
    href: 'https://sede.gobiernodecanarias.org/sede/tramites/10284',
    detail:
      'La tramitan los Centros Base de Santa Cruz de Tenerife y Las Palmas.',
  },
  {
    group: 'Canarias: discapacidad y atención ciudadana',
    name: 'Teléfono 012 de atención a la ciudadanía en Canarias',
    detail:
      '012, también 922 470 012 o 928 301 012, opción 7, de lunes a viernes de 8:00 a 20:00.',
  },
  {
    group: 'Asociaciones',
    name: 'Autismo España',
    href: 'https://autismo.org.es/',
    detail:
      'Confederación estatal con información y orientación para personas autistas y sus familias.',
  },
  {
    group: 'Asociaciones',
    name: 'APANATE Tenerife',
    href: 'https://apanate.org/',
    detail:
      'Asociación en Tenerife para familias y personas con autismo. Un buen primer contacto local.',
  },
]
