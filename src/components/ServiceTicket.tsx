import React from 'react';
import { WhatsAppIcon } from './Icons';
import styles from './ServiceTicket.module.css';
import { formatCop } from '@/data/cop';

export interface ServiceTicketProps {
  /** Order number printed on the ticket, e.g. "PC-01". */
  number: string;
  title: string;
  items: string[];
  /** Both services bought separately, in COP. */
  regularPrice: number;
  price: number;
  savings: number;
  ctaHref: string;
  ctaLabel: string;
  featured?: boolean;
  /** Small line under the totals, e.g. the warranty. */
  note?: string;
}

/**
 * A combo drawn as a workshop service order: order number, items, a perforated
 * tear line, the separate total struck out, the combo total and a rubber-stamp
 * saving. It is the site's own visual language, taken from the repair counter
 * instead of a generic pricing card.
 */
export default function ServiceTicket({
  number,
  title,
  items,
  regularPrice,
  price,
  savings,
  ctaHref,
  ctaLabel,
  featured,
  note,
}: ServiceTicketProps) {
  return (
    <article className={`${styles.ticket} ${featured ? styles.featured : ''}`}>
      <header className={styles.head}>
        <span className={styles.kind}>Orden de servicio</span>
        <span className={styles.number}>N.º {number}</span>
      </header>

      {featured ? <span className={styles.flag}>Más pedido</span> : null}

      <h3 className={styles.title}>{title}</h3>

      <ul className={styles.items}>
        {items.map((item) => (
          <li key={item}>
            <span className={styles.qty} aria-hidden="true">
              1×
            </span>
            {item}
          </li>
        ))}
      </ul>

      <div className={styles.tear} aria-hidden="true" />

      <dl className={styles.totals}>
        <div className={styles.row}>
          <dt>Por separado</dt>
          <dd>
            <s>{formatCop(regularPrice)}</s>
          </dd>
        </div>
        <div className={`${styles.row} ${styles.total}`}>
          <dt>Total combo</dt>
          <dd>{formatCop(price)}</dd>
        </div>
      </dl>

      <span className={styles.stamp}>Ahorra {formatCop(savings)}</span>

      {note ? <p className={styles.note}>{note}</p> : null}

      <a href={ctaHref} target="_blank" rel="noopener noreferrer" className={styles.cta}>
        <WhatsAppIcon size={16} />
        {ctaLabel}
      </a>
    </article>
  );
}
