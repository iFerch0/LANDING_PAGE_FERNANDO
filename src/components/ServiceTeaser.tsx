import React from 'react';
import Link from 'next/link';
import styles from './ServiceTeaser.module.css';

export interface ServiceTeaserItem {
  label: string;
  value: string;
}

interface ServiceTeaserProps {
  /** Anchor id, so the navbar and old links can still land here. */
  id: string;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  items: ServiceTeaserItem[];
  href: string;
  ctaLabel: string;
  /** Background, to keep the home page's base/alt rhythm. */
  tone: 'base' | 'alt';
}

/**
 * Home-page strip for a service that has its own page. It names the offer,
 * shows a few real prices and links out, so the home page stays about repairs.
 */
export default function ServiceTeaser({
  id,
  icon,
  eyebrow,
  title,
  description,
  items,
  href,
  ctaLabel,
  tone,
}: ServiceTeaserProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      className={`${styles.section} ${tone === 'alt' ? styles.toneAlt : styles.toneBase}`}
      aria-labelledby={titleId}
    >
      <div className={styles.container}>
        <div className={styles.banner} data-reveal="up">
          <span className={styles.icon} aria-hidden="true">
            {icon}
          </span>
          <div className={styles.text}>
            <p className={styles.eyebrow}>{eyebrow}</p>
            <h2 id={titleId} className={styles.title}>
              {title}
            </h2>
            <p className={styles.desc}>{description}</p>
            <ul className={styles.packages}>
              {items.map((item) => (
                <li key={item.label}>
                  {item.label} <strong>{item.value}</strong>
                </li>
              ))}
            </ul>
          </div>
          <Link href={href} className={styles.cta}>
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
