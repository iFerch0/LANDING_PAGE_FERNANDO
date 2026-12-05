import React from 'react';
import styles from './TechStack.module.css';
import { techRows, type TechLogo } from '@/data/techStack';

/** Brand colors too dark to read on the dark page (Next.js, Prisma) turn white on hover. */
function hoverColor(hex: string): string {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance < 0.25 ? '#ffffff' : `#${hex}`;
}

function LogoList({ items, hidden }: { items: TechLogo[]; hidden?: boolean }) {
  return (
    <ul className={styles.list} aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li
          key={item.slug}
          className={styles.logo}
          style={{ '--brand': hoverColor(item.hex) } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d={item.d} fill="currentColor" />
          </svg>
          <span>{item.name}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * Two rows of logos flowing in opposite directions, each with a fixed label.
 * The list is rendered three times so the loop never shows an empty gap, even
 * when one copy is narrower than the screen; screen readers read it once.
 * With reduced motion the rows stop and wrap instead.
 */
export default function TechStack() {
  return (
    <section className={styles.section} aria-labelledby="tech-title">
      <header className={styles.header}>
        <p className={styles.eyebrow}>Tecnologías</p>
        <h2 id="tech-title" className={styles.title}>
          Las herramientas de las plataformas grandes, <span>para su negocio</span>
        </h2>
        <p className={styles.lead}>
          Uso lo mismo que usé en plataformas de Farmatodo y de telemedicina. Para usted significa
          una página rápida, segura y fácil de mantener.
        </p>
      </header>

      <div className={styles.rows}>
        {techRows.map((row, index) => (
          <div key={row.label} className={styles.row}>
            <span className={styles.rowLabel}>{row.label}</span>
            <div className={styles.viewport}>
              <div className={`${styles.track} ${index % 2 ? styles.reverse : ''}`}>
                <LogoList items={row.items} />
                <LogoList items={row.items} hidden />
                <LogoList items={row.items} hidden />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
