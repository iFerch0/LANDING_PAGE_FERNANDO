import styles from './ContentPage.module.css';

export interface FaqEntry {
  question: string;
  answer: string;
}

/**
 * Questions as native disclosures (readable without JavaScript) plus the
 * FAQPage schema, built from the same list so they never disagree.
 */
export default function ContentFaq({
  id,
  title,
  items,
}: {
  id: string;
  title: string;
  items: FaqEntry[];
}) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <section className={styles.section} aria-labelledby={id}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h2 id={id} className={styles.sectionTitle}>
        {title}
      </h2>
      <div className={styles.faqList}>
        {items.map(({ question, answer }, index) => (
          <details key={question} className={styles.faq} open={index === 0}>
            <summary>{question}</summary>
            <p className={styles.faqAnswer}>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
