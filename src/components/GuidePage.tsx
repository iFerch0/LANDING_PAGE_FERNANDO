import Link from 'next/link';
import ContentBreadcrumb from './ContentBreadcrumb';
import styles from './ContentPage.module.css';
import { SITE_URL } from '@/data/contact';
import { GUIDES_PATH, TOPIC_LABELS, guidePath, guides, type Guide } from '@/data/guides';

const dateFormat = new Intl.DateTimeFormat('es-CO', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function GuideSchema({ guide }: { guide: Guide }) {
  const url = `${SITE_URL}${guidePath(guide)}`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    url,
    mainEntityOfPage: url,
    inLanguage: 'es-CO',
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    image: `${url}/opengraph-image`,
    author: {
      '@type': 'Person',
      name: 'Fernando Rhenals',
      jobTitle: 'Ingeniero de Sistemas',
      url: `${SITE_URL}/sobre-mi`,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }}
    />
  );
}

export default function GuidePage({ guide }: { guide: Guide }) {
  const more = guides.filter((candidate) => candidate.slug !== guide.slug);

  return (
    <article className={styles.page}>
      <GuideSchema guide={guide} />

      <header className={styles.hero}>
        <div className={styles.inner}>
          <ContentBreadcrumb
            crumbs={[
              { name: 'Guías', path: GUIDES_PATH },
              { name: capitalize(guide.shortTitle), path: guidePath(guide) },
            ]}
          />
          <div className={`${styles.heroContent} ${styles.heroGridSingle}`}>
            <p className={styles.eyebrow}>Guía · {TOPIC_LABELS[guide.topic]}</p>
            <h1 className={styles.title}>{guide.title}</h1>
            <p className={styles.articleMeta}>
              Por{' '}
              <Link href="/sobre-mi" className={styles.inlineLink}>
                Fernando Rhenals
              </Link>
              , Ingeniero de Sistemas ·{' '}
              <time dateTime={guide.dateModified}>
                {dateFormat.format(new Date(guide.dateModified))}
              </time>
            </p>
          </div>
        </div>
      </header>

      <div className={styles.container}>
        <div className={styles.article}>
          <div className={styles.summaryBox}>
            <p>{guide.answer}</p>
          </div>

          {guide.sections.map((section) => (
            <section key={section.heading} className={styles.articleSection}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {section.list ? (
                <ul className={styles.checklist}>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className={styles.closing} aria-labelledby="guide-cta">
          <h2 id="guide-cta" className={styles.closingTitle}>
            {guide.cta.title}
          </h2>
          <Link href={guide.cta.href} className={styles.primaryCta}>
            {guide.cta.label}
          </Link>
        </section>

        {more.length > 0 ? (
          <section className={styles.section} aria-labelledby="guide-more">
            <h2 id="guide-more" className={styles.sectionTitle}>
              Otras guías
            </h2>
            <ul className={styles.related}>
              {more.map((other) => (
                <li key={other.slug}>
                  <Link href={guidePath(other)} className={styles.relatedLink}>
                    {other.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  );
}
