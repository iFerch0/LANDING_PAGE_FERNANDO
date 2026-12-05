import Link from 'next/link';
import ContentBreadcrumb from './ContentBreadcrumb';
import styles from './ContentPage.module.css';
import { GUIDES_PATH, TOPIC_LABELS, guidePath, guides } from '@/data/guides';

export default function GuidesIndex() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.inner}>
          <ContentBreadcrumb crumbs={[{ name: 'Guías', path: GUIDES_PATH }]} />
          <div className={`${styles.heroContent} ${styles.heroGridSingle}`}>
            <p className={styles.eyebrow}>Guías</p>
            <h1 className={styles.title}>Respuestas antes de contratar</h1>
            <p className={styles.lead}>
              Lo que me preguntan a diario sobre consolas, computadores para empresas y colegios, y
              páginas web, respondido con precios reales de Montería.
            </p>
          </div>
        </div>
      </header>

      <div className={styles.container}>
        <ul className={styles.guideList}>
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link href={guidePath(guide)} className={styles.guideCard}>
                <span className={styles.guideTag}>{TOPIC_LABELS[guide.topic]}</span>
                <h2 className={styles.cardTitle}>{guide.title}</h2>
                <p className={styles.cardText}>{guide.metaDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
