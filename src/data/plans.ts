import { whatsappUrl } from './contact';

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
  featured?: boolean;
  badge?: string;
  features: PlanFeature[];
  quarterly: PlanQuarterly;
  ctaLabel: string;
  whatsappMessage: string;
}

export const PLANS_SECTION = {
  titleLead: 'Planes de Mantenimiento',
  titleAccent: 'Preventivo en Montería',
  subtitle:
    'Evite que un computador lento o dañado detenga su trabajo o su negocio. Como Ingeniero de Sistemas, me encargo del cuidado continuo de sus equipos con mantenimiento preventivo programado, soporte técnico con tiempos de respuesta garantizados y reportes claros, por una tarifa mensual fija y sin sorpresas.',
};

export const maintenancePlans: MaintenancePlan[] = [
  {
    id: 'gamer-home-office',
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
        value: 'Cada 4 meses en taller: limpieza interna + pasta térmica',
      },
      {
        label: 'Soporte técnico',
        value: 'Remoto por WhatsApp / AnyDesk, respuesta en menos de 24 horas hábiles',
      },
      {
        label: 'Extras de valor',
        value: '15% de descuento en repuestos y mejoras (SSD / RAM) desde el mes 2',
      },
    ],
    quarterly: {
      price: '$139.900',
      saving: '$9.800',
      bonus: 'Limpieza física inmediata, sin esperar al mes 3',
    },
    ctaLabel: 'Suscribirme al Plan Gamer / Home Office',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Gamer & Home Office ($49.900/mes) en Montería.',
  },
  {
    id: 'micro-negocio-pos',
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
        value: 'Remoto ilimitado en incidencias, el mismo día hábil',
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
    ctaLabel: 'Elegir Plan Micro-Negocio & POS',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Micro-Negocio & POS ($89.900/mes) para mi local en Montería.',
  },
  {
    id: 'oficina-consultorio',
    name: 'Oficina & Consultorio',
    price: '$149.000',
    period: 'mes',
    coverage: 'Hasta 3 equipos (+$45.000 por equipo extra)',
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
        value: 'Remoto ilimitado en incidencias, el mismo día hábil',
      },
      {
        label: 'Extras de valor',
        value: 'Informe fotográfico + hoja de vida por equipo y verificación de backup',
      },
    ],
    quarterly: {
      price: '$420.000',
      saving: '$27.000',
      bonus: 'Puesta a punto inmediata, sin esperar al mes 3',
    },
    ctaLabel: 'Cotizar Plan Oficina — Más elegido',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Oficina & Consultorio ($149.000/mes) para mi negocio en Montería.',
  },
  {
    id: 'comercio-pyme',
    name: 'Comercio & PyME',
    price: '$299.000',
    period: 'mes',
    coverage: 'Hasta 5 equipos + red e impresoras (+$55.000 por equipo extra)',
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
        value: 'Soporte de impresoras POS, WiFi y red + 20% de descuento en reparaciones',
      },
    ],
    quarterly: {
      price: '$849.000',
      saving: '$48.000',
      bonus: 'Auditoría inicial de red, sin costo adicional',
    },
    ctaLabel: 'Blindar mi Comercio / PyME',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Comercio & PyME ($299.000/mes) en Montería.',
  },
];

/**
 * Paid on-site diagnosis, credited back when the client activates a plan.
 * The credit is the reason this banner sits above the grid: it converts the
 * visitor who has not decided which tier fits.
 */
export const auditOffer = {
  label: 'Auditoría Técnica Inicial',
  title: '¿Aún no está seguro de qué plan necesita su negocio?',
  text: 'Solicite una Auditoría Técnica Inicial en sitio por $39.900 COP: reviso el estado real de sus equipos, discos y red en Montería y le entrego un diagnóstico profesional. Si decide activar cualquiera de nuestros planes empresariales, abonamos esos $39.900 al 100% a su primera mensualidad.',
  ctaLabel: 'Agendar Auditoría Abonable de $39.900',
  whatsappMessage:
    'Hola Fernando, me gustaría agendar la Auditoría Técnica Inicial ($39.900 abonables a un plan) para mi negocio en Montería.',
};

/** Optional recurring add-on, offered on every plan. */
export const backupAddOn = {
  label: 'Add-on en todos los planes',
  text: 'Monitoreo de Respaldo Automático en la Nube por +$25.000 COP/mes por equipo: configuración y verificación semanal de la copia automática y cifrada de sus carpetas críticas (contabilidad, historias clínicas, documentos) hacia Google Drive, OneDrive o disco externo.',
};

/** Pitch for businesses that exceed the standard coverage. */
export const corporatePlan = {
  text: '¿Su empresa o colegio tiene más de 5 equipos? Escríbanos y armamos un Plan Corporativo a medida desde $45.000 COP/equipo.',
  ctaLabel: 'Armar mi plan corporativo',
  whatsappMessage:
    'Hola Fernando, mi empresa o colegio tiene más de 5 equipos y me interesa un Plan Corporativo a medida (desde $45.000 COP/equipo).',
};

/** Transparent terms shown as fine print under the plans. */
export const planConditions: string[] = [
  'Horario de soporte: lunes a viernes de 8:00 a. m. a 6:00 p. m. y sábados de 8:00 a. m. a 12:00 m.',
  'Modalidad física: en el Plan Gamer & Home Office los mantenimientos físicos se realizan en nuestro taller cada 4 meses (con pago mensual el primer servicio físico se habilita al cumplir el mes 3; con pago trimestral anticipado o alistamiento de $50.000 se realiza de inmediato). En Micro-Negocio, Oficina y Comercio las visitas son en sitio, sin recargo dentro del perímetro urbano de Montería.',
  'Alcance remoto: el soporte remoto ilimitado cubre incidencias puntuales de hasta 30 minutos por sesión sobre los equipos registrados. No incluye formateos completos, migraciones ni compra de licencias de software.',
  'Repuestos y respaldos: las piezas físicas (SSD, RAM, fuentes, pantallas, tintas) se cotizan aparte con su descuento preferencial. Usted es responsable de conservar un respaldo de su información crítica; puede añadir el monitoreo de respaldo en la nube por +$25.000/mes.',
  'Permanencia y reajuste: estadía mínima de 3 meses en planes empresariales. Las tarifas vigentes se reajustan anualmente cada 1 de enero conforme al IPC o al incremento del salario mínimo en Colombia.',
];

export const getPlanWhatsAppUrl = (plan: MaintenancePlan): string =>
  whatsappUrl(plan.whatsappMessage);

export const getAuditWhatsAppUrl = (): string => whatsappUrl(auditOffer.whatsappMessage);

export const getCorporatePlanWhatsAppUrl = (): string => whatsappUrl(corporatePlan.whatsappMessage);
