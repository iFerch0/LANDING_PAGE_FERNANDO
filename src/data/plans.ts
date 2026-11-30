import { whatsappUrl } from './contact';

export interface PlanFeature {
  /** Row label from the comparison table, e.g. "Mantenimiento remoto". */
  label: string;
  /** What the plan delivers for that row. */
  value: string;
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
  ctaLabel: string;
  whatsappMessage: string;
}

export const PLANS_SECTION = {
  titleLead: 'Planes de Mantenimiento',
  titleAccent: 'Preventivo en Montería',
  subtitle:
    'Evite que un computador lento o dañado detenga su trabajo o su negocio. Como Ingeniero de Sistemas, me encargo del cuidado continuo de sus equipos con mantenimiento preventivo programado, soporte técnico prioritario y reportes claros, por una tarifa mensual fija y sin sorpresas.',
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
        value: 'Cada 4 meses: limpieza interna + pasta térmica incluida',
      },
      {
        label: 'Soporte técnico',
        value: 'Remoto prioritario por WhatsApp / AnyDesk',
      },
      {
        label: 'Extras de valor',
        value: '15% de descuento en repuestos y mejoras (SSD / RAM)',
      },
    ],
    ctaLabel: 'Quiero el Plan Gamer & Home Office',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Gamer & Home Office ($49.900/mes) en Montería.',
  },
  {
    id: 'oficina-consultorio',
    name: 'Oficina & Consultorio',
    price: '$149.000',
    period: 'mes',
    coverage: 'Hasta 3 equipos',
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
        value: 'Trimestral (cada 3 meses) en sitio para los 3 equipos',
      },
      {
        label: 'Soporte técnico',
        value: 'Remoto ilimitado en horario laboral, atención el mismo día',
      },
      {
        label: 'Extras de valor',
        value: 'Informe fotográfico + hoja de vida por equipo y verificación de backup',
      },
    ],
    ctaLabel: 'Cotizar Plan Oficina — Más elegido',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Oficina & Consultorio ($149.000/mes) para mi negocio en Montería.',
  },
  {
    id: 'comercio-pyme',
    name: 'Comercio & PyME',
    price: '$299.000',
    period: 'mes',
    coverage: 'Hasta 5 equipos + red e impresoras',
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
        value: 'Remoto ilimitado + atención prioritaria (menos de 4 horas en Montería)',
      },
      {
        label: 'Extras de valor',
        value: 'Soporte de impresoras POS y multifuncionales, WiFi/red + 20% de descuento en reparaciones',
      },
    ],
    ctaLabel: 'Blindar mi Comercio / PyME',
    whatsappMessage:
      'Hola Fernando, vi los planes en ferchotecnico.com y me interesa el Plan Comercio & PyME ($299.000/mes) en Montería.',
  },
];

/**
 * Quarterly prepayment offer, scoped to the Oficina plan.
 *
 * The figures are derived, not decorative: 3 × $149.000 = $447.000, the prepaid
 * quarter costs $420.000, so the saving is $27.000 and the monthly equivalent
 * drops to $140.000. MaintenancePlans.test.ts asserts that relationship, so a
 * price change that breaks the arithmetic fails the suite.
 */
export const quarterlyHook = {
  /** Plan the offer applies to. The test uses it to check the arithmetic. */
  planId: 'oficina-consultorio',
  label: 'Trimestre anticipado',
  planName: 'Plan Oficina & Consultorio',
  /** Prepaid quarter. */
  price: '$420.000',
  /** Same quarter at the monthly rate. */
  compareAt: '$447.000',
  saving: '$27.000',
  monthlyEquivalent: '$140.000',
  note: 'Pague los 3 meses por adelantado: $420.000 en vez de $447.000 (3 × $149.000). Equivale a $140.000 al mes, y la limpieza profunda de arranque se hace al firmar.',
  ctaLabel: 'Tomar el trimestre anticipado',
  whatsappMessage:
    'Hola Fernando, me interesa el Plan Oficina con el trimestre anticipado: $420.000 por los 3 meses en Montería.',
};

export const getQuarterlyHookWhatsAppUrl = (): string =>
  whatsappUrl(quarterlyHook.whatsappMessage);

/** Pitch for businesses that exceed the standard coverage. */
export const corporatePlan = {
  text: '¿Su empresa o colegio tiene más de 5 equipos? Escríbanos y armamos un Plan Corporativo a medida desde $45.000 COP/equipo.',
  ctaLabel: 'Armar mi plan corporativo',
  whatsappMessage:
    'Hola Fernando, mi empresa o colegio tiene más de 5 equipos y me interesa un Plan Corporativo a medida (desde $45.000 COP/equipo).',
};

/** Transparent terms shown as fine print under the plans. */
export const planConditions: string[] = [
  'Cobertura sin recargo de domicilio dentro del perímetro urbano de Montería.',
  'Estadía mínima de 3 meses: el mantenimiento programado necesita un ciclo completo para mostrar resultados medibles.',
  'Los planes cubren mano de obra, diagnóstico, optimización y mantenimiento preventivo/correctivo de software. Si un equipo requiere cambio de piezas físicas (discos, fuentes, pantallas, tintas), se cotizan aparte con su descuento preferencial.',
];

export const getPlanWhatsAppUrl = (plan: MaintenancePlan): string =>
  whatsappUrl(plan.whatsappMessage);

export const getCorporatePlanWhatsAppUrl = (): string => whatsappUrl(corporatePlan.whatsappMessage);
