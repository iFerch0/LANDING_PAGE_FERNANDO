import Link from 'next/link';
import ContentBreadcrumb from './ContentBreadcrumb';
import ContentFaq from './ContentFaq';
import { WhatsAppIcon } from './Icons';
import styles from './ContentPage.module.css';
import { CONTACT, SITE_URL } from '@/data/contact';
import {
  EMPRESAS_PAGE_PATH,
  SCHOOLS_PAGE_PATH,
  SCHOOLS_PAGE_URL,
  copAmount,
  corporatePlan,
  getSchoolDayWhatsAppUrl,
  schoolDayOffer,
} from '@/data/plans';
import {
  SCHOOL_EXAMPLE_LAB,
  schoolExampleTotal,
  schoolExcludes,
  schoolFaq,
  schoolIncludes,
  schoolSteps,
} from '@/data/schools';
import { guidePath, guidesForTopic } from '@/data/guides';

function SchoolsSchema() {
  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Mantenimiento de Salas de Sistemas para Colegios en Montería',
    serviceType: 'Mantenimiento preventivo de computadores para colegios',
    description: schoolDayOffer.text,
    url: SCHOOLS_PAGE_URL,
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: { '@type': 'City', name: CONTACT.city },
    audience: { '@type': 'EducationalAudience', educationalRole: 'Colegios públicos y privados' },
    offers: {
      '@type': 'Offer',
      price: copAmount(schoolDayOffer.pricePerEquipo),
      priceCurrency: 'COP',
      url: SCHOOLS_PAGE_URL,
      eligibleQuantity: {
        '@type': 'QuantitativeValue',
        minValue: schoolDayOffer.minEquipos,
        unitText: 'equipos',
      },
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: copAmount(schoolDayOffer.pricePerEquipo),
        priceCurrency: 'COP',
        unitText: 'por equipo',
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
    />
  );
}

export default function SchoolsPage() {
  const whatsapp = getSchoolDayWhatsAppUrl();
  const guides = guidesForTopic('empresas');

  return (
    <article className={styles.page}>
      <SchoolsSchema />

      <header className={styles.hero}>
        <div className={styles.inner}>
          <ContentBreadcrumb
            crumbs={[
              { name: 'Empresas y colegios', path: EMPRESAS_PAGE_PATH },
              { name: 'Colegios', path: SCHOOLS_PAGE_PATH },
            ]}
          />
          <div className={`${styles.heroContent} ${styles.heroGridSingle}`}>
            <p className={styles.eyebrow}>Colegios · Montería</p>
            <h1 className={styles.title}>
              Mantenimiento de salas de sistemas para colegios
              <span className={styles.titleAccent}>{schoolDayOffer.pricePerEquipo} por equipo</span>
            </h1>
            <p className={styles.covers}>
              Desde {schoolDayOffer.minEquipos} equipos · colegios públicos y privados
            </p>
            <p className={styles.lead}>
              En las vacaciones de junio o diciembre dejo lista la sala de sistemas de su colegio:
              limpieza interna, pasta térmica, revisión de software y antivirus en cada equipo, con
              un informe por equipo para la rectoría.
            </p>
            <div className={styles.actions}>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryCta}
              >
                <WhatsAppIcon size={18} />
                {schoolDayOffer.ctaLabel}
              </a>
              <a href="#incluye" className={styles.secondaryCta}>
                Qué incluye
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className={styles.container}>
        <section id="incluye" className={styles.section} aria-labelledby="school-includes">
          <h2 id="school-includes" className={styles.sectionTitle}>
            Qué incluye la jornada
          </h2>
          <div className={styles.split}>
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>En cada equipo</h3>
              <ul className={styles.checklist}>
                {schoolIncludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.panel}>
              <h3 className={styles.panelTitle}>No incluye</h3>
              <ul className={`${styles.checklist} ${styles.checklistNo}`}>
                {schoolExcludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="school-steps">
          <h2 id="school-steps" className={styles.sectionTitle}>
            Cómo trabajo con el colegio
          </h2>
          <ol className={`${styles.cards} ${styles.cardsThree}`}>
            {schoolSteps.map((step) => (
              <li key={step.title} className={styles.card}>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="school-budget">
          <div className={styles.sectionHeader}>
            <h2 id="school-budget" className={styles.sectionTitle}>
              Precio y presupuesto
            </h2>
          </div>
          <div className={styles.prose}>
            <p>
              La jornada cuesta <strong>{schoolDayOffer.pricePerEquipo} COP por equipo</strong>,
              desde {schoolDayOffer.minEquipos} equipos, sin costo de desplazamiento dentro del
              perímetro urbano de {CONTACT.city}. Una sala de {SCHOOL_EXAMPLE_LAB} equipos queda en{' '}
              <strong>{schoolExampleTotal} COP</strong>.
            </p>
            <p>
              En los colegios públicos, el mantenimiento debe quedar en el presupuesto del año
              siguiente, que se aprueba antes del 1 de enero. Por eso el mejor momento para pedir la
              cotización es octubre o noviembre. Le entrego una cotización formal, lista para
              comparar según el reglamento de contratación del colegio.
            </p>
            <p>
              ¿Su colegio quiere soporte todo el año y no solo una jornada? Con{' '}
              {corporatePlan.minEquipos} o más equipos armo un plan a medida desde{' '}
              {corporatePlan.floorPerEquipo} COP por equipo al mes.{' '}
              <Link href={EMPRESAS_PAGE_PATH} className={styles.inlineLink}>
                Ver los planes mensuales
              </Link>
              .
            </p>
          </div>
        </section>

        <ContentFaq
          id="school-faq"
          title="Preguntas de rectores y coordinadores"
          items={schoolFaq}
        />

        {guides.length > 0 ? (
          <section className={styles.section} aria-labelledby="school-related">
            <h2 id="school-related" className={styles.sectionTitle}>
              Para leer antes de contratar
            </h2>
            <ul className={styles.related}>
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link href={guidePath(guide)} className={styles.relatedLink}>
                    Guía: {guide.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={EMPRESAS_PAGE_PATH} className={styles.relatedLink}>
                  Planes para empresas
                </Link>
              </li>
            </ul>
          </section>
        ) : null}

        <section className={styles.closing} aria-labelledby="school-closing">
          <div>
            <h2 id="school-closing" className={styles.closingTitle}>
              ¿Cuántos equipos tiene la sala de su colegio?
            </h2>
            <p className={styles.closingText}>
              Escríbame y le preparo la cotización. Le respondo yo mismo.
            </p>
          </div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryCta}
          >
            <WhatsAppIcon size={18} />
            {schoolDayOffer.ctaLabel}
          </a>
        </section>
      </div>
    </article>
  );
}
