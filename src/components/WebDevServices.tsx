import React from 'react';
import Link from 'next/link';
import { CodeIcon } from './Icons';
import styles from './WebDevServices.module.css';
import { formatCop } from '@/data/cop';
import { WEB_PAGE_PATH, WEB_STARTING_PRICE, webPackages } from '@/data/webServices';

/**
 * Home-page teaser. The full offer lives on /desarrollo-web, so visitors who
 * came for a computer repair are not pulled into a different service here.
 */
const WebDevServices: React.FC = () => {
  return (
    <section id="desarrollo-web" className={styles.section} aria-labelledby="webdev-title">
      <div className={styles.container}>
        <div className={styles.banner} data-reveal="up">
          <span className={styles.icon} aria-hidden="true">
            <CodeIcon size={26} />
          </span>
          <div className={styles.text}>
            <p className={styles.eyebrow}>¿Tiene un negocio?</p>
            <h2 id="webdev-title" className={styles.title}>
              También hago páginas web, desde {WEB_STARTING_PRICE}
            </h2>
            <p className={styles.desc}>
              Páginas rápidas en celular, con WhatsApp y Google Maps. Le muestro un boceto gratis
              antes de pagar.
            </p>
            <ul className={styles.packages}>
              {webPackages.map((item) => (
                <li key={item.id}>
                  {item.name} <strong>{formatCop(item.price)}</strong>
                </li>
              ))}
            </ul>
          </div>
          <Link href={WEB_PAGE_PATH} className={styles.cta}>
            Ver paquetes y precios →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WebDevServices;
