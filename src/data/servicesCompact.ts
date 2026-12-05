import type { FC } from 'react';
import {
  ConsultingIcon,
  CpuIcon,
  DatabaseIcon,
  DeviceIcon,
  GlobeIcon,
  ShieldCheckIcon,
  WrenchIcon,
  ZapIcon,
} from '@/components/Icons';
import { whatsappUrl } from './contact';
import { formatCop, parseCop } from './cop';

/**
 * Pricing pattern (same as /consolas): every service and combo price ends in .900;
 * add-ons stay in round thousands. "Desde", combo savings and WhatsApp messages are
 * derived from these rows, so a price changes in one place only.
 */

export interface ServicePrice {
  id: string;
  label: string;
  price: string;
}

export interface CompactService {
  icon: FC<{ className?: string }>;
  title: string;
  description: string;
  duration: string;
  features: [string, string];
  accent: string;
  iconBox: string;
  /** Shown behind a closed "Ver precios" disclosure; the lowest one is the "Desde". */
  prices?: ServicePrice[];
  /** Fine print under the price list. */
  priceNote?: string;
}

export const compactServices: CompactService[] = [
  {
    icon: WrenchIcon,
    title: 'Mantenimiento Preventivo',
    description:
      'Limpieza completa de hardware, actualización de sistema y optimización de rendimiento.',
    duration: '2-3 horas',
    features: ['Limpieza interna completa', 'Cambio de pasta térmica'],
    accent: 'accentBlue',
    iconBox: 'iconBoxBlue',
    prices: [
      { id: 'mantenimiento-escritorio', label: 'PC de escritorio', price: '$69.900' },
      { id: 'mantenimiento-portatil', label: 'Portátil', price: '$79.900' },
      {
        id: 'mantenimiento-gamer',
        label: 'PC Gamer (pasta premium + prueba térmica)',
        price: '$99.900',
      },
    ],
  },
  {
    icon: DeviceIcon,
    title: 'Formateo e Instalación',
    description: 'Instalación limpia de Windows 11, configuración completa y programas esenciales.',
    duration: '3-4 horas',
    features: ['Con su licencia o una OEM económica', 'Drivers actualizados'],
    accent: 'accentGreen',
    iconBox: 'iconBoxGreen',
    prices: [
      { id: 'formateo-sin-respaldo', label: 'Formateo sin respaldo', price: '$69.900' },
      {
        id: 'formateo-con-respaldo',
        label: 'Formateo con respaldo (hasta 100 GB)',
        price: '$99.900',
      },
      { id: 'respaldo', label: 'Solo respaldo (hasta 100 GB)', price: '$39.900' },
      { id: 'programas', label: 'Programas u Office (licencia del cliente)', price: '$29.900' },
    ],
    priceNote: 'Respaldo adicional: +$20.000 por cada 100 GB.',
  },
  {
    icon: ShieldCheckIcon,
    title: 'Eliminación de Virus',
    description: 'Limpieza profunda de malware, virus, adware y optimización de seguridad.',
    duration: '2 horas',
    features: ['Escaneo completo', 'Antivirus estándar incluido'],
    accent: 'accentRed',
    iconBox: 'iconBoxRed',
    prices: [
      { id: 'virus-basica', label: 'Limpieza básica', price: '$59.900' },
      { id: 'virus-profunda', label: 'Limpieza profunda', price: '$99.900' },
    ],
    priceNote: 'Antivirus premium opcional, con costo adicional.',
  },
  {
    icon: ZapIcon,
    title: 'Cambio a SSD y más RAM',
    description:
      '¿Su computador está lento? Un disco sólido lo hace arrancar y abrir programas varias veces más rápido.',
    duration: '2-3 horas',
    features: ['Arranque en segundos', 'Sus archivos intactos al clonar'],
    accent: 'accentAmber',
    iconBox: 'iconBoxAmber',
    prices: [
      { id: 'ram', label: 'Instalación de memoria RAM', price: '$29.900' },
      { id: 'ssd-windows-nuevo', label: 'Cambio a SSD con Windows nuevo', price: '$69.900' },
      {
        id: 'ssd-clonado',
        label: 'Cambio a SSD clonando su sistema (no pierde nada)',
        price: '$89.900',
      },
    ],
    priceNote:
      'Precio de mano de obra. El disco y la memoria se cotizan aparte, o puede traer los suyos.',
  },
  {
    icon: DatabaseIcon,
    title: 'Recuperación de Datos',
    description:
      'Recuperación de archivos borrados por error o de discos formateados accidentalmente.',
    duration: '1-3 días',
    features: ['Evaluación sin costo', 'Entrega en USB/Nube'],
    accent: 'accentTeal',
    iconBox: 'iconBoxTeal',
    prices: [
      {
        id: 'recuperacion-logica',
        label: 'Daño lógico (borrado o formateo accidental)',
        price: '$149.900',
      },
    ],
    priceNote: 'Solo paga si recupero su información. No atiendo daño físico del disco.',
  },
  {
    icon: GlobeIcon,
    title: 'Soporte Remoto',
    description: 'Asistencia técnica a distancia para problemas de software y configuración.',
    duration: 'Hasta 45 min',
    features: ['Conexión remota segura', 'Solución inmediata'],
    accent: 'accentAmber',
    iconBox: 'iconBoxAmber',
    prices: [{ id: 'remoto-sesion', label: 'Sesión de hasta 45 minutos', price: '$39.900' }],
  },
  {
    icon: CpuIcon,
    title: 'Ensamble & Armado de PC',
    description:
      'Ensamblaje profesional de PC Gamer y Workstations a medida. Selección de componentes, gestión de cables y pruebas de estabilidad.',
    duration: '1-2 días',
    features: ['Gestión de cables', 'Pruebas térmicas y de estabilidad'],
    accent: 'accentTeal',
    iconBox: 'iconBoxTeal',
    prices: [
      { id: 'ensamble', label: 'Ensamble con sus piezas', price: '$149.900' },
      { id: 'ensamble-windows', label: 'Ensamble + Windows 11 y drivers', price: '$199.900' },
    ],
    priceNote:
      'Refrigeración líquida: +$30.000. Licencia de Windows aparte: la suya o una OEM económica.',
  },
  {
    icon: ConsultingIcon,
    title: 'Asesoría de Compra',
    description:
      'Le guío en la elección del computador ideal según su presupuesto, necesidades y uso.',
    duration: '30-60 min',
    features: ['Evaluación personalizada', 'Mejor relación precio-calidad'],
    accent: 'accentBlue',
    iconBox: 'iconBoxBlue',
    prices: [{ id: 'asesoria', label: 'Asesoría de 30 a 60 minutos', price: '$39.900' }],
    priceNote: 'Gratis si armo su PC: se descuenta del ensamble.',
  },
];

/** Lowest published price of a service, or undefined when it is quoted case by case. */
export const getServiceStartingPrice = (service: CompactService): string | undefined =>
  service.prices?.length
    ? formatCop(Math.min(...service.prices.map((row) => parseCop(row.price))))
    : undefined;

export const getServiceWhatsAppUrl = (service: CompactService): string => {
  const from = getServiceStartingPrice(service);
  return whatsappUrl(
    from
      ? `Hola Fernando, vi la página y me interesa: ${service.title} (desde ${from} COP) en Montería.`
      : `Hola Fernando, vi la página y quiero cotizar: ${service.title} en Montería.`
  );
};

const priceById = (id: string): number => {
  const row = compactServices.flatMap((service) => service.prices ?? []).find((p) => p.id === id);
  if (!row) {
    throw new Error(`Unknown service price: ${id}`);
  }
  return parseCop(row.price);
};

interface PcComboDefinition {
  id: string;
  name: string;
  includes: string[];
  /** Price ids bought separately; their sum is the regular price. */
  partIds: string[];
  price: number;
  featured?: boolean;
}

export interface PcCombo extends PcComboDefinition {
  regularPrice: number;
  savings: number;
}

const pcComboDefinitions: PcComboDefinition[] = [
  {
    id: 'pc-como-nuevo',
    name: 'PC como nuevo',
    includes: ['Mantenimiento de portátil', 'Formateo con respaldo'],
    partIds: ['mantenimiento-portatil', 'formateo-con-respaldo'],
    price: 149_900,
    featured: true,
  },
  {
    id: 'pc-rapido',
    name: 'PC rápido',
    includes: ['Cambio a SSD clonando su sistema (disco aparte)', 'Mantenimiento de escritorio'],
    partIds: ['ssd-clonado', 'mantenimiento-escritorio'],
    price: 139_900,
  },
  {
    id: 'gamer-a-punto',
    name: 'Gamer a punto',
    includes: ['Mantenimiento PC Gamer', 'Formateo sin respaldo'],
    partIds: ['mantenimiento-gamer', 'formateo-sin-respaldo'],
    price: 149_900,
  },
];

export const pcCombos: PcCombo[] = pcComboDefinitions.map((combo) => {
  const regularPrice = combo.partIds.reduce((sum, id) => sum + priceById(id), 0);
  return { ...combo, regularPrice, savings: regularPrice - combo.price };
});

export const featuredPcCombo = pcCombos.find((combo) => combo.featured) ?? pcCombos[0];

export const getPcComboWhatsAppUrl = (combo: PcCombo): string =>
  whatsappUrl(
    `Hola Fernando, vi la página y quiero el combo "${combo.name}" (${formatCop(combo.price)} COP: ${combo.includes.join(' + ')}) en Montería.`
  );
