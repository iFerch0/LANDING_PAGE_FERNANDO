import { formatCop } from './cop';
import { copAmount, corporatePlan, schoolDayOffer } from './plans';

/**
 * Content of /empresas/colegios. The price and minimum come from
 * `schoolDayOffer` in plans.ts, the same offer /empresas shows.
 */

/** Example lab size used to show a total, as in the quote model. */
export const SCHOOL_EXAMPLE_LAB = 25;
export const schoolExampleTotal = formatCop(
  SCHOOL_EXAMPLE_LAB * Number(copAmount(schoolDayOffer.pricePerEquipo))
);

export const schoolIncludes: string[] = [
  'Limpieza interna de ventiladores, disipador y fuente de poder',
  'Cambio de pasta térmica del procesador',
  'Revisión de ventiladores y fuente',
  'Actualización y optimización del sistema',
  'Antivirus estándar instalado y actualizado',
  'Informe por equipo con fotos del antes y después',
  'Garantía de 30 días sobre el trabajo realizado',
];

export const schoolExcludes: string[] = [
  'Repuestos: se cotizan aparte, con garantía de hasta 6 meses',
  'Licencias de software',
  'Reparación electrónica de placas',
];

export const schoolSteps = [
  {
    title: 'Visita y cotización',
    text: 'Voy al colegio, reviso la sala y le dejo una cotización formal impresa, lista para presentar a la rectoría o al consejo directivo.',
  },
  {
    title: 'Jornada en vacaciones',
    text: 'Hago el mantenimiento en junio o diciembre, con la sala libre, para que nadie pierda clase.',
  },
  {
    title: 'Informe por equipo',
    text: 'Entrego el estado de cada equipo, lo que se hizo, fotos y lo que conviene reparar o cambiar el próximo año.',
  },
];

export const schoolFaq = [
  {
    question: '¿Cuánto cuesta el mantenimiento de una sala de sistemas en Montería?',
    answer: `${schoolDayOffer.pricePerEquipo} COP por equipo, desde ${schoolDayOffer.minEquipos} equipos. Una sala de ${SCHOOL_EXAMPLE_LAB} equipos queda en ${schoolExampleTotal} COP, con informe por equipo incluido.`,
  },
  {
    question: '¿Cobran desplazamiento hasta el colegio?',
    answer:
      'No, dentro del perímetro urbano de Montería. Para colegios fuera del perímetro, el desplazamiento se cotiza aparte.',
  },
  {
    question: '¿Los repuestos están incluidos?',
    answer:
      'No. Si un equipo necesita un repuesto (disco, memoria, fuente), lo anoto en el informe y se lo cotizo aparte, con garantía de hasta 6 meses.',
  },
  {
    question: '¿Atiende colegios públicos y privados?',
    answer:
      'Sí. A los colegios públicos les entrego la cotización formal que necesitan para comparar ofertas según su reglamento de contratación. Lo ideal es pedirla en octubre o noviembre, antes de que se apruebe el presupuesto del año siguiente.',
  },
  {
    question: '¿Puedo contratar soporte para todo el año?',
    answer: `Sí. Con ${corporatePlan.minEquipos} o más equipos armo un Plan Corporativo a medida desde ${corporatePlan.floorPerEquipo} COP por equipo al mes, con visitas programadas y soporte por WhatsApp.`,
  },
];
