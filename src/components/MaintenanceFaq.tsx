import styles from './MaintenanceFaq.module.css';
import { maintenanceFaq } from '@/data/faq';

/**
 * Visible answers plus their FAQPage schema.
 *
 * Search engines and AI assistants quote self-contained sentences far more
 * reliably than scattered table cells, so each answer repeats the subject, the
 * amount and the city. Both the list and the schema read the same array.
 */
export default function MaintenanceFaq() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: maintenanceFaq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  };

  return (
    <section id="preguntas" className={styles.faq} aria-labelledby="faq-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <details className={styles.details}>
        <summary className={styles.summary}>
          <span className={styles.summaryMain}>
            <h2 id="faq-title" className={styles.title}>
              Preguntas frecuentes sobre los planes
            </h2>
            <span className={styles.summarySub}>
              Consulte respuestas sobre pagos, cobertura en Montería, auditoría y permanencia
            </span>
          </span>
          <span className={styles.hint}>Ver las {maintenanceFaq.length} preguntas</span>
        </summary>

        <dl className={styles.list}>
          {maintenanceFaq.map(({ question, answer }) => (
            <div key={question} className={styles.item}>
              <dt className={styles.question}>{question}</dt>
              <dd className={styles.answer}>{answer}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
}
