import { whatsappUrl } from './contact';
import { FEES } from './plans';
import { formatCop, parseCop } from './cop';

/**
 * Pricing pattern for /consolas:
 * - Every service and combo price ends in .900 ($64.900, $134.900).
 * - Fees and add-ons stay in round thousands ($20.000), like FEES elsewhere on the site.
 * Combo prices, savings, the "desde" price and WhatsApp messages are derived from
 * `consoleServices`, so changing a price there updates the whole page.
 */

export type ConsoleFamily = 'ps5' | 'ps4' | 'xbox' | 'switch' | 'retro';

export type ConsolePlatformTag = ConsoleFamily | 'multi';

export interface ConsoleServiceItem {
  id: string;
  /** Consoles this service applies to; drives the "¿Qué consola tiene?" filter. */
  consoles: ConsoleFamily[];
  platform: { label: string; tone: ConsolePlatformTag };
  name: string;
  price: string;
  priceNote?: string;
  summary: string;
  note?: string;
  badge?: string;
}

interface ConsoleComboDefinition {
  id: string;
  consoles: ConsoleFamily[];
  name: string;
  includes: string[];
  /** Maintenance service id; the combo costs its price plus the add-on. */
  maintenanceId: string;
  /** Extra service id, normally sold at its own price. */
  extraId: string;
  featured?: boolean;
}

export interface ConsoleCombo extends ConsoleComboDefinition {
  /** Combo price in COP. */
  price: number;
  /** Both services bought separately, in COP. */
  regularPrice: number;
  savings: number;
}

export interface ConsoleGallerySlot {
  id: string;
  title: string;
  caption: string;
  /**
   * Optional single photo or before/after pair under `public/img/consolas/`.
   * When `beforeImage` and `afterImage` are both set, an interactive slider renders.
   */
  image?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface ConsoleFaqItem {
  question: string;
  answer: string;
}

export { formatCop, parseCop };

export const CONSOLE_PAGE_PATH = '/consolas';

/** Hook: a disk, SSD, system or joystick service added to a maintenance. */
const ADD_ON = 20_000;
export const CONSOLE_ADD_ON_PRICE = formatCop(ADD_ON);

export const CONSOLE_FILTERS: { id: ConsoleFamily | 'todas'; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'ps5', label: 'PS5' },
  { id: 'ps4', label: 'PS4' },
  { id: 'xbox', label: 'Xbox' },
  { id: 'switch', label: 'Switch' },
  { id: 'retro', label: 'PS3 · 360 · PS2' },
];

export const consoleScopeSplit = {
  includedTitle: 'Lo que sí hago',
  included: [
    'Mantenimiento preventivo interno (limpieza y pasta térmica o metal líquido en PS5)',
    'Actualización de firmware, reinstalación de sistema y respaldo de partidas',
    'Cambio de discos HDD/SSD, SSD M.2 NVMe y piezas modulares sin soldadura (ventiladores, fuentes modulares, baterías, Joy-Con / DualSense Edge)',
  ],
  excludedTitle: 'Lo que no hago',
  excluded: [
    'Micro-soldadura ni reparación electrónica de placas base',
    'Cambio de puertos HDMI o puertos USB soldados a la placa',
    'Reparación de consolas que no encienden por daño electrónico previo o joysticks soldados',
  ],
};

export const consoleServices: ConsoleServiceItem[] = [
  // ── Mantenimiento preventivo interno ──
  {
    id: 'ps5-pro-mantenimiento',
    consoles: ['ps5'],
    platform: { label: 'PS5', tone: 'ps5' },
    name: 'PlayStation 5 Pro',
    price: '$159.900',
    summary:
      'Limpieza interna completa, revisión de disipadores y redistribución/reposición de metal líquido certificado en el APU + prueba térmica.',
    badge: 'Metal líquido',
  },
  {
    id: 'ps5-slim-mantenimiento',
    consoles: ['ps5'],
    platform: { label: 'PS5', tone: 'ps5' },
    name: 'PlayStation 5 / PS5 Slim',
    price: '$134.900',
    summary:
      'Limpieza interna completa de turbina y conductos, revisión de oxidación y redistribución/reposición de metal líquido certificado + prueba de carga.',
    badge: 'Metal líquido',
  },
  {
    id: 'xbox-series-x-mantenimiento',
    consoles: ['xbox'],
    platform: { label: 'Xbox', tone: 'xbox' },
    name: 'Xbox Series X',
    price: '$94.900',
    summary:
      'Desarme de flujo vertical y cámara de vapor, limpieza profunda de polvo y cambio de pasta térmica de alta conductividad + test de temperatura.',
  },
  {
    id: 'ps4-pro-series-s-mantenimiento',
    consoles: ['ps4', 'xbox'],
    platform: { label: 'PS4 / Xbox', tone: 'multi' },
    name: 'PS4 Pro / Xbox One X / Xbox Series S',
    price: '$74.900',
    summary:
      'Limpieza profunda de ventilador, disipador y fuente de poder + cambio de pasta térmica de alto rendimiento y verificación térmica.',
  },
  {
    id: 'ps4-xbox-one-mantenimiento',
    consoles: ['ps4', 'xbox'],
    platform: { label: 'PS4 / Xbox', tone: 'ps4' },
    name: 'PS4 / PS4 Slim / Xbox One / One S',
    price: '$64.900',
    summary:
      'Desarme completo para eliminar ruido de turbina, limpieza de polvo y cambio de pasta térmica de alta conductividad.',
    badge: 'Más solicitado',
  },
  {
    id: 'nintendo-switch-mantenimiento',
    consoles: ['switch'],
    platform: { label: 'Switch', tone: 'switch' },
    name: 'Nintendo Switch / Lite / OLED',
    price: '$64.900',
    summary:
      'Limpieza interna de ventilador y rejillas + reemplazo de pasta térmica en el procesador NVIDIA Tegra para evitar sobrecalentamiento.',
  },
  {
    id: 'ps3-xbox-360-mantenimiento',
    consoles: ['retro'],
    platform: { label: 'PS3 / 360', tone: 'retro' },
    name: 'PS3 (Slim / Super Slim) / Xbox 360',
    price: '$54.900',
    summary:
      'Limpieza interna profunda, lubricación de ventilador y cambio de pasta térmica para alargar la vida útil de la consola.',
  },
  {
    id: 'ps2-xbox-clasico-mantenimiento',
    consoles: ['retro'],
    platform: { label: 'Clásicas', tone: 'retro' },
    name: 'PS2 Slim / Xbox Clásico',
    price: '$44.900',
    summary:
      'Limpieza interna completa de polvo, revisión de ventilación y cambio de pasta térmica o pads según el modelo.',
  },

  // ── Software y sistema ──
  {
    id: 'software-sistema-respaldo',
    consoles: ['ps5', 'ps4', 'xbox', 'switch', 'retro'],
    platform: { label: 'Multiplataforma', tone: 'multi' },
    name: 'Actualización, reinstalación de sistema y respaldo',
    price: '$34.900',
    summary:
      'Instalación limpia de firmware oficial tras cambio de disco, actualización segura del sistema y respaldo o migración de partidas.',
  },

  // ── Cambio de disco duro / SSD y piezas modulares sin soldadura ──
  {
    id: 'cambio-hdd-ssd-consola',
    consoles: ['ps4', 'retro'],
    platform: { label: 'PS3 / PS4', tone: 'ps4' },
    name: 'Cambio de HDD / SSD + instalación de sistema',
    price: '$44.900',
    priceNote: 'Mano de obra',
    summary:
      'Reemplazo de disco duro por SSD o unidad de mayor capacidad en PS3, PS4 o PS4 Pro con instalación de firmware y migración de partidas.',
    note: `Junto al mantenimiento interno: solo +${CONSOLE_ADD_ON_PRICE}. El disco lo aporta el cliente o se cotiza aparte.`,
  },
  {
    id: 'instalacion-nvme-ps5',
    consoles: ['ps5'],
    platform: { label: 'PS5', tone: 'ps5' },
    name: 'Instalación de SSD M.2 NVMe en PS5',
    price: '$29.900',
    priceNote: 'Mano de obra',
    summary:
      'Montaje físico de SSD M.2 NVMe con disipador en la bahía de expansión de PS5 / PS5 Slim / Pro, verificación de velocidad y formateo.',
    note: `Junto al mantenimiento interno: solo +${CONSOLE_ADD_ON_PRICE}. La unidad la aporta el cliente o se cotiza aparte.`,
  },
  {
    id: 'cambio-piezas-modulares',
    consoles: ['ps5', 'ps4', 'xbox', 'switch', 'retro'],
    platform: { label: 'Multiplataforma', tone: 'multi' },
    name: 'Reemplazo de piezas modulares sin soldadura',
    price: '$34.900',
    priceNote: 'Mano de obra',
    summary:
      'Cambio de componentes intercambiables: ventilador interno, fuente de poder modular, batería de control, gomas conductoras, joystick de Joy-Con o módulo stick de DualSense Edge.',
    note: 'El repuesto se cotiza aparte. No incluye partes soldadas a placa.',
  },
];

const serviceById = (id: string): ConsoleServiceItem => {
  const item = consoleServices.find((service) => service.id === id);
  if (!item) {
    throw new Error(`Unknown console service: ${id}`);
  }
  return item;
};

/** Lowest maintenance price, shown as "desde" across the site. */
export const CONSOLE_STARTING_PRICE = formatCop(
  Math.min(
    ...consoleServices
      .filter((item) => item.id.endsWith('-mantenimiento'))
      .map((item) => parseCop(item.price))
  )
);

export const CONSOLE_SECTION = {
  eyebrow: 'Mantenimiento de consolas en Montería',
  titleLead: '¿Su PS5, PS4, Xbox o Switch suena como avión o se apaga sola?',
  titleAccent: `Mantenimiento desde ${CONSOLE_STARTING_PRICE}`,
  lead: 'Limpieza interna profunda, pasta térmica o metal líquido en PS5, cambio a SSD y reemplazo de piezas sin soldadura. Su consola vuelve fresca, silenciosa y lista para jugar.',
};

const comboDefinitions: ConsoleComboDefinition[] = [
  {
    id: 'combo-ps4-ssd',
    consoles: ['ps4'],
    name: 'PS4 fresca y rápida',
    includes: [
      'Mantenimiento interno PS4 / Slim',
      'Cambio a SSD + instalación de sistema',
      'Migración de partidas',
    ],
    maintenanceId: 'ps4-xbox-one-mantenimiento',
    extraId: 'cambio-hdd-ssd-consola',
    featured: true,
  },
  {
    id: 'combo-ps5-nvme',
    consoles: ['ps5'],
    name: 'PS5 con más espacio',
    includes: ['Mantenimiento PS5 / Slim con metal líquido', 'Instalación de SSD M.2 NVMe'],
    maintenanceId: 'ps5-slim-mantenimiento',
    extraId: 'instalacion-nvme-ps5',
  },
  {
    id: 'combo-switch-joycon',
    consoles: ['switch'],
    name: 'Switch sin drift',
    includes: ['Mantenimiento Nintendo Switch', 'Cambio de joystick de Joy-Con (mano de obra)'],
    maintenanceId: 'nintendo-switch-mantenimiento',
    extraId: 'cambio-piezas-modulares',
  },
];

/** Combos: maintenance + one extra at the add-on price. The featured one is the page's hook. */
export const consoleCombos: ConsoleCombo[] = comboDefinitions.map((combo) => {
  const maintenance = parseCop(serviceById(combo.maintenanceId).price);
  const regularPrice = maintenance + parseCop(serviceById(combo.extraId).price);
  const price = maintenance + ADD_ON;
  return { ...combo, price, regularPrice, savings: regularPrice - price };
});

export const featuredConsoleCombo =
  consoleCombos.find((combo) => combo.featured) ?? consoleCombos[0];

export const maxConsoleComboSavings = Math.max(...consoleCombos.map((combo) => combo.savings));

export const CONSOLE_GAMES_WHATSAPP_URL = whatsappUrl(
  'Hola Fernando, vi la página de consolas en ferchotecnico.com y quiero preguntar por juegos para mi consola.'
);

export const getConsoleComboWhatsAppUrl = (combo: ConsoleCombo): string =>
  whatsappUrl(
    `Hola Fernando, vi la página de consolas en ferchotecnico.com y quiero el combo "${combo.name}" (${formatCop(combo.price)} COP) en Montería.`
  );

export const consoleProcessSteps = [
  {
    step: '01',
    title: 'Escriba por WhatsApp',
    text: 'Indique el modelo de su consola y el servicio que necesita para confirmar disponibilidad y turno.',
  },
  {
    step: '02',
    title: 'Taller o recogida en Montería',
    text: `Traiga su equipo a mi taller o solicite recogida y entrega en el perímetro urbano (${FEES.travel} ida y vuelta).`,
  },
  {
    step: '03',
    title: 'Limpieza con evidencia y garantía',
    text: 'Le envío fotos del antes y después, hago pruebas de temperatura y le doy 30 días de garantía.',
  },
];

/** Product photos for the page header; they are not presented as finished jobs. */
export const consoleHeroPhotos = [
  {
    src: '/img/consolas/ps5-slim.webp',
    alt: 'PlayStation 5 Slim blanca en posición vertical junto a un control morado y un peluche de Kratos',
    label: 'PS5',
  },
  {
    src: '/img/consolas/ps4-controles.webp',
    alt: 'PlayStation 4 negra con un control rojo y un control negro',
    label: 'PS4',
  },
  {
    src: '/img/consolas/switch-joycon.webp',
    alt: 'Controles Joy-Con azul y rojo de Nintendo Switch montados en su soporte',
    label: 'Switch',
  },
  {
    src: '/img/consolas/xbox-series-x.webp',
    alt: 'Consola Xbox Series X blanca de pie, con un control negro decorado al lado',
    label: 'Xbox',
  },
];

export const consoleWorkGallery: ConsoleGallerySlot[] = [
  {
    id: 'antes-despues-disipador',
    title: 'Antes y después de limpieza interna',
    caption:
      'Retiro de polvo acumulado en turbina, rejillas y disipador para eliminar el ruido excesivo y el sobrecalentamiento.',
  },
  {
    id: 'pasta-y-metal-liquido',
    title: 'Pasta térmica y metal líquido en PS5',
    caption:
      'Aplicación de pasta térmica de alta conductividad o redistribución controlada de metal líquido certificado en PlayStation 5.',
  },
  {
    id: 'cambio-ssd-y-pruebas',
    title: 'Cambio de SSD y pruebas térmicas',
    caption:
      'Instalación de unidades SSD/NVMe, actualización de sistema operativo y verificación de temperatura bajo carga.',
  },
];

export const consoleFaq: ConsoleFaqItem[] = [
  {
    question: '¿Qué incluye el mantenimiento de PS5 con metal líquido?',
    answer: `El mantenimiento de PlayStation 5 (${serviceById('ps5-slim-mantenimiento').price} COP en PS5/Slim y ${serviceById('ps5-pro-mantenimiento').price} COP en PS5 Pro) incluye desarme completo, limpieza de polvo en turbina y conductos, revisión de oxidación y redistribución o reposición de metal líquido certificado en el procesador APU, más pruebas térmicas.`,
  },
  {
    question: '¿Cuánto cuesta cambiar el disco duro o instalar un SSD en mi consola?',
    answer: `La mano de obra para cambio de HDD o SSD con instalación de sistema en PS3 o PS4 cuesta ${serviceById('cambio-hdd-ssd-consola').price} COP, y la instalación de SSD M.2 NVMe en PS5 ${serviceById('instalacion-nvme-ps5').price} COP. Si lo hace junto con el mantenimiento interno, cualquiera de los dos cuesta solo ${CONSOLE_ADD_ON_PRICE} COP adicionales. El disco lo aporta el cliente o se cotiza aparte.`,
  },
  {
    question: '¿Tiene servicio a domicilio en Montería y garantía?',
    answer: `Sí. Puede entregar su consola en mi taller en Montería o solicitar recogida y entrega a domicilio dentro del perímetro urbano por ${FEES.travel} COP ida y vuelta. Todos los mantenimientos cuentan con 30 días de garantía sobre el trabajo térmico y de ensamblaje realizado.`,
  },
];

export const consoleConditions: string[] = [
  'Insumos certificados: utilizo pasta térmica de alta conductividad y metal líquido certificado en PlayStation 5, con registro fotográfico del antes y después.',
  'Discos y repuestos: los valores publicados en cambio de HDD/SSD y piezas modulares corresponden a mano de obra; el repuesto o unidad de almacenamiento lo aporta el cliente o se cotiza aparte.',
  `Garantía y traslados: garantía de 30 días sobre el servicio ejecutado. La recogida y entrega en el perímetro urbano de Montería cuesta ${FEES.travel} COP ida y vuelta.`,
];

export const getConsoleItemWhatsAppUrl = (item: ConsoleServiceItem): string =>
  whatsappUrl(
    `Hola Fernando, vi la página de consolas en ferchotecnico.com y me interesa: ${item.name} (${item.price} COP${item.priceNote ? ` · ${item.priceNote.toLowerCase()}` : ''}) en Montería.`
  );

/** Only slots with a real photo are shown; the gallery stays hidden until there is one. */
export const getReadyGallerySlots = (slots: ConsoleGallerySlot[]): ConsoleGallerySlot[] =>
  slots.filter((slot) => Boolean(slot.image || (slot.beforeImage && slot.afterImage)));
