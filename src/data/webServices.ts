/**
 * Single source of truth for the /desarrollo-web page: packages, prices, past
 * projects, process and FAQ. The page, its JSON-LD, the home teaser and
 * llms.txt all read from here, so a price changes in one place.
 *
 * Internal client platforms (Farmatodo, TeleMed) are only named and described:
 * their screens hold confidential business data and patient records. The only
 * picture is the public ruta11.org home page.
 */
import { SITE_URL, whatsappUrl } from './contact';
import { formatCop } from './cop';

export const WEB_PAGE_PATH = '/desarrollo-web';
export const WEB_PAGE_URL = `${SITE_URL}${WEB_PAGE_PATH}`;

export interface WebPackage {
  id: string;
  name: string;
  /** Starting price in COP. */
  price: number;
  summary: string;
  includes: string[];
  delivery: string;
  featured?: boolean;
}

export const webPackages: WebPackage[] = [
  {
    id: 'pagina-negocio',
    name: 'Página para su negocio',
    price: 890_000,
    summary: 'Una sola página para que lo encuentren y le escriban.',
    includes: [
      'Diseño a la medida de su marca',
      'Botón de WhatsApp y llamada',
      'Ubicación en Google Maps y horario',
      'Se ve bien en celular',
      'Configuración básica para Google',
    ],
    delivery: '5 a 7 días hábiles',
  },
  {
    id: 'sitio-completo',
    name: 'Sitio completo',
    price: 1_890_000,
    summary: 'Varias páginas para mostrar todo lo que ofrece.',
    includes: [
      'De 4 a 6 páginas',
      'Catálogo de servicios o productos',
      'Formulario de contacto',
      'Presencia digital incluida',
      'Configuración básica para Google',
    ],
    delivery: '2 a 3 semanas',
    featured: true,
  },
  {
    id: 'tienda-en-linea',
    name: 'Tienda en línea',
    price: 3_490_000,
    summary: 'Venda por internet con carrito y pagos.',
    includes: [
      'Catálogo con fotos y precios',
      'Carrito de compras',
      'Pagos en línea o contra entrega',
      'Panel para administrar productos',
      'Presencia digital incluida',
    ],
    delivery: '4 a 6 semanas',
  },
];

export const webPresencePack = {
  name: 'Presencia digital',
  price: 290_000,
  includes: [
    'Ficha de su negocio en Google Maps',
    'WhatsApp Business con catálogo y respuestas rápidas',
    'Configuración del dominio con el nombre de su negocio',
    'Configuración del correo con su dominio (ventas@sunegocio.com)',
  ],
};

export const webMaintenance = {
  name: 'Mantenimiento web',
  monthlyPrice: 59_000,
  includes: [
    'Actualizaciones y revisión de seguridad',
    'Copias de respaldo',
    'Cambios pequeños de texto, fotos y precios',
  ],
};

/**
 * Anything billed every month or year (domain, hosting, email, payment
 * gateway) is contracted and paid by the client, in the client's name.
 */
export const WEB_RECURRING_COSTS_NOTE =
  'El dominio, el alojamiento, el correo y cualquier otro servicio con pago mensual o anual los paga usted directamente, a su nombre. Yo le ayudo a contratarlos.';

export const WEB_DELIVERY_NOTE = 'Los tiempos son estimados y dependen de lo que necesite.';

/** Discount on any package for businesses already on a maintenance plan. */
export const WEB_PLAN_DISCOUNT_PERCENT = 10;

export const WEB_STARTING_PRICE = formatCop(Math.min(...webPackages.map((item) => item.price)));

export interface WebProject {
  name: string;
  client: string;
  role: string;
  description: string;
  tags: string[];
}

export const webProjects: WebProject[] = [
  {
    name: 'ferchotecnico.com',
    client: 'Mi propio negocio',
    role: 'Diseño y desarrollo completo',
    description:
      'La página que está viendo. Rápida en celular, con precios claros, botones de WhatsApp y datos para que Google la muestre en Montería.',
    tags: ['Next.js', 'React', 'TypeScript'],
  },
  {
    name: 'Fundación Ruta 11',
    client: 'Institución educativa',
    role: 'Diseño y desarrollo del sitio y su panel de administración',
    description:
      'Sitio institucional con programas, noticias, inscripciones y preguntas frecuentes. La fundación actualiza todo desde su propio panel, sin depender de mí, y recibe las solicitudes de información en un solo lugar.',
    tags: ['Laravel', 'Filament', 'Tailwind CSS', 'Alpine.js'],
  },
  {
    name: 'Kraken 2: CMS empresarial',
    client: 'Farmatodo',
    role: 'Desarrollador full stack',
    description:
      'Participé en nuevas funciones, integración de APIs, solución de incidencias y mejora continua de la plataforma.',
    tags: ['React', 'Node.js', 'SQL', 'Google Cloud'],
  },
  {
    name: 'Portal Aliados: plataforma de proveedores',
    client: 'Farmatodo (Colombia, Venezuela y Argentina)',
    role: 'Desarrollador full stack',
    description:
      'Participé en nuevas funciones, integraciones empresariales y automatización de procesos para la gestión de proveedores.',
    tags: ['Vue.js', 'Firebase', 'Google Cloud', 'IA generativa'],
  },
  {
    name: 'TeleMed: plataforma de telemedicina',
    client: 'Plataforma para varias clínicas',
    role: 'Desarrollador full stack',
    description:
      'Participé en módulos clínicos, videollamadas y la implementación de inteligencia artificial para el triaje médico.',
    tags: ['Next.js', 'NestJS', 'PostgreSQL', 'Google Gemini'],
  },
];

/** Hook: the client sees a draft of their own page before paying anything. */
export const WEB_FREE_MOCKUP = 'Boceto gratis antes de pagar';

export const WEB_PAYMENT_TERMS = {
  upfrontPercent: 50,
  short: '50 % al empezar, 50 % al publicar',
  long: 'Paga el 50 % para empezar y el otro 50 % cuando la página esté publicada y usted esté conforme.',
};

export const webProcessSteps = [
  {
    step: '01',
    title: 'Le hago un boceto gratis',
    desc: 'Me cuenta qué necesita y le muestro cómo se vería su página, con el precio fijo. Si no le gusta, no paga nada.',
  },
  {
    step: '02',
    title: 'Aprueba y empezamos',
    desc: `Paga el ${WEB_PAYMENT_TERMS.upfrontPercent} % y me envía logo, fotos y textos. Si no los tiene, le ayudo a organizarlos.`,
  },
  {
    step: '03',
    title: 'Le muestro avances',
    desc: 'Ve la página antes de publicarla y la ajustamos juntos.',
  },
  {
    step: '04',
    title: 'Publico y paga el resto',
    desc: 'Cuando la página está en línea paga el otro 50 %. El dominio y el alojamiento quedan a su nombre.',
  },
];

export const webFaq = [
  {
    question: '¿El dominio y la página quedan a mi nombre?',
    answer:
      'Sí. El dominio y el alojamiento se contratan a su nombre y la página es suya. Si algún día quiere cambiar de proveedor, le entrego todos los accesos.',
  },
  {
    question: '¿Qué incluye el precio y qué se paga aparte?',
    answer: `El precio del paquete cubre el diseño, el desarrollo y la publicación. ${WEB_RECURRING_COSTS_NOTE} Si quiere que yo me encargue de las actualizaciones, las copias de respaldo y los cambios pequeños, está el mantenimiento web de ${formatCop(webMaintenance.monthlyPrice)} al mes.`,
  },
  {
    question: '¿Tengo que pagar para ver cómo quedaría mi página?',
    answer:
      'No. Le hago un boceto gratis con el estilo de su negocio y el precio fijo. Si le gusta, empezamos; si no, no paga nada.',
  },
  {
    question: '¿Cómo se paga?',
    answer: `${WEB_PAYMENT_TERMS.long}`,
  },
  {
    question: '¿Cuánto se demora mi página?',
    answer: `Depende de lo que necesite: cuántas páginas, si tiene tienda y si ya tiene logo, fotos y textos. Como referencia, una página para su negocio toma ${webPackages[0].delivery}. Le confirmo el tiempo junto con el precio, antes de empezar.`,
  },
  {
    question: '¿Me garantiza salir de primero en Google?',
    answer:
      'Nadie puede garantizar eso honestamente. Lo que sí hago es dejar la página rápida, con los datos que Google necesita y su ficha de Google Maps configurada, que es lo que más ayuda a un negocio local en Montería.',
  },
  {
    question: 'Si ya tengo un plan de mantenimiento con usted, ¿tengo descuento?',
    answer: `Sí. Si su negocio tiene un plan de mantenimiento conmigo, tiene ${WEB_PLAN_DISCOUNT_PERCENT} % de descuento en cualquier paquete web.`,
  },
  {
    question: '¿Puedo pedir algo que no esté en los paquetes?',
    answer:
      'Sí. También hago aplicaciones web a la medida, sistemas internos e integraciones. Escríbame con lo que necesita y le cotizo.',
  },
];

export function getWebPackageWhatsAppUrl(item: WebPackage): string {
  return whatsappUrl(
    `Hola Fernando, vi la página de desarrollo web en ferchotecnico.com. Me interesa el paquete "${item.name}" (desde ${formatCop(item.price)}). ¿Me puede dar más información?`
  );
}

export const WEB_PRESENCE_WHATSAPP_URL = whatsappUrl(
  `Hola Fernando, me interesa el paquete de presencia digital (${formatCop(webPresencePack.price)}) para mi negocio.`
);

export const WEB_MOCKUP_WHATSAPP_URL = whatsappUrl(
  'Hola Fernando, quiero el boceto gratis de la página para mi negocio. Mi negocio es: '
);

export const WEB_GENERAL_WHATSAPP_URL = whatsappUrl(
  'Hola Fernando, vi la página de desarrollo web en ferchotecnico.com y quiero una página para mi negocio.'
);
