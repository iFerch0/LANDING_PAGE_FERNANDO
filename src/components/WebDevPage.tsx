import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircleIcon, CodeIcon, GlobeIcon, LayoutIcon, WhatsAppIcon } from './Icons';
import PointerTracker from './PointerTracker';
import RotatingWord from './RotatingWord';
import TechStack from './TechStack';
import styles from './WebDevPage.module.css';
import { LINKEDIN_URL } from '@/data/contact';
import { formatCop } from '@/data/cop';
import {
  WEB_DELIVERY_NOTE,
  WEB_FREE_MOCKUP,
  WEB_MOCKUP_WHATSAPP_URL,
  WEB_PAYMENT_TERMS,
  WEB_GENERAL_WHATSAPP_URL,
  WEB_PLAN_DISCOUNT_PERCENT,
  WEB_PRESENCE_WHATSAPP_URL,
  WEB_RECURRING_COSTS_NOTE,
  WEB_STARTING_PRICE,
  getWebPackageWhatsAppUrl,
  webFaq,
  webMaintenance,
  webPackages,
  webPresencePack,
  webProcessSteps,
  webProjects,
} from '@/data/webServices';

/** Words that rotate in the headline: what a local business wants from its page. */
const HERO_WORDS = ['clientes', 'pedidos', 'citas', 'ventas'];

export default function WebDevPage() {
  return (
    <article className={styles.page}>
      {/* ── HERO ── */}
      <section id="web-hero" className={styles.heroSection} aria-labelledby="web-hero-title">
        <PointerTracker targetId="web-hero" />
        {/* Mouse light: brightens the grid around the cursor */}
        <div className={styles.heroSpotlight} aria-hidden="true" />
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href="/" className={styles.breadcrumbLink}>
                  Inicio
                </Link>
              </li>
              <li aria-current="page" className={styles.breadcrumbCurrent}>
                Desarrollo web
              </li>
            </ol>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <p className={styles.statusPill}>
                <span className={styles.statusDot} aria-hidden="true" />
                Recibiendo proyectos · Montería
              </p>
              <h1 id="web-hero-title" className={styles.title}>
                Páginas web que le traen <RotatingWord words={HERO_WORDS} />{' '}
                <span className={styles.titleMuted}>por WhatsApp</span>
              </h1>
              <p className={styles.lead}>
                Rápidas en celular, con su ubicación en Google Maps y un botón para que le escriban.
                Antes de pagar le muestro un boceto gratis de su página.
              </p>

              <ul className={styles.serviceChips} aria-label="Qué hago">
                <li className={styles.serviceChip}>
                  <span aria-hidden="true">
                    <GlobeIcon size={16} />
                  </span>
                  Páginas para negocios
                </li>
                <li className={styles.serviceChip}>
                  <span aria-hidden="true">
                    <LayoutIcon size={16} />
                  </span>
                  Tiendas en línea
                </li>
                <li className={styles.serviceChip}>
                  <span aria-hidden="true">
                    <CodeIcon size={16} />
                  </span>
                  Sistemas a la medida
                </li>
              </ul>

              <div className={styles.heroActions}>
                <a
                  href={WEB_MOCKUP_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryCta}
                >
                  <WhatsAppIcon size={18} />
                  Pedir mi boceto gratis
                </a>
                <a href="#precios" className={styles.secondaryCta}>
                  Ver precios
                </a>
              </div>

              <dl className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <dt>Precio fijo</dt>
                  <dd>
                    <span className={styles.heroStatSmall}>desde</span> {WEB_STARTING_PRICE}
                  </dd>
                </div>
                <div className={styles.heroStat}>
                  <dt>{WEB_FREE_MOCKUP}</dt>
                  <dd>Gratis</dd>
                </div>
                <div className={styles.heroStat}>
                  <dt>{WEB_PAYMENT_TERMS.short}</dt>
                  <dd>50/50</dd>
                </div>
              </dl>
            </div>

            <figure className={styles.showcase}>
              <div className={styles.showcaseGlow} aria-hidden="true" />
              <div className={styles.browser}>
                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.browserDot} />
                  <span className={styles.browserDot} />
                  <span className={styles.browserDot} />
                  <span className={styles.browserUrl}>ruta11.org</span>
                </div>
                <div className={styles.browserScreen}>
                  <Image
                    src="/img/web/ruta11.webp"
                    alt="Página de inicio de ruta11.org en computador, sitio de la Fundación Ruta 11"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className={styles.browserImage}
                  />
                </div>
              </div>
              <div className={styles.phone}>
                <div className={styles.phoneScreen}>
                  <Image
                    src="/img/web/ruta11-celular.webp"
                    alt="La misma página de ruta11.org en celular"
                    fill
                    sizes="140px"
                    className={styles.browserImage}
                  />
                </div>
              </div>
              <a
                href="https://ruta11.org"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveChip}
              >
                <span className={styles.statusDot} aria-hidden="true" />
                En línea · Véalo en vivo →
              </a>
              <figcaption className={styles.showcaseCaption}>
                Sitio de la Fundación Ruta 11, con panel para que ellos mismos lo actualicen.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        {/* ── TECNOLOGÍAS: credibility right after the hero ── */}
        <TechStack />

        {/* ── PRECIOS ── */}
        <section id="precios" className={styles.block} aria-labelledby="web-prices-title">
          <header className={styles.blockHeader}>
            <p className={styles.eyebrow}>Paquetes</p>
            <h2 id="web-prices-title" className={styles.subtitle}>
              Precios claros, sin sorpresas
            </h2>
            <p className={styles.blockLead}>
              Son precios desde: le confirmo el valor final y el tiempo de entrega por WhatsApp
              antes de empezar. {WEB_DELIVERY_NOTE}
            </p>
          </header>

          <div className={styles.packagesGrid}>
            {webPackages.map((item) => (
              <article
                key={item.id}
                className={`${styles.packageCard} ${item.featured ? styles.packageFeatured : ''}`}
              >
                {item.featured ? <span className={styles.badge}>Más pedido</span> : null}
                <h3 className={styles.packageName}>{item.name}</h3>
                <p className={styles.packageSummary}>{item.summary}</p>
                <p className={styles.priceRow}>
                  <span className={styles.priceFrom}>Desde</span>
                  <span className={styles.price}>{formatCop(item.price)}</span>
                </p>
                <ul className={styles.checkList}>
                  {item.includes.map((line) => (
                    <li key={line}>
                      <CheckCircleIcon size={14} className={styles.checkIcon} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.delivery}>Entrega estimada: {item.delivery}</p>
                <a
                  href={getWebPackageWhatsAppUrl(item)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={item.featured ? styles.primaryCta : styles.cta}
                >
                  <WhatsAppIcon size={16} />
                  Cotizar este paquete
                </a>
              </article>
            ))}
          </div>

          <p className={styles.recurringNote} role="note">
            {WEB_RECURRING_COSTS_NOTE}
          </p>

          <div className={styles.extrasGrid}>
            <article className={styles.extraCard}>
              <div>
                <h3 className={styles.extraTitle}>
                  {webPresencePack.name}{' '}
                  <span className={styles.extraPrice}>{formatCop(webPresencePack.price)}</span>
                </h3>
                <p className={styles.extraNote}>Si todavía no necesita página, empiece por aquí.</p>
                <ul className={styles.checkList}>
                  {webPresencePack.includes.map((line) => (
                    <li key={line}>
                      <CheckCircleIcon size={14} className={styles.checkIcon} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={WEB_PRESENCE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cta}
              >
                <WhatsAppIcon size={16} />
                Lo quiero
              </a>
            </article>

            <article className={styles.extraCard}>
              <div>
                <h3 className={styles.extraTitle}>
                  {webMaintenance.name}{' '}
                  <span className={styles.extraPrice}>
                    {formatCop(webMaintenance.monthlyPrice)}/mes
                  </span>
                </h3>
                <p className={styles.extraNote}>Para que su página siga en línea y al día.</p>
                <ul className={styles.checkList}>
                  {webMaintenance.includes.map((line) => (
                    <li key={line}>
                      <CheckCircleIcon size={14} className={styles.checkIcon} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className={styles.discount}>
                ¿Su negocio tiene un{' '}
                <Link href="/#planes" className={styles.inlineLink}>
                  plan de mantenimiento
                </Link>{' '}
                conmigo? Tiene <strong>{WEB_PLAN_DISCOUNT_PERCENT} % de descuento</strong> en
                cualquier paquete.
              </p>
            </article>
          </div>
        </section>

        {/* ── EXPERIENCIA ── */}
        <section id="experiencia" className={styles.block} aria-labelledby="web-projects-title">
          <header className={styles.blockHeader}>
            <p className={styles.eyebrow}>Experiencia</p>
            <h2 id="web-projects-title" className={styles.subtitle}>
              Proyectos en los que he trabajado
            </h2>
            <p className={styles.blockLead}>
              Además de páginas para negocios, he trabajado como desarrollador en plataformas de
              empresas grandes. Puede verificarlo en{' '}
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.inlineLink}
              >
                mi perfil de LinkedIn
              </a>
              .
            </p>
          </header>

          <ul className={styles.projectsList}>
            {webProjects.map((project) => (
              <li key={project.name} className={styles.projectItem}>
                <div className={styles.projectHead}>
                  <h3 className={styles.projectName}>{project.name}</h3>
                  <span className={styles.projectClient}>{project.client}</span>
                </div>
                <p className={styles.projectRole}>{project.role}</p>
                <p className={styles.projectDesc}>{project.description}</p>
                <ul className={styles.tags} aria-label="Tecnologías">
                  {project.tags.map((tag) => (
                    <li key={tag} className={styles.tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        {/* ── CÓMO TRABAJO ── */}
        <section className={styles.block} aria-labelledby="web-process-title">
          <header className={styles.blockHeader}>
            <p className={styles.eyebrow}>Cómo trabajo</p>
            <h2 id="web-process-title" className={styles.subtitle}>
              De la idea a su página en cuatro pasos
            </h2>
          </header>
          <ol className={styles.steps}>
            {webProcessSteps.map((item) => (
              <li key={item.step} className={styles.step}>
                <span className={styles.stepNum}>{item.step}</span>
                <h3 className={styles.stepTitle}>{item.title}</h3>
                <p className={styles.stepDesc}>{item.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── FAQ ── */}
        <section className={styles.block} aria-labelledby="web-faq-title">
          <header className={styles.blockHeader}>
            <h2 id="web-faq-title" className={styles.subtitle}>
              Preguntas frecuentes
            </h2>
          </header>
          <div className={styles.faqList}>
            {webFaq.map((item, index) => (
              <details key={item.question} className={styles.faqItem} open={index === 0}>
                <summary className={styles.faqQuestion}>{item.question}</summary>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className={styles.finalCta} aria-labelledby="web-final-title">
          <h2 id="web-final-title" className={styles.subtitle}>
            ¿Listo para que lo encuentren en internet?
          </h2>
          <p className={styles.blockLead}>
            Escríbame, me cuenta qué necesita y le digo cuánto cuesta y cuánto se demora.
          </p>
          <a
            href={WEB_GENERAL_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryCta}
          >
            <WhatsAppIcon size={18} />
            Escríbame por WhatsApp
          </a>
        </section>
      </div>
    </article>
  );
}
