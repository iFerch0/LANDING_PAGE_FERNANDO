import Image from 'next/image';
import Link from 'next/link';
import ContentBreadcrumb from './ContentBreadcrumb';
import ContentFaq from './ContentFaq';
import ServiceTicket from './ServiceTicket';
import { WhatsAppIcon } from './Icons';
import styles from './ContentPage.module.css';
import { CONTACT, SITE_URL } from '@/data/contact';
import {
  CONSOLE_PAGE_PATH,
  consoleProcessSteps,
  consoleScopeSplit,
  getConsoleComboWhatsAppUrl,
  getConsoleItemWhatsAppUrl,
  parseCop,
} from '@/data/consoles';
import {
  combosForModel,
  consoleModelPath,
  consoleModels,
  getConsoleModelWhatsAppUrl,
  photoForModel,
  servicesForModel,
  startingPriceFor,
  type ConsoleModel,
} from '@/data/consoleModels';
import { guidesForTopic, guidePath } from '@/data/guides';

/** Service schema for one console: only the prices that apply to it. */
function ConsoleModelSchema({ model }: { model: ConsoleModel }) {
  const url = `${SITE_URL}${consoleModelPath(model)}`;
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Mantenimiento de ${model.fullName} en Montería`,
    serviceType: `Mantenimiento de ${model.fullName}`,
    description: model.metaDescription,
    url,
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: { '@type': 'City', name: CONTACT.city },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Precios de mantenimiento de ${model.fullName}`,
      itemListElement: [
        ...servicesForModel(model).map((item) => ({
          '@type': 'Offer',
          price: String(parseCop(item.price)),
          priceCurrency: 'COP',
          url,
          itemOffered: { '@type': 'Service', name: item.name, description: item.summary },
        })),
        ...combosForModel(model).map((combo) => ({
          '@type': 'Offer',
          price: String(combo.price),
          priceCurrency: 'COP',
          url,
          itemOffered: {
            '@type': 'Service',
            name: `Combo ${combo.name}`,
            description: combo.includes.join(' + '),
          },
        })),
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
    />
  );
}

export default function ConsoleModelPage({ model }: { model: ConsoleModel }) {
  const photo = photoForModel(model);
  const services = servicesForModel(model);
  const combos = combosForModel(model);
  const others = consoleModels.filter((candidate) => candidate.slug !== model.slug);
  const guides = guidesForTopic('consolas');
  const whatsapp = getConsoleModelWhatsAppUrl(model);

  return (
    <article className={styles.page}>
      <ConsoleModelSchema model={model} />

      <header className={styles.hero}>
        <div className={styles.inner}>
          <ContentBreadcrumb
            crumbs={[
              { name: 'Consolas', path: CONSOLE_PAGE_PATH },
              { name: model.shortName, path: consoleModelPath(model) },
            ]}
          />
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.eyebrow}>Mantenimiento de consolas · Montería</p>
              <h1 className={styles.title}>
                {model.h1}
                <span className={styles.titleAccent}>desde {startingPriceFor(model.family)}</span>
              </h1>
              <p className={styles.covers}>{model.covers}</p>
              <p className={styles.lead}>{model.lead}</p>
              <div className={styles.actions}>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryCta}
                >
                  <WhatsAppIcon size={18} />
                  Agendar por WhatsApp
                </a>
                <a href="#precios" className={styles.secondaryCta}>
                  Ver precios
                </a>
              </div>
            </div>
            {photo ? (
              <figure className={styles.photo}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(max-width: 860px) 360px, 440px"
                  className={styles.photoImage}
                />
                <span className={styles.photoLabel}>{model.shortName}</span>
              </figure>
            ) : null}
          </div>
        </div>
      </header>

      <div className={styles.container}>
        <section className={styles.section} aria-labelledby="console-intro">
          <h2 id="console-intro" className={styles.sectionTitle}>
            Lo que necesita saber de su {model.shortName}
          </h2>
          <div className={styles.prose}>
            {model.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="console-symptoms">
          <h2 id="console-symptoms" className={styles.sectionTitle}>
            {model.symptomsTitle}
          </h2>
          <ul className={styles.cards}>
            {model.symptoms.map((symptom) => (
              <li key={symptom.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{symptom.title}</h3>
                <p className={styles.cardText}>{symptom.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="precios" className={styles.section} aria-labelledby="console-prices">
          <div className={styles.sectionHeader}>
            <h2 id="console-prices" className={styles.sectionTitle}>
              Precios para {model.shortName} en Montería
            </h2>
            <p className={styles.sectionLead}>
              Precio fijo antes de abrir la consola. Garantía de 30 días y fotos del antes y
              después.
            </p>
          </div>
          <ul className={styles.priceList}>
            {services.map((item) => (
              <li key={item.id} className={styles.priceRow}>
                <div>
                  <h3 className={styles.priceName}>{item.name}</h3>
                  <p className={styles.priceSummary}>{item.summary}</p>
                  {item.note ? <p className={styles.priceNote}>{item.note}</p> : null}
                </div>
                <p className={styles.priceAmount}>
                  {item.price}
                  <small>COP{item.priceNote ? ` · ${item.priceNote}` : ''}</small>
                </p>
                <a
                  href={getConsoleItemWhatsAppUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.rowCta}
                >
                  <WhatsAppIcon size={14} />
                  Agendar
                </a>
              </li>
            ))}
          </ul>
        </section>

        {combos.length > 0 ? (
          <section className={styles.section} aria-labelledby="console-combos">
            <div className={styles.sectionHeader}>
              <h2 id="console-combos" className={styles.sectionTitle}>
                Combo para {model.shortName}
              </h2>
              <p className={styles.sectionLead}>
                Si la consola ya está abierta, el segundo servicio sale mucho más barato.
              </p>
            </div>
            <div className={styles.combos}>
              {combos.map((combo, index) => (
                <ServiceTicket
                  key={combo.id}
                  number={`CO-${String(index + 1).padStart(2, '0')}`}
                  title={combo.name}
                  items={combo.includes}
                  regularPrice={combo.regularPrice}
                  price={combo.price}
                  savings={combo.savings}
                  ctaHref={getConsoleComboWhatsAppUrl(combo)}
                  ctaLabel="Pedir este combo"
                  featured={combo.featured}
                  note="Garantía de 30 días"
                />
              ))}
            </div>
          </section>
        ) : null}

        <section className={styles.section} aria-labelledby="console-process">
          <h2 id="console-process" className={styles.sectionTitle}>
            Cómo funciona
          </h2>
          <ol className={`${styles.cards} ${styles.cardsThree}`}>
            {consoleProcessSteps.map((step) => (
              <li key={step.step} className={styles.card}>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <ContentFaq
          id="console-faq"
          title={`Preguntas sobre el mantenimiento de ${model.fullName}`}
          items={model.faq}
        />

        <section className={styles.section} aria-labelledby="console-scope">
          <h2 id="console-scope" className={styles.sectionTitle}>
            {consoleScopeSplit.excludedTitle}
          </h2>
          <ul className={`${styles.checklist} ${styles.checklistNo}`}>
            {consoleScopeSplit.excluded.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="console-related">
          <h2 id="console-related" className={styles.sectionTitle}>
            ¿Tiene otra consola?
          </h2>
          <ul className={styles.related}>
            {others.map((other) => (
              <li key={other.slug}>
                <Link href={consoleModelPath(other)} className={styles.relatedLink}>
                  Mantenimiento de {other.fullName}
                </Link>
              </li>
            ))}
            <li>
              <Link href={CONSOLE_PAGE_PATH} className={styles.relatedLink}>
                Todas las consolas y precios
              </Link>
            </li>
            {guides.map((guide) => (
              <li key={guide.slug}>
                <Link href={guidePath(guide)} className={styles.relatedLink}>
                  Guía: {guide.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.closing} aria-labelledby="console-closing">
          <div>
            <h2 id="console-closing" className={styles.closingTitle}>
              ¿Agendamos el mantenimiento de su {model.shortName}?
            </h2>
            <p className={styles.closingText}>
              Taller en {CONTACT.city} o recogida a domicilio. Le respondo yo mismo.
            </p>
          </div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryCta}
          >
            <WhatsAppIcon size={18} />
            Escribir por WhatsApp
          </a>
        </section>
      </div>
    </article>
  );
}
