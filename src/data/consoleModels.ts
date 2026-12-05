import { whatsappUrl } from './contact';
import {
  CONSOLE_ADD_ON_PRICE,
  CONSOLE_PAGE_PATH,
  consoleCombos,
  consoleHeroPhotos,
  consoleServices,
  formatCop,
  parseCop,
  type ConsoleCombo,
  type ConsoleFaqItem,
  type ConsoleFamily,
  type ConsoleServiceItem,
} from './consoles';

/**
 * One landing page per console under /consolas/<slug>.
 *
 * People search "mantenimiento PS5 Montería", not "mantenimiento de consolas",
 * so each console gets its own page with its own problems, prices and FAQ.
 * Prices, services and combos are filtered from `consoles.ts`: there is still a
 * single price list for the whole site.
 */

export type ConsoleModelSlug = 'ps5' | 'ps4' | 'xbox' | 'nintendo-switch';

export interface ConsoleSymptom {
  title: string;
  text: string;
}

export interface ConsoleModel {
  slug: ConsoleModelSlug;
  family: ConsoleFamily;
  /** Short label for links and chips: "PS5". */
  shortName: string;
  /** Name in running text: "PlayStation 5". */
  fullName: string;
  /** Models covered, shown under the title. */
  covers: string;
  /** Page title without the brand suffix. */
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  /** Two paragraphs written for this console only. */
  intro: string[];
  symptomsTitle: string;
  symptoms: ConsoleSymptom[];
  faq: ConsoleFaqItem[];
}

const service = (id: string): ConsoleServiceItem => {
  const item = consoleServices.find((candidate) => candidate.id === id);
  if (!item) {
    throw new Error(`Unknown console service: ${id}`);
  }
  return item;
};

const combo = (id: string): ConsoleCombo => {
  const item = consoleCombos.find((candidate) => candidate.id === id);
  if (!item) {
    throw new Error(`Unknown console combo: ${id}`);
  }
  return item;
};

const price = (id: string) => service(id).price;

/** Maintenance services of a console family, cheapest first. */
const maintenanceFor = (family: ConsoleFamily) =>
  consoleServices
    .filter((item) => item.id.endsWith('-mantenimiento') && item.consoles.includes(family))
    .sort((a, b) => parseCop(a.price) - parseCop(b.price));

/** Lowest maintenance price for a family, as "$64.900". */
export const startingPriceFor = (family: ConsoleFamily): string =>
  maintenanceFor(family)[0]?.price ?? '';

export const consoleModels: ConsoleModel[] = [
  {
    slug: 'ps5',
    family: 'ps5',
    shortName: 'PS5',
    fullName: 'PlayStation 5',
    covers: 'PS5, PS5 Slim y PS5 Pro',
    metaTitle: `Mantenimiento de PS5 en Montería desde ${startingPriceFor('ps5')}`,
    metaDescription:
      'Mantenimiento de PS5, Slim y Pro en Montería: limpieza interna, metal líquido certificado, instalación de SSD M.2 y prueba térmica. Garantía de 30 días.',
    h1: 'Mantenimiento de PS5 en Montería',
    lead: 'Si su PlayStation 5 suena cada vez más fuerte, se calienta o muestra el aviso de temperatura, la abro, la limpio por dentro y reviso el metal líquido del procesador. Le envío fotos del antes y después.',
    intro: [
      'La PS5 no usa pasta térmica común: su procesador (APU) viene de fábrica con metal líquido, un compuesto que conduce mejor el calor pero que exige cuidado al desarmar la consola. Por eso no la trato como una consola más: reviso que el metal líquido cubra bien el chip y, si hace falta, lo redistribuyo o lo repongo con metal líquido certificado.',
      'El otro enemigo es el polvo. La turbina de la PS5 aspira aire todo el tiempo y el polvo se queda en las rejillas y en el disipador. En Montería, con calor todo el año, eso se nota antes: la turbina gira más rápido, hace más ruido y la consola trabaja más caliente.',
    ],
    symptomsTitle: '¿Cuándo necesita mantenimiento su PS5?',
    symptoms: [
      {
        title: 'La turbina suena cada vez más fuerte',
        text: 'Es la señal más común de polvo acumulado: la consola sube las revoluciones para poder enfriarse.',
      },
      {
        title: 'Aviso de temperatura o apagados',
        text: 'La PS5 muestra un aviso cuando se calienta demasiado y puede apagarse para protegerse. Conviene limpiarla antes de llegar a ese punto.',
      },
      {
        title: 'Se quedó sin espacio',
        text: 'Puede agregar un SSD M.2 NVMe en la bahía de expansión sin perder lo que ya tiene instalado. Yo lo monto, verifico la velocidad y lo dejo listo.',
      },
      {
        title: 'Más de un año sin abrirse',
        text: 'Con uso diario, recomiendo revisarla una vez al año, o antes si está cerca del piso, en un mueble cerrado o en una casa con mascotas.',
      },
    ],
    faq: [
      {
        question: '¿Cuánto cuesta el mantenimiento de una PS5 en Montería?',
        answer: `El mantenimiento de la PS5 y la PS5 Slim cuesta ${price('ps5-slim-mantenimiento')} COP y el de la PS5 Pro ${price('ps5-pro-mantenimiento')} COP. Incluye desarme completo, limpieza de turbina, conductos y disipador, revisión del metal líquido del procesador y prueba térmica, con 30 días de garantía.`,
      },
      {
        question: '¿Qué pasa con el metal líquido de la PS5 en el mantenimiento?',
        answer:
          'Reviso que el metal líquido cubra bien el procesador y que no se haya desplazado. Si hace falta, lo redistribuyo o lo repongo con metal líquido certificado. Es un trabajo delicado: el metal líquido conduce electricidad y no debe tocar otros componentes de la placa.',
      },
      {
        question: '¿Puedo instalar un SSD en mi PS5?',
        answer: `Sí. La PS5, la PS5 Slim y la PS5 Pro tienen una bahía para un SSD M.2 NVMe adicional. La instalación cuesta ${price('instalacion-nvme-ps5')} COP de mano de obra, o solo ${CONSOLE_ADD_ON_PRICE} COP más si la hago junto con el mantenimiento (combo ${combo('combo-ps5-nvme').name}: ${formatCop(combo('combo-ps5-nvme').price)} COP). El SSD lo aporta usted o se lo cotizo aparte, y conviene que tenga disipador.`,
      },
      {
        question: '¿Pierdo mis juegos o partidas con el mantenimiento?',
        answer:
          'No. El mantenimiento interno no toca el almacenamiento: sus juegos, partidas y cuentas quedan como estaban.',
      },
    ],
  },
  {
    slug: 'ps4',
    family: 'ps4',
    shortName: 'PS4',
    fullName: 'PlayStation 4',
    covers: 'PS4, PS4 Slim y PS4 Pro',
    metaTitle: `Mantenimiento de PS4 en Montería desde ${startingPriceFor('ps4')}`,
    metaDescription: `Mantenimiento de PS4, PS4 Slim y PS4 Pro en Montería desde ${startingPriceFor('ps4')}: limpieza interna, pasta térmica nueva y cambio a SSD. Adiós al ruido de avión.`,
    h1: 'Mantenimiento de PS4 en Montería',
    lead: '¿Su PS4 suena como un avión? Casi siempre es polvo y pasta térmica seca. La desarmo, la limpio por dentro, le cambio la pasta térmica y, si usted quiere, le pongo un SSD.',
    intro: [
      'La PS4 ya tiene varios años en la mayoría de las casas, y eso se nota: la pasta térmica del procesador se seca con el tiempo y el ventilador acumula polvo. El resultado es el ruido de avión que todo el mundo conoce, sobre todo en la PS4 original y en la PS4 Pro.',
      'Un mantenimiento a tiempo baja la temperatura y el ruido, y alarga la vida de la consola. Si además cambia el disco duro por un SSD, el menú y las cargas se sienten más ágiles, aprovechando que la consola ya está abierta.',
    ],
    symptomsTitle: '¿Cuándo necesita mantenimiento su PS4?',
    symptoms: [
      {
        title: 'Ruido de avión',
        text: 'El ventilador trabaja al máximo porque el polvo y la pasta seca no dejan salir el calor.',
      },
      {
        title: 'Se apaga en medio del juego',
        text: 'Cuando la PS4 se apaga sola jugando, la temperatura es la primera sospecha.',
      },
      {
        title: 'Lenta en el menú y en las cargas',
        text: 'El disco duro original es lento y con los años se desgasta. Un SSD la hace sentir más ágil.',
      },
      {
        title: 'Nunca le han hecho mantenimiento',
        text: 'Si su PS4 nunca se ha abierto, la pasta térmica de fábrica ya cumplió su vida útil.',
      },
    ],
    faq: [
      {
        question: '¿Cuánto cuesta el mantenimiento de una PS4 en Montería?',
        answer: `El mantenimiento de la PS4 original y la PS4 Slim cuesta ${price('ps4-xbox-one-mantenimiento')} COP, y el de la PS4 Pro ${price('ps4-pro-series-s-mantenimiento')} COP. Incluye desarme completo, limpieza de ventilador, disipador y fuente, pasta térmica nueva y verificación de temperatura, con 30 días de garantía.`,
      },
      {
        question: '¿Vale la pena cambiar el disco de la PS4 por un SSD?',
        answer: `Si nota la consola lenta en el menú o en las cargas, sí. La mano de obra del cambio, con instalación del sistema y migración de partidas, cuesta ${price('cambio-hdd-ssd-consola')} COP. Junto con el mantenimiento cuesta solo ${CONSOLE_ADD_ON_PRICE} COP más: el combo ${combo('combo-ps4-ssd').name} queda en ${formatCop(combo('combo-ps4-ssd').price)} COP. El SSD lo aporta usted o se lo cotizo aparte.`,
      },
      {
        question: '¿Pierdo mis partidas si cambio el disco?',
        answer:
          'Antes del cambio respaldo sus partidas, y después instalo el sistema en el disco nuevo y las devuelvo. Los juegos digitales se vuelven a descargar desde su cuenta.',
      },
      {
        question: '¿Arreglan el puerto HDMI de la PS4?',
        answer:
          'No. El puerto HDMI va soldado a la placa y no hago micro-soldadura. Me dedico al mantenimiento, al cambio de disco y a las piezas que se reemplazan sin soldar.',
      },
    ],
  },
  {
    slug: 'xbox',
    family: 'xbox',
    shortName: 'Xbox',
    fullName: 'Xbox',
    covers: 'Xbox Series X, Series S, One X, One S y One',
    metaTitle: `Mantenimiento de Xbox en Montería desde ${startingPriceFor('xbox')}`,
    metaDescription: `Mantenimiento de Xbox Series X, Series S y Xbox One en Montería desde ${startingPriceFor('xbox')}: limpieza interna, pasta térmica de alta conductividad y prueba de temperatura.`,
    h1: 'Mantenimiento de Xbox en Montería',
    lead: 'Xbox Series X, Series S, One X, One S u One original: la desarmo, limpio ventilador y disipador, cambio la pasta térmica y la pruebo con carga antes de entregarla.',
    intro: [
      'La Xbox Series X enfría todo por arriba: un ventilador grande saca el aire caliente por la rejilla superior, y el polvo se acumula en esa rejilla y en la cámara de vapor que enfría el procesador. Por eso su mantenimiento exige desarmarla completa y es el más costoso de la línea Xbox.',
      'La Series S y la familia Xbox One son más sencillas de abrir, pero con los años sufren lo mismo: polvo, pasta térmica seca y un ventilador que trabaja de más.',
    ],
    symptomsTitle: '¿Cuándo necesita mantenimiento su Xbox?',
    symptoms: [
      {
        title: 'El ventilador se oye más que antes',
        text: 'Una Xbox es silenciosa cuando está limpia. Si ahora se escucha desde el sofá, hay polvo adentro.',
      },
      {
        title: 'La rejilla superior quema',
        text: 'Es normal que salga aire tibio, pero si la rejilla está muy caliente, la consola no está disipando bien.',
      },
      {
        title: 'Se reinicia o se apaga sola',
        text: 'Los reinicios durante el juego suelen venir de la temperatura. Una limpieza a tiempo los evita.',
      },
      {
        title: 'Polvo visible en las rejillas',
        text: 'Si se ve polvo por fuera, adentro hay bastante más.',
      },
    ],
    faq: [
      {
        question: '¿Cuánto cuesta el mantenimiento de una Xbox en Montería?',
        answer: `La Xbox Series X cuesta ${price('xbox-series-x-mantenimiento')} COP; la Series S y la One X, ${price('ps4-pro-series-s-mantenimiento')} COP; la Xbox One y la One S, ${price('ps4-xbox-one-mantenimiento')} COP. Todas incluyen desarme, limpieza profunda, pasta térmica nueva y prueba de temperatura, con 30 días de garantía.`,
      },
      {
        question: '¿Por qué cuesta más la Xbox Series X?',
        answer:
          'Porque hay que desarmarla completa, hasta la cámara de vapor que enfría el procesador. Es un trabajo más largo y con más piezas que el de la Series S o la Xbox One.',
      },
      {
        question: '¿Cambian el disco interno de la Xbox Series X o S?',
        answer:
          'No. Para tener más espacio en una Series X o S, la opción es una tarjeta de expansión oficial o un disco externo USB, que usted mismo conecta.',
      },
      {
        question: '¿Pierdo mis juegos o partidas con el mantenimiento?',
        answer:
          'No. El mantenimiento interno no toca el almacenamiento: sus juegos, partidas y cuenta quedan como estaban.',
      },
    ],
  },
  {
    slug: 'nintendo-switch',
    family: 'switch',
    shortName: 'Switch',
    fullName: 'Nintendo Switch',
    covers: 'Nintendo Switch, Switch Lite y Switch OLED',
    metaTitle: 'Mantenimiento de Nintendo Switch en Montería',
    metaDescription: `Mantenimiento de Nintendo Switch, Lite y OLED en Montería desde ${startingPriceFor('switch')} y cambio de joystick de Joy-Con con drift, sin soldadura. Garantía de 30 días.`,
    h1: 'Mantenimiento de Nintendo Switch en Montería',
    lead: 'Joy-Con con drift, ventilador ruidoso o una Switch que se calienta en el dock: limpio la consola por dentro, cambio la pasta térmica del procesador y reemplazo el joystick del Joy-Con sin soldar.',
    intro: [
      'El problema más común de la Switch no está en la consola sino en los Joy-Con: con el uso, el joystick empieza a moverse solo en los juegos, lo que se conoce como drift. El joystick va conectado con un cable plano, sin soldadura, así que se puede reemplazar por uno nuevo.',
      'La consola también necesita limpieza: tiene un ventilador pequeño que saca el calor del procesador NVIDIA Tegra, y cuando se llena de polvo la Switch se calienta más, tanto en el dock como en modo portátil.',
    ],
    symptomsTitle: '¿Cuándo necesita mantenimiento su Switch?',
    symptoms: [
      {
        title: 'El personaje se mueve solo',
        text: 'Es el drift del Joy-Con. Se arregla cambiando el joystick, sin soldar.',
      },
      {
        title: 'Se calienta en el dock',
        text: 'En el dock la Switch trabaja a más velocidad y genera más calor. Con polvo adentro, se nota.',
      },
      {
        title: 'Ventilador ruidoso',
        text: 'Un zumbido que antes no tenía suele ser polvo en el ventilador.',
      },
      {
        title: 'Botones o gatillos que fallan',
        text: 'Muchas piezas de los controles se reemplazan sin soldar. Escríbame y le digo si la suya es una de ellas.',
      },
    ],
    faq: [
      {
        question: '¿Cuánto cuesta arreglar el drift de un Joy-Con?',
        answer: `La mano de obra del cambio de joystick cuesta ${price('cambio-piezas-modulares')} COP y el repuesto se cotiza aparte. Si lo hago junto con el mantenimiento de la consola, el combo ${combo('combo-switch-joycon').name} queda en ${formatCop(combo('combo-switch-joycon').price)} COP.`,
      },
      {
        question: '¿Cuánto cuesta el mantenimiento de una Nintendo Switch?',
        answer: `${price('nintendo-switch-mantenimiento')} COP en Switch, Switch Lite y Switch OLED. Incluye limpieza interna de ventilador y rejillas, pasta térmica nueva en el procesador y prueba de temperatura, con 30 días de garantía.`,
      },
      {
        question: '¿El mantenimiento borra mis juegos?',
        answer:
          'No. El mantenimiento no toca la memoria de la consola ni la tarjeta microSD: sus juegos y partidas quedan como estaban.',
      },
    ],
  },
];

export const CONSOLE_MODEL_SLUGS = consoleModels.map((model) => model.slug);

export const consoleModelPath = (model: ConsoleModel): string =>
  `${CONSOLE_PAGE_PATH}/${model.slug}`;

export const getConsoleModel = (slug: string): ConsoleModel | undefined =>
  consoleModels.find((model) => model.slug === slug);

/** The price list for one console: its services and combos, from the shared catalog. */
export const servicesForModel = (model: ConsoleModel): ConsoleServiceItem[] =>
  consoleServices.filter((item) => item.consoles.includes(model.family));

export const combosForModel = (model: ConsoleModel): ConsoleCombo[] =>
  consoleCombos.filter((item) => item.consoles.includes(model.family));

/** Product photo of the console (not a finished job). */
export const photoForModel = (model: ConsoleModel) =>
  consoleHeroPhotos.find((photo) => photo.label === model.shortName);

export const getConsoleModelWhatsAppUrl = (model: ConsoleModel): string =>
  whatsappUrl(
    `Hola Fernando, vi la página de mantenimiento de ${model.fullName} en ferchotecnico.com y quiero agendar un servicio en Montería.`
  );
