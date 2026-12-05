import { formatCop } from './cop';
import { CONSOLE_ADD_ON_PRICE, CONSOLE_STARTING_PRICE } from './consoles';
import { startingPriceFor } from './consoleModels';
import { SCHOOLS_PAGE_PATH, schoolDayOffer } from './plans';
import { SCHOOL_EXAMPLE_LAB, schoolExampleTotal } from './schools';
import {
  WEB_PAGE_PATH,
  WEB_RECURRING_COSTS_NOTE,
  webMaintenance,
  webPackages,
  webPresencePack,
} from './webServices';

/**
 * Guides under /guias: short articles that answer what clients ask before
 * hiring. They bring searches that a price page cannot ("cada cuánto...",
 * "cuánto cuesta...") and every one of them ends on a service page.
 *
 * Amounts are read from the price data, so a guide cannot quote an old price.
 * Write in "usted", first person singular, without promising rankings.
 */

export const GUIDES_PATH = '/guias';

export type GuideTopic = 'consolas' | 'empresas' | 'web';

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  topic: GuideTopic;
  /** H1 and article headline. */
  title: string;
  /** Short name for links: "Cada cuánto hacerle mantenimiento a una consola". */
  shortTitle: string;
  /** Page title without the brand suffix. */
  metaTitle: string;
  metaDescription: string;
  /** Direct answer shown first, the snippet Google and AI assistants quote. */
  answer: string;
  datePublished: string;
  dateModified: string;
  sections: GuideSection[];
  cta: { title: string; label: string; href: string };
}

export const TOPIC_LABELS: Record<GuideTopic, string> = {
  consolas: 'Consolas',
  empresas: 'Empresas y colegios',
  web: 'Páginas web',
};

const [onePage, fullSite, store] = webPackages;

export const guides: Guide[] = [
  {
    slug: 'cada-cuanto-mantenimiento-consola',
    topic: 'consolas',
    title: '¿Cada cuánto hacerle mantenimiento a una PS5, PS4, Xbox o Switch?',
    shortTitle: 'cada cuánto hacerle mantenimiento a una consola',
    metaTitle: '¿Cada cuánto hacer mantenimiento a una consola?',
    metaDescription:
      'Cada cuánto limpiar por dentro una PS5, PS4, Xbox o Nintendo Switch, las señales de que no debe esperar y lo que puede hacer usted en casa.',
    answer:
      'Mi recomendación: con uso diario, una vez al año; con uso de fin de semana, cada año y medio o dos años. Y sin esperar la fecha si el ventilador suena más fuerte que cuando la consola era nueva.',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    sections: [
      {
        heading: 'Por qué una consola necesita mantenimiento',
        paragraphs: [
          'Toda consola se enfría con un ventilador que aspira aire del cuarto. Con el aire entra polvo, y el polvo se queda en las rejillas, en el ventilador y en el disipador. Entre más polvo, menos calor sale, y la consola responde subiendo las revoluciones: por eso suena más fuerte con los años.',
          'Además, entre el procesador y el disipador hay un material que pasa el calor de uno al otro. En la PS4, la Xbox y la Switch es pasta térmica, que se seca con el tiempo. En la PS5 es metal líquido, que no se seca igual pero sí puede desplazarse. En Montería, con calor todo el año, la consola trabaja más exigida que en clima frío.',
        ],
      },
      {
        heading: 'La regla práctica',
        list: [
          'Uso diario (varias horas al día): un mantenimiento interno al año.',
          'Uso de fin de semana: cada año y medio o dos años.',
          'Consola en el piso, en un mueble cerrado, con mascotas en la casa o cerca de una ventana con tierra: revisarla cada 6 a 8 meses.',
          'Consola de segunda mano: un mantenimiento apenas la compra, porque no sabe cómo la cuidaron.',
        ],
      },
      {
        heading: 'Señales de que no debe esperar',
        list: [
          'El ventilador suena más fuerte que antes, incluso en el menú.',
          'Aparece un aviso de temperatura o la consola se apaga sola mientras juega.',
          'El aire que sale por detrás o por arriba está muy caliente.',
          'Se ve polvo en las rejillas por fuera: adentro hay bastante más.',
          'La consola tiene más de tres años y nunca se ha abierto.',
        ],
      },
      {
        heading: 'Lo que puede hacer usted en casa',
        list: [
          'Déjele espacio: al menos 10 centímetros libres alrededor, y nunca dentro de un mueble cerrado.',
          'Póngala sobre una superficie firme y elevada, no sobre la alfombra ni la cama.',
          'Limpie las rejillas por fuera con una brocha suave o una aspiradora en baja potencia.',
          'En la PS5 original puede quitar las tapas laterales y aspirar los dos orificios para el polvo, como indica el manual de Sony.',
        ],
      },
      {
        heading: 'Lo que no conviene hacer',
        list: [
          'Abrir una PS5 sin experiencia: el metal líquido conduce electricidad y, si se riega sobre la placa, puede dañarla.',
          'Soplar el ventilador con aire comprimido sin sujetarlo: lo hace girar más rápido de lo que debe.',
          'Cambiar la pasta térmica con una genérica de baja calidad: dura poco y la consola vuelve a calentarse.',
        ],
      },
      {
        heading: 'Cuánto cuesta en Montería',
        paragraphs: [
          `El mantenimiento interno cuesta desde ${CONSOLE_STARTING_PRICE} COP según la consola: PS4 desde ${startingPriceFor('ps4')}, Xbox desde ${startingPriceFor('xbox')}, Nintendo Switch desde ${startingPriceFor('switch')} y PS5 desde ${startingPriceFor('ps5')}, con metal líquido. Si aprovecha para cambiar el disco o poner un SSD, el segundo servicio cuesta solo ${CONSOLE_ADD_ON_PRICE} COP más.`,
        ],
      },
    ],
    cta: {
      title: 'Vea el precio exacto para su consola',
      label: 'Ver precios de consolas',
      href: '/consolas',
    },
  },
  {
    slug: 'mantenimiento-sala-de-sistemas-colegio',
    topic: 'empresas',
    title: 'Mantenimiento de la sala de sistemas de un colegio: cuándo hacerlo y qué incluir',
    shortTitle: 'mantenimiento de la sala de sistemas de un colegio',
    metaTitle: 'Mantenimiento de la sala de sistemas del colegio',
    metaDescription:
      'Cuándo programar el mantenimiento de la sala de sistemas, qué revisar en cada equipo, qué debe traer el informe y cómo dejarlo en el presupuesto del colegio.',
    answer:
      'Lo ideal es una jornada al año, en las vacaciones de mitad o de fin de año, con un informe por equipo para la rectoría. Para que se pueda contratar, debe quedar en el presupuesto del colegio antes de enero.',
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    sections: [
      {
        heading: 'Cuándo hacerlo',
        paragraphs: [
          'En vacaciones de junio o de diciembre. La sala está libre, nadie pierde clase y los equipos quedan listos para el siguiente periodo. Una sala de sistemas se usa varias horas al día y casi siempre en salones calurosos y con polvo de tiza, así que una jornada al año es lo mínimo.',
        ],
      },
      {
        heading: 'Qué debe incluir la jornada en cada equipo',
        list: [
          'Limpieza interna: ventiladores, disipador y fuente de poder.',
          'Cambio de pasta térmica del procesador.',
          'Revisión de ventiladores y fuente: los que fallan se reportan antes de que dañen el equipo.',
          'Actualización y optimización del sistema operativo.',
          'Antivirus funcionando y actualizado.',
          'Prueba de encendido y de temperatura al terminar.',
        ],
      },
      {
        heading: 'El informe por equipo: lo que la rectoría necesita',
        paragraphs: [
          'Un buen mantenimiento termina con un informe: el estado de cada equipo, lo que se hizo, fotos del antes y después y lo que conviene reparar o cambiar. Ese informe le sirve al rector para mostrarle al consejo directivo en qué se invirtió y para planear los repuestos del año siguiente.',
        ],
      },
      {
        heading: 'Presupuesto y contratación en colegios públicos',
        paragraphs: [
          'Los colegios públicos contratan con su Fondo de Servicios Educativos, que administra el rector y aprueba el consejo directivo (Decreto 4791 de 2008, compilado en el Decreto 1075 de 2015). El presupuesto del año se aprueba antes del 1 de enero: si el mantenimiento de la sala no queda ahí, es difícil contratarlo durante el año.',
          'Los contratos pequeños, por debajo de 20 salarios mínimos, no requieren licitación: se siguen las reglas del reglamento interno del colegio, que normalmente pide una o varias cotizaciones. Cada colegio tiene su propio reglamento, así que conviene confirmarlo con el pagador.',
        ],
      },
      {
        heading: 'Cuánto cuesta',
        paragraphs: [
          `Mi jornada cuesta ${schoolDayOffer.pricePerEquipo} COP por equipo, desde ${schoolDayOffer.minEquipos} equipos, sin costo de desplazamiento dentro del perímetro urbano de Montería. Una sala de ${SCHOOL_EXAMPLE_LAB} equipos queda en ${schoolExampleTotal} COP, con informe por equipo incluido.`,
        ],
      },
    ],
    cta: {
      title: 'Pida la cotización formal para su colegio',
      label: 'Ver la jornada para colegios',
      href: SCHOOLS_PAGE_PATH,
    },
  },
  {
    slug: 'cuanto-cuesta-una-pagina-web-monteria',
    topic: 'web',
    title: '¿Cuánto cuesta una página web para un negocio en Montería?',
    shortTitle: 'cuánto cuesta una página web para un negocio',
    metaTitle: '¿Cuánto cuesta una página web en Montería?',
    metaDescription:
      'Qué define el precio de una página web, qué costos se pagan cada año, qué exigir para que el dominio quede a su nombre y precios reales en Montería.',
    answer: `Depende de cuántas páginas necesite y de si va a vender en línea. Como referencia, mis precios van desde ${formatCop(onePage.price)} COP para una página de negocio hasta ${formatCop(store.price)} COP para una tienda en línea, más el dominio y el alojamiento, que se pagan cada año.`,
    datePublished: '2026-12-05',
    dateModified: '2026-12-05',
    sections: [
      {
        heading: 'Lo que define el precio',
        list: [
          'Cuántas páginas: una sola página de presentación cuesta mucho menos que un sitio con catálogo y varias secciones.',
          'Si va a vender en línea: carrito, pagos y un panel para administrar productos suben el trabajo.',
          'Quién pone los textos y las fotos: si ya los tiene, el proyecto avanza más rápido.',
          'Integraciones: WhatsApp, Google Maps, formularios, reservas o pasarela de pagos.',
        ],
      },
      {
        heading: 'Los costos que se pagan cada año',
        paragraphs: [
          'Además del desarrollo, toda página tiene costos recurrentes: el dominio (sunegocio.com), el alojamiento donde vive la página y, si lo quiere, el correo con su dominio. Pregunte siempre a nombre de quién quedan.',
          WEB_RECURRING_COSTS_NOTE,
        ],
      },
      {
        heading: 'Lo que debe exigir',
        list: [
          'El dominio a su nombre, no a nombre de quien le hizo la página.',
          'Que se vea bien en celular: la mayoría de sus clientes la va a abrir desde uno.',
          'Botón de WhatsApp y su ubicación en Google Maps.',
          'Precio fijo por escrito antes de empezar, con lo que incluye y lo que no.',
          'Acceso para cambiar textos, fotos y precios, o un plan de mantenimiento que lo cubra.',
        ],
      },
      {
        heading: 'Mis precios en Montería',
        list: [
          `${onePage.name}: desde ${formatCop(onePage.price)} COP. ${onePage.summary}`,
          `${fullSite.name}: desde ${formatCop(fullSite.price)} COP. ${fullSite.summary}`,
          `${store.name}: desde ${formatCop(store.price)} COP. ${store.summary}`,
          `${webPresencePack.name}: ${formatCop(webPresencePack.price)} COP, con su ficha en Google Maps, WhatsApp Business y el correo con su dominio.`,
          `${webMaintenance.name}: ${formatCop(webMaintenance.monthlyPrice)} COP al mes, opcional.`,
        ],
      },
    ],
    cta: {
      title: 'Vea los paquetes completos',
      label: 'Ver paquetes de páginas web',
      href: WEB_PAGE_PATH,
    },
  },
];

export const guidePath = (guide: Guide): string => `${GUIDES_PATH}/${guide.slug}`;

export const getGuide = (slug: string): Guide | undefined =>
  guides.find((guide) => guide.slug === slug);

export const guidesForTopic = (topic: GuideTopic): Guide[] =>
  guides.filter((guide) => guide.topic === topic);
