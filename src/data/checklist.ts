import type { ChecklistItem } from '../types'

export const CHECKLIST_STORAGE_KEY = 'guia-azul-checklist-v1'

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'informes-publicos',
    title: 'Reunir los informes médicos de servicios de salud públicos',
    detail:
      'Guarda copias claras del certificado médico y de los informes que ya tengas. Sirven para el colegio, la beca y otros trámites.',
  },
  {
    id: 'cita-eoep',
    title: 'Pedir cita con el EOEP del colegio',
    detail:
      'El equipo de orientación educativa y psicopedagógica de zona valora los apoyos. En Canarias también coordina con el EOEP específico de TEA/TGD.',
  },
  {
    id: 'grado-discapacidad',
    title: 'Solicitar el grado de discapacidad',
    detail:
      'En Canarias el trámite oficial es el procedimiento 1978, en la Sede Electrónica del Gobierno de Canarias. Hace falta estar empadronado en un municipio de las islas.',
  },
  {
    id: 'beca-neae',
    title: 'Preparar los documentos para la Beca NEAE',
    detail:
      'La solicitud se presenta en la sede del Ministerio de Educación. El alumnado con TEA puede acreditar la necesidad con certificado médico público y certificado del EOEP o del departamento de orientación.',
  },
  {
    id: 'asociacion-local',
    title: 'Contactar con una asociación local',
    detail:
      'En Tenerife puedes empezar por APANATE. A nivel estatal, Autismo España reúne información y orientación para familias.',
  },
  {
    id: 'telefono-012',
    title: 'Anotar el teléfono 012 de Canarias',
    detail:
      'Llama al 012, al 922 470 012 o al 928 301 012, opción 7, de lunes a viernes de 8:00 a 20:00, si necesitas ayuda con un trámite.',
  },
  {
    id: 'certificado-tarjeta',
    title: 'Si ya hay resolución favorable, pedir certificado y tarjeta',
    detail:
      'Tras el reconocimiento del grado, se pueden tramitar el certificado y la tarjeta acreditativa en la Sede Electrónica del Gobierno de Canarias.',
  },
]
