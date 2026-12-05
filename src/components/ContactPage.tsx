import React from 'react';
import Link from 'next/link';
import { ClockIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons';
import styles from './ContactPage.module.css';
import { CONTACT, whatsappUrl } from '@/data/contact';
import { businessHours } from '@/data/footer';

const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${CONTACT.latitude},${CONTACT.longitude}`;
/** Embedded map: no API key needed; it loads only when scrolled near (loading="lazy"). */
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${CONTACT.latitude},${CONTACT.longitude}&z=17&hl=es&output=embed`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${CONTACT.latitude},${CONTACT.longitude}`;
const WAZE_URL = `https://www.waze.com/ul?ll=${CONTACT.latitude},${CONTACT.longitude}&navigate=yes`;

/**
 * /contacto header: every way to reach Fernando in plain text (phone, address,
 * email, hours), as people and Google expect, before the form below it.
 */
export default function ContactPage() {
  return (
    <section className={styles.hero} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
          <ol className={styles.breadcrumbList}>
            <li>
              <Link href="/" className={styles.breadcrumbLink}>
                Inicio
              </Link>
            </li>
            <li aria-current="page" className={styles.breadcrumbCurrent}>
              Contacto
            </li>
          </ol>
        </nav>

        <p className={styles.eyebrow}>Contacto</p>
        <h1 id="contact-title" className={styles.title}>
          Contacto: técnico de computadores <span>en Montería</span>
        </h1>
        <p className={styles.lead}>
          La forma más rápida es WhatsApp: le respondo yo mismo. También puede llamarme o traer su
          equipo al taller en el horario de atención.
        </p>

        <ul className={styles.cards}>
          <li className={`${styles.card} ${styles.cardPrimary}`}>
            <span className={styles.cardIcon} aria-hidden="true">
              <WhatsAppIcon size={22} />
            </span>
            <h2 className={styles.cardTitle}>WhatsApp</h2>
            <p className={styles.cardText}>{CONTACT.phoneDisplay}</p>
            <a
              href={whatsappUrl('Hola Fernando, necesito ayuda con mi equipo.')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryCta}
            >
              Escribir por WhatsApp
            </a>
          </li>

          <li className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <PhoneIcon size={22} />
            </span>
            <h2 className={styles.cardTitle}>Teléfono</h2>
            <p className={styles.cardText}>{CONTACT.phoneDisplay}</p>
            <a href={`tel:${CONTACT.phone}`} className={styles.cta}>
              Llamar ahora
            </a>
          </li>

          <li className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <MapPinIcon size={22} />
            </span>
            <h2 className={styles.cardTitle}>Taller</h2>
            <address className={styles.cardText}>{CONTACT.addressFull}</address>
            <div className={styles.linkRow}>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={styles.cta}>
                Google Maps
              </a>
              <a href={WAZE_URL} target="_blank" rel="noopener noreferrer" className={styles.cta}>
                Waze
              </a>
            </div>
          </li>

          <li className={styles.card}>
            <span className={styles.cardIcon} aria-hidden="true">
              <ClockIcon size={22} />
            </span>
            <h2 className={styles.cardTitle}>Horario</h2>
            <dl className={styles.hours}>
              {businessHours.map((row) => (
                <div key={row.day} className={styles.hoursRow}>
                  <dt>{row.day}</dt>
                  <dd>{row.hours}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.cardNote}>
              Correo:{' '}
              <a href={`mailto:${CONTACT.email}`} className={styles.inlineLink}>
                {CONTACT.email}
              </a>
            </p>
          </li>
        </ul>

        {/* Workshop location */}
        <figure className={styles.map}>
          <iframe
            src={MAP_EMBED_URL}
            title="Ubicación del taller en Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className={styles.mapFrame}
          />
          <figcaption className={styles.mapCaption}>
            <span>
              <strong>Taller:</strong> {CONTACT.addressFull}
            </span>
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cta}
            >
              Cómo llegar
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
