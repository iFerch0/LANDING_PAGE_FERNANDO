import { SITE_URL, whatsappUrl } from './contact';

/** The plans, the corporate offer and the school day live on their own page. */
export const EMPRESAS_PAGE_PATH = '/empresas';
export const EMPRESAS_PAGE_URL = `${SITE_URL}${EMPRESAS_PAGE_PATH}`;
/** Schools buy differently from businesses (budget, rector, SECOP), so they get their own page. */
export const SCHOOLS_PAGE_PATH = `${EMPRESAS_PAGE_PATH}/colegios`;
export const SCHOOLS_PAGE_URL = `${SITE_URL}${SCHOOLS_PAGE_PATH}`;

export interface PlanFeature {
  /** Row label from the comparison table, e.g. "Mantenimiento remoto". */
  label: string;
  /** What the plan delivers for that row. */
  value: string;
}

/** Quarterly prepayment option advertised inside each plan card. */
export interface PlanQuarterly {
  /** Prepaid quarter price. Must equal three monthly payments minus the saving. */
  price: string;
  saving: string;
  /** What the client receives immediately instead of waiting for the first cycle. */
  bonus: string;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  /** Monthly price, already formatted with Colombian thousand separators. */
  price: string;
  period: string;
  coverage: string;
  idealFor: string;
  /** Drives the Hogar / Negocios switch above the cards. */
  audience: 'hogar' | 'negocio';
  featured?: boolean;
  badge?: string;
  features: PlanFeature[];
  quarterly: PlanQuarterly;
  ctaLabel: string;
  whatsappMessage: string;
}

/**
 * Numeric form of a formatted Colombian price, e.g. "$49.900" -> "49900".
 * Structured data and metadata need the number, never the display string.
 */
export const copAmount = (formattedPrice: string): string => formattedPrice.replace(/[^\d]/g, '');

/** One-off amounts quoted outside the plan cards, kept here so prose cannot drift. */
export const FEES = {
  /** Out-of-perimeter visit, and the Gamer pickup and delivery inside the city. */
  travel: '$20.000',
  /** Full physical-maintenance rate owed when a client churns before the quarter ends. */
  reliquidation: '$120.000',
  /** Immediate first-month setup for Micro-Negocio and Oficina. */
  businessSetup: '$45.000',
  /** Immediate first-month setup for Gamer & Home Office. */
  gamerSetup: '$50.000',
} as const;

/**
 * Headcount ladder for business plans. Oficina stops at 5 equipment; Comercio
 * grows with a volume discount, so the average price per equipment falls as the
 * client adds machines; above 20 the price is quoted after an audit.
 */
export const OFICINA_INCLUDED_EQUIPOS = 3;
export const OFICINA_MAX_EQUIPOS = 5;
export const OFICINA_EXTRA_PRICE = '$45.000';
export const COMERCIO_INCLUDED_EQUIPOS = 5;
export const COMERCIO_VOLUME_TIERS = [
  { from: 6, to: 10, pricePerEquipo: '$49.000' },
  { from: 11, to: 20, pricePerEquipo: '$45.000' },
] as const;
export const COMERCIO_MAX_EQUIPOS = COMERCIO_VOLUME_TIERS[COMERCIO_VOLUME_TIERS.length - 1].to;

/** Cloud backup monitoring add-on, per equipment and month. */
export const BACKUP_PRICE = '$25.000';

/** Paid on-site diagnosis, credited back when the client activates a plan. */
export const AUDIT_PRICE = '$39.900';

export const PLANS_SECTION = {
  titleLead: 'Planes de Mantenimiento',
  titleAccent: 'Preventivo en Montería',
  subtitle:
    'Evite que un computador lento o dañado detenga su trabajo o su negocio. Como Ingeniero de Sistemas, me encargo del cuidado continuo de sus equipos con mantenimiento preventivo programado, soporte técnico con tiempos de respuesta garantizados y reportes claros, por una tarifa mensual fija y sin sorpresas.',
  /** Summary of the collapsed fine print: the two charges a client notices too late. */
  conditionsTitle: 'Condiciones del servicio',
  conditionsFacts: `Visita fuera del perímetro ${FEES.travel} · Reliquidación de ${FEES.reliquidation} por equipo si cancela antes del trimestre`,
};

export const maintenancePlans: MaintenancePlan[] = [
  {
    id: 'gamer-home-office',
    audience: 'hogar',
    name: 'Gamer & Home Office',
    price: '$49.900',
    period: 'mes',
    coverage: '1 equipo (PC Gamer, escritorio o portátil)',
    idealFor: 'Gamers, streamers, freelancers y teletrabajadores',
    features: [
      {
        label: 'Mantenimiento remoto',
        value: '1 vez al mes: optimización, limpieza y control de temperaturas',
      },
      {
        label: 'Mantenimiento físico',
        value:
          'En taller: limpieza interna + pasta térmica. Con pago mensual, cada 4 meses; con trimestre anticipado, cuando usted lo pida',
      },
      {
        label: 'Soporte técnico',
        value:
          'Remoto por WhatsApp / AnyDesk: hasta 2 asistencias por incidencias al mes (máx. 30 min), respuesta en menos de 24 horas hábiles',
      },
      {
        label: 'Extras de valor',
        value: '15% de descuento en repuestos y mejoras (SSD / RAM) desde el mes 2',
      },
    ],
    quarterly: {
      price: '$139.900',
      saving: '$9.800',
      bonus: 'Limpieza física cuando usted quiera, sin esperar al mes 4',
    },
    ctaLabel: 'Quiero el Plan Gamer & Home Office',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Gamer & Home Office ($49.900/mes) en Montería.',
  },
  {
    id: 'micro-negocio-pos',
    audience: 'negocio',
    name: 'Micro-Negocio & POS',
    price: '$89.900',
    period: 'mes',
    coverage: '1 equipo o caja POS + 1 impresora',
    idealFor: 'Tiendas de ropa, barberías, cafés, consultorios de un solo puesto',
    features: [
      {
        label: 'Mantenimiento remoto',
        value: '1 vez al mes: optimización, limpieza y monitoreo',
      },
      {
        label: 'Mantenimiento físico',
        value: 'Trimestral en sitio (cada 3 meses) en su local',
      },
      {
        label: 'Soporte técnico',
        value:
          'Remoto ilimitado en incidencias, el mismo día hábil (reportes antes de las 3:00 p. m.)',
      },
      {
        label: 'Extras de valor',
        value: 'Soporte de drivers y red de impresora + 15% de descuento en repuestos',
      },
    ],
    quarterly: {
      price: '$249.000',
      saving: '$20.700',
      bonus: 'Limpieza física inmediata, sin esperar al mes 3',
    },
    ctaLabel: 'Quiero el Plan Micro-Negocio & POS',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Micro-Negocio & POS ($89.900/mes) para mi local en Montería.',
  },
  {
    id: 'oficina-consultorio',
    audience: 'negocio',
    name: 'Oficina & Consultorio',
    price: '$149.000',
    period: 'mes',
    coverage: `Hasta ${OFICINA_INCLUDED_EQUIPOS} equipos (+${OFICINA_EXTRA_PRICE} por equipo extra, máximo ${OFICINA_MAX_EQUIPOS})`,
    idealFor: 'Consultorios médicos y odontológicos, abogados, contadores, inmobiliarias',
    featured: true,
    badge: 'Recomendado',
    features: [
      {
        label: 'Mantenimiento remoto',
        value: '1 vez al mes en los 3 equipos + monitoreo preventivo',
      },
      {
        label: 'Mantenimiento físico',
        value: 'Trimestral en sitio (cada 3 meses) para los 3 equipos',
      },
      {
        label: 'Soporte técnico',
        value:
          'Remoto ilimitado en incidencias, el mismo día hábil (reportes antes de las 3:00 p. m.)',
      },
      {
        label: 'Extras de valor',
        value:
          'Informe fotográfico, hoja de vida por equipo, verificación de backup y 20% de descuento en repuestos y reparaciones mayores',
      },
    ],
    quarterly: {
      price: '$420.000',
      saving: '$27.000',
      bonus: 'Puesta a punto inmediata, sin esperar al mes 3',
    },
    ctaLabel: 'Quiero el Plan Oficina & Consultorio',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Oficina & Consultorio ($149.000/mes) para mi negocio en Montería.',
  },
  {
    id: 'comercio-pyme',
    audience: 'negocio',
    name: 'Comercio & PyME',
    price: '$299.000',
    period: 'mes',
    coverage: `Hasta ${COMERCIO_INCLUDED_EQUIPOS} equipos + red e impresoras (${COMERCIO_VOLUME_TIERS.map(
      (tier) => `+${tier.pricePerEquipo} por equipo del ${tier.from} al ${tier.to}`
    ).join('; ')})`,
    idealFor: 'Ferreterías, droguerías, restaurantes con POS, colegios pequeños, IPS',
    features: [
      {
        label: 'Mantenimiento remoto',
        value: '1 vez al mes en los 5 equipos + gestión de antivirus',
      },
      {
        label: 'Mantenimiento físico',
        value: '1 visita presencial mensual: preventiva + revisión de red/POS',
      },
      {
        label: 'Soporte técnico',
        value: 'Remoto ilimitado en incidencias + prioridad de menos de 4 horas en fallas críticas',
      },
      {
        label: 'Extras de valor',
        value:
          'Soporte lógico de impresoras POS, WiFi y red, hoja de vida e informe fotográfico en PDF por equipo y 20% de descuento en repuestos y reparaciones mayores',
      },
    ],
    quarterly: {
      price: '$849.000',
      saving: '$48.000',
      bonus: 'Auditoría inicial de red, sin costo adicional',
    },
    ctaLabel: 'Quiero el Plan Comercio & PyME',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Comercio & PyME ($299.000/mes) en Montería.',
  },
];

/** Tiers ordered by monthly price, so copy and schema can quote the range. */
const plansByPrice = [...maintenancePlans].sort(
  (a, b) => Number(copAmount(a.price)) - Number(copAmount(b.price))
);

/** Lowest published monthly tier. */
export const cheapestPlan = plansByPrice[0];

/** Lowest tier aimed at businesses (the cheapest one overall is for homes). */
export const cheapestBusinessPlan =
  plansByPrice.find((plan) => plan.audience === 'negocio') ?? cheapestPlan;

/** The plan for homes and gamers, mentioned on the home page. */
export const homePlan = plansByPrice.find((plan) => plan.audience === 'hogar') ?? cheapestPlan;

/** Highest published monthly tier. */
export const priciestPlan = plansByPrice[plansByPrice.length - 1];

/**
 * Paid on-site diagnosis, credited back when the client activates a plan.
 * The credit is the reason this banner sits above the grid: it converts the
 * visitor who has not decided which tier fits.
 */
export const auditOffer = {
  label: 'Auditoría Técnica Inicial',
  price: AUDIT_PRICE,
  title: '¿Aún no está seguro de qué plan necesita su negocio?',
  text: `Solicite una Auditoría Técnica Inicial en sitio por ${AUDIT_PRICE} COP: reviso el estado real de sus equipos, discos y red en Montería y le entrego un diagnóstico profesional. Si decide activar cualquiera de mis planes empresariales, le abono esos ${AUDIT_PRICE} al 100% a su primera mensualidad. El diagnóstico en mi taller sigue siendo gratis.`,
  ctaLabel: `Agendar Auditoría Abonable de ${AUDIT_PRICE}`,
  whatsappMessage: `Hola Fernando, me gustaría agendar la Auditoría Técnica Inicial (${AUDIT_PRICE} abonables a un plan) para mi negocio en Montería.`,
};

/** Optional recurring add-on, offered on every plan. */
export const backupAddOn = {
  label: 'Add-on en todos los planes',
  price: BACKUP_PRICE,
  text: `Monitoreo de Respaldo Automático en la Nube por +${BACKUP_PRICE} COP/mes por equipo: configuración y verificación semanal de la copia automática y cifrada de sus carpetas críticas (contabilidad, historias clínicas, documentos) hacia Google Drive, OneDrive o disco externo.`,
};

/**
 * Monthly total of the Comercio plan for a headcount, or null above the ladder
 * (quoted after an audit). Every extra equipment adds its tier price.
 */
export const getComercioMonthlyTotal = (equipos: number): number | null => {
  if (equipos > COMERCIO_MAX_EQUIPOS) {
    return null;
  }
  const comercio = maintenancePlans.find((plan) => plan.id === 'comercio-pyme');
  let total = Number(copAmount(comercio?.price ?? '0'));
  for (let n = COMERCIO_INCLUDED_EQUIPOS + 1; n <= equipos; n += 1) {
    const tier = COMERCIO_VOLUME_TIERS.find((t) => n >= t.from && n <= t.to);
    total += Number(copAmount(tier?.pricePerEquipo ?? '0'));
  }
  return total;
};

/**
 * Above the Comercio ladder the price is quoted after an audit. The floor is the
 * lowest tier of the ladder, so a bigger client never pays more per equipment.
 */
const CORPORATE_MIN_EQUIPOS = COMERCIO_MAX_EQUIPOS + 1;
const CORPORATE_FLOOR_PER_EQUIPO =
  COMERCIO_VOLUME_TIERS[COMERCIO_VOLUME_TIERS.length - 1].pricePerEquipo;

/** Pitch for businesses that exceed the standard coverage. */
export const corporatePlan = {
  minEquipos: CORPORATE_MIN_EQUIPOS,
  floorPerEquipo: CORPORATE_FLOOR_PER_EQUIPO,
  text: `¿Su empresa o colegio tiene más de ${COMERCIO_MAX_EQUIPOS} equipos o varias sedes? Le hago una auditoría y le armo un Plan Corporativo a medida desde ${CORPORATE_FLOOR_PER_EQUIPO} COP por equipo al mes.`,
  ctaLabel: 'Armar mi plan corporativo',
  whatsappMessage: `Hola Fernando, mi empresa o colegio tiene más de ${COMERCIO_MAX_EQUIPOS} equipos y me interesa un Plan Corporativo a medida (desde ${CORPORATE_FLOOR_PER_EQUIPO} COP por equipo al mes).`,
};

/** One-off maintenance day for school computer labs, usually in the June or December break. */
const SCHOOL_DAY_PRICE = '$49.900';
const SCHOOL_DAY_MIN_EQUIPOS = 10;

export const schoolDayOffer = {
  label: 'Colegios',
  title: 'Jornada de mantenimiento para salas de sistemas',
  pricePerEquipo: SCHOOL_DAY_PRICE,
  minEquipos: SCHOOL_DAY_MIN_EQUIPOS,
  text: `En las vacaciones de junio o diciembre dejo lista su sala de sistemas: limpieza interna, pasta térmica, revisión de software y antivirus estándar en cada equipo, con informe por equipo para la rectoría. ${SCHOOL_DAY_PRICE} COP por equipo desde ${SCHOOL_DAY_MIN_EQUIPOS} equipos, sin costo de desplazamiento dentro del perímetro urbano de Montería.`,
  ctaLabel: 'Cotizar jornada para mi colegio',
  whatsappMessage: `Hola Fernando, me interesa la Jornada de mantenimiento para la sala de sistemas de mi colegio (${SCHOOL_DAY_PRICE} por equipo desde ${SCHOOL_DAY_MIN_EQUIPOS} equipos).`,
};

/** Transparent terms shown as fine print under the plans. */
export const planConditions: string[] = [
  'Horario de soporte: lunes a viernes de 8:00 a. m. a 6:00 p. m. y sábados de 8:00 a. m. a 12:00 m. Las solicitudes recibidas fuera de horario, domingos o festivos se atienden a partir del siguiente día hábil.',
  `Modalidad y adelantos: en Gamer, con pago mensual, el mantenimiento físico se hace al mes 4; con trimestral anticipado o alistamiento de ${FEES.gamerSetup}, se hace cuando usted lo pida. En Micro-Negocio y Oficina la puesta a punto del mes 1 se incluye únicamente con pago trimestral anticipado o alistamiento de ${FEES.businessSetup} por equipo. En Comercio, la auditoría inicial de red se incluye únicamente con pago trimestral anticipado.`,
  `Desplazamiento: las visitas incluidas no tienen recargo dentro del perímetro urbano de Montería. Fuera del perímetro (Garzones, El Sabanal, Mateo Gómez, Cereté y municipios aledaños) se cobran ${FEES.travel} por visita. En el Plan Gamer & Home Office la recogida y entrega del equipo a domicilio tiene un recargo de ${FEES.travel} ida y vuelta dentro de la ciudad.`,
  'Alcance remoto: el soporte remoto cubre incidencias puntuales de hasta 30 minutos por sesión sobre los equipos registrados; es ilimitado en Micro-Negocio, Oficina, Comercio y Corporativo, y en el Plan Gamer & Home Office incluye hasta 2 asistencias por incidencias al mes. No incluye formateos completos, migraciones, desinfección severa de ransomware ni compra de licencias de software.',
  `Repuestos y respaldos: las piezas físicas (SSD, RAM, fuentes, pantallas, tintas) se cotizan aparte con su descuento preferencial. Usted es responsable de conservar un respaldo de su información crítica; puede añadir el monitoreo de respaldo en la nube por +${BACKUP_PRICE} COP/equipo/mes.`,
  `Permanencia y reajuste: estadía mínima de 3 meses en los planes empresariales. Si cancela antes de cumplir el trimestre después de recibir una intervención física, deberá reliquidar la diferencia hasta la tarifa plena de ${FEES.reliquidation} por equipo intervenido. Las tarifas se reajustan anualmente cada 1 de enero conforme al IPC o al incremento del salario mínimo en Colombia.`,
  'Responsabilidad: el servicio no cubre la pérdida de información sin respaldo previo del cliente, ni daños ocasionados por fallas de hardware preexistentes, fluctuaciones de voltaje, líquidos, humedad, golpes o manipulación de terceros.',
];

export const getPlanWhatsAppUrl = (plan: MaintenancePlan): string =>
  whatsappUrl(plan.whatsappMessage);

export const getAuditWhatsAppUrl = (): string => whatsappUrl(auditOffer.whatsappMessage);

export const getCorporatePlanWhatsAppUrl = (): string => whatsappUrl(corporatePlan.whatsappMessage);

export const getSchoolDayWhatsAppUrl = (): string => whatsappUrl(schoolDayOffer.whatsappMessage);
