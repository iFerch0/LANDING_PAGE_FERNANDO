import {
  BACKUP_PRICE,
  FEES,
  cheapestPlan,
  COMERCIO_INCLUDED_EQUIPOS,
  COMERCIO_MAX_EQUIPOS,
  COMERCIO_VOLUME_TIERS,
  corporatePlan,
  schoolDayOffer,
  maintenancePlans,
  priciestPlan,
} from './plans';

export interface FaqItem {
  /** Buyer question, phrased the way it is typed into a search box. */
  question: string;
  /** Answer that stands alone: subject, amount, unit and city in one sentence. */
  answer: string;
}

const planById = (id: string) => {
  const plan = maintenancePlans.find((candidate) => candidate.id === id);
  if (!plan) {
    throw new Error(`Unknown plan id in FAQ: ${id}`);
  }
  return plan;
};

const lowerFirst = (value: string): string => value.charAt(0).toLowerCase() + value.slice(1);

const oficina = planById('oficina-consultorio');

/**
 * Questions a buyer asks before signing, answered with the same numbers the
 * cards publish. The same array feeds the visible list and the FAQPage schema,
 * so a price change moves both at once.
 */
export const maintenanceFaq: FaqItem[] = [
  {
    question: '¿Cuánto cuesta un plan de mantenimiento de computadores en Montería?',
    answer: `Los cuatro planes mensuales van desde ${cheapestPlan.price} COP al mes (${cheapestPlan.name}) hasta ${priciestPlan.price} COP al mes (${priciestPlan.name}), y el Plan Comercio crece con descuento por volumen hasta ${COMERCIO_MAX_EQUIPOS} equipos. Para empresas o colegios con ${corporatePlan.minEquipos} o más equipos, el Plan Corporativo se arma desde ${corporatePlan.floorPerEquipo} COP por equipo al mes.`,
  },
  {
    question: '¿Qué incluye el Plan Oficina & Consultorio?',
    answer: `Cubre ${lowerFirst(oficina.coverage)} por ${oficina.price} COP al mes: mantenimiento remoto mensual, visita física trimestral en sitio, soporte remoto ilimitado en incidencias y 20% de descuento en repuestos y reparaciones mayores.`,
  },
  {
    question: '¿La visita al local o a domicilio tiene algún costo?',
    answer: `No dentro del perímetro urbano de Montería. Fuera del perímetro (Garzones, El Sabanal, Mateo Gómez, Cereté y municipios aledaños) se cobran ${FEES.travel} por visita. En el Plan Gamer & Home Office, la recogida y entrega del equipo a domicilio cuesta ${FEES.travel} ida y vuelta dentro de la ciudad.`,
  },
  {
    question: '¿Puedo recibir la limpieza física el primer mes si pago mensual?',
    answer: `La puesta a punto del primer mes se incluye únicamente con pago trimestral anticipado, o con un alistamiento único de ${FEES.businessSetup} por equipo en Micro-Negocio y Oficina, y de ${FEES.gamerSetup} en Gamer & Home Office. Con pago mensual, el primer mantenimiento físico llega al mes 3 en Micro-Negocio y Oficina, y al mes 4 en Gamer & Home Office.`,
  },
  {
    question: '¿Qué pasa si cancelo antes de cumplir el trimestre?',
    answer: `La estadía mínima es de 3 meses en los planes empresariales. Si cancela antes de completar el trimestre después de recibir una intervención física, deberá reliquidar la diferencia hasta la tarifa plena de ${FEES.reliquidation} por equipo intervenido.`,
  },
  {
    question: '¿Atiende empresas y colegios con más de cinco equipos?',
    answer: `Sí. El Plan Comercio cubre ${COMERCIO_INCLUDED_EQUIPOS} equipos y suma ${COMERCIO_VOLUME_TIERS.map((tier) => `${tier.pricePerEquipo} por equipo del ${tier.from} al ${tier.to}`).join(' y ')}, con visita mensual y atención prioritaria. Para ${corporatePlan.minEquipos} o más equipos armo un Plan Corporativo a medida desde ${corporatePlan.floorPerEquipo} COP por equipo al mes.`,
  },
  {
    question: '¿Hace mantenimiento de salas de sistemas para colegios?',
    answer: schoolDayOffer.text,
  },
  {
    question: '¿El soporte remoto tiene algún límite?',
    answer: `Cada sesión remota atiende incidencias puntuales de hasta 30 minutos. Es ilimitada en Micro-Negocio, Oficina, Comercio y Corporativo; en Gamer & Home Office incluye hasta 2 asistencias por mes. No cubre formateos completos, migraciones ni compra de licencias de software.`,
  },
  {
    question: '¿Cómo protejo la información de mi negocio?',
    answer: `Puede añadir el monitoreo de respaldo automático en la nube por ${BACKUP_PRICE} COP por equipo al mes: configuración y verificación semanal de la copia cifrada de sus carpetas críticas hacia Google Drive, OneDrive o disco externo. Ningún plan cubre la pérdida de información sin respaldo previo del cliente.`,
  },
];
