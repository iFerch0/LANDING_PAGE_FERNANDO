import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WhatsAppIcon } from './Icons';
import styles from './AboutPage.module.css';
import { whatsappUrl } from '@/data/contact';
import { aboutStory, values } from '@/data/about';
import { SERVICE_LINKS, absoluteHref } from '@/data/siteNav';

/** Full "Sobre mí" page; the home page keeps a short version that links here. */
export default function AboutPage() {
  return (
    <article className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.inner}>
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href="/" className={styles.breadcrumbLink}>
                  Inicio
                </Link>
              </li>
              <li aria-current="page" className={styles.breadcrumbCurrent}>
                Sobre mí
              </li>
            </ol>
          </nav>

          <div className={styles.grid}>
            <div className={styles.photos}>
              <div className={styles.photo}>
                <Image
                  src="/img/sobre-mi.webp"
                  alt="Fernando Rhenals, Ingeniero de Sistemas en Montería"
                  width={480}
                  height={640}
                  priority
                  className={styles.photoImg}
                />
              </div>
              {/* A real delivery: Fernando with one of his builds */}
              <figure className={styles.secondPhoto}>
                <Image
                  src="/img/hero/fernando.webp"
                  alt="Fernando Rhenals junto a un PC armado por él, encendido junto a su monitor"
                  width={1600}
                  height={901}
                  sizes="(max-width: 900px) 100vw, 420px"
                  className={styles.photoImg}
                />
                <figcaption>Con uno de mis armados, entregado en 2023.</figcaption>
              </figure>
            </div>

            <div className={styles.content}>
              <p className={styles.eyebrow}>Sobre mí</p>
              <h1 id="about-title" className={styles.title}>
                Fernando Rhenals, <span>Ingeniero de Sistemas</span> en Montería
              </h1>
              <div className={styles.story}>
                {aboutStory.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <a
                href={whatsappUrl('Hola Fernando, vi su página y quiero hablar con usted.')}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryCta}
              >
                <WhatsAppIcon size={18} />
                Escríbame por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        <section className={styles.block} aria-labelledby="about-values">
          <h2 id="about-values" className={styles.subtitle}>
            Cómo trabajo
          </h2>
          <ol className={styles.values}>
            {values.map((value, index) => (
              <li key={value.title} className={styles.value}>
                <span className={styles.valueNum}>{String(index + 1).padStart(2, '0')}</span>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDesc}>{value.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="about-services">
          <h2 id="about-services" className={styles.subtitle}>
            En qué le puedo ayudar
          </h2>
          <ul className={styles.services}>
            {SERVICE_LINKS.map((link) => (
              <li key={link.id}>
                <Link href={absoluteHref(link.href)} className={styles.serviceCard}>
                  {link.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
