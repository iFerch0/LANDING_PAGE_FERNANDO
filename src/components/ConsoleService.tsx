'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  CameraIcon,
  CheckCircleIcon,
  ChevronDown,
  ClockIcon,
  CloseIcon,
  CpuIcon,
  GamepadIcon,
  MapPinIcon,
  MessageIcon,
  ShieldCheckIcon,
  WhatsAppIcon,
  ZapIcon,
} from './Icons';
import ClickBurst from './ClickBurst';
import PointerTracker from './PointerTracker';
import styles from './ConsoleService.module.css';
import { whatsappUrl } from '@/data/contact';
import { businessHours } from '@/data/footer';
import {
  CONSOLE_ADD_ON_PRICE,
  CONSOLE_FILTERS,
  CONSOLE_GAMES_WHATSAPP_URL,
  CONSOLE_SECTION,
  consoleCombos,
  consoleConditions,
  consoleFaq,
  consoleHeroPhotos,
  consoleProcessSteps,
  consoleScopeSplit,
  consoleServices,
  consoleWorkGallery,
  featuredConsoleCombo,
  formatCop,
  getConsoleComboWhatsAppUrl,
  getConsoleItemWhatsAppUrl,
  getReadyGallerySlots,
  maxConsoleComboSavings,
  type ConsoleFamily,
  type ConsoleGallerySlot,
} from '@/data/consoles';

/** Face-button symbols that fly out on click in the header (decorative). */
const BURST_PARTICLES = [
  { glyph: '△', color: '#4ade80' },
  { glyph: '○', color: '#f87171' },
  { glyph: '✕', color: '#60a5fa' },
  { glyph: '□', color: '#f472b6' },
];

const STEP_ICONS = [MessageIcon, MapPinIcon, ShieldCheckIcon];
const CONDITION_ICONS = [CheckCircleIcon, CpuIcon, GamepadIcon, MapPinIcon];

const GENERAL_WHATSAPP_MESSAGE =
  'Hola Fernando, vi la página de mantenimiento de consolas en ferchotecnico.com y quiero agendar un servicio en Montería.';

function InfoIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={styles.calloutIcon}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

function BeforeAfterSlider({ slot }: { slot: ConsoleGallerySlot }) {
  const [position, setPosition] = useState(50);

  return (
    <div className={styles.sliderWrap}>
      <Image
        src={slot.afterImage ?? ''}
        alt={`${slot.title} — después del mantenimiento`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        loading="lazy"
        className={styles.galleryImage}
      />
      <div
        className={styles.sliderBeforeLayer}
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={slot.beforeImage ?? ''}
          alt={`${slot.title} — antes del mantenimiento`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className={styles.galleryImage}
        />
      </div>
      <div className={styles.sliderDivider} style={{ left: `${position}%` }} aria-hidden="true" />
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Comparar antes y después de ${slot.title}`}
        className={styles.sliderRange}
      />
      <span className={styles.sliderTagLeft}>Antes</span>
      <span className={styles.sliderTagRight}>Después</span>
    </div>
  );
}

export default function ConsoleService() {
  const [activeConsole, setActiveConsole] = useState<ConsoleFamily | 'todas'>('todas');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const visibleServices =
    activeConsole === 'todas'
      ? consoleServices
      : consoleServices.filter((item) => item.consoles.includes(activeConsole));

  const hasOrphanCard = visibleServices.length % 3 === 1;

  const hook = featuredConsoleCombo;
  const gallerySlots = getReadyGallerySlots(consoleWorkGallery);

  return (
    <article className={styles.page}>
      {/* ── HERO ── */}
      <section
        id="console-hero"
        className={styles.heroSection}
        aria-labelledby="console-hero-title"
      >
        {/* Gamer cursor (mouse only): CRT lines and a reticle that follow the pointer */}
        <PointerTracker targetId="console-hero" />
        <ClickBurst
          targetId="console-hero"
          particleClassName={styles.burstParticle}
          particles={BURST_PARTICLES}
        />
        <div className={styles.heroFx} aria-hidden="true" />
        <span className={styles.reticle} aria-hidden="true" />
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
            <ol className={styles.breadcrumbList}>
              <li>
                <Link href="/" className={styles.breadcrumbLink}>
                  Inicio
                </Link>
              </li>
              <li aria-current="page" className={styles.breadcrumbCurrent}>
                Mantenimiento de Consolas
              </li>
            </ol>
          </nav>

          <div className={styles.heroGrid}>
            <div className={styles.heroContent} data-reveal="up">
              <p className={styles.eyebrow}>{CONSOLE_SECTION.eyebrow}</p>
              <h1 id="console-hero-title" className={styles.title}>
                {CONSOLE_SECTION.titleLead}{' '}
                <span className={styles.titleAccent}>{CONSOLE_SECTION.titleAccent}</span>
              </h1>
              <p className={styles.lead}>{CONSOLE_SECTION.lead}</p>

              <a href="#combos" className={styles.hookChip}>
                <ZapIcon size={15} />
                <span>
                  Combo {hook.name}: <strong>{formatCop(hook.price)}</strong> · ahorre{' '}
                  {formatCop(hook.savings)}
                </span>
              </a>

              <div className={styles.heroActions}>
                <a
                  href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.heroPrimaryCta}
                >
                  <WhatsAppIcon size={18} />
                  Agendar por WhatsApp
                </a>
                <a href="#tarifas" className={styles.heroSecondaryCta}>
                  Ver tarifas
                </a>
              </div>

              <a
                href={CONSOLE_GAMES_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.gamesButton}
              >
                <span className={styles.gamesButtonIcon}>
                  <GamepadIcon size={20} />
                </span>
                <span className={styles.gamesButtonText}>
                  <strong>¿Busca juegos? Pregunte aquí</strong>
                  <span>Escríbame por WhatsApp y le cuento qué hay para su consola</span>
                </span>
              </a>

              <ul className={styles.trustBadges} aria-label="Garantías del servicio">
                <li className={styles.trustBadge}>
                  <ShieldCheckIcon size={15} />
                  Garantía 30 días
                </li>
                <li className={styles.trustBadge}>
                  <CameraIcon size={15} />
                  Fotos antes/después
                </li>
                <li className={styles.trustBadge}>
                  <MapPinIcon size={15} />
                  Recogida en Montería
                </li>
              </ul>
            </div>

            <div className={styles.heroVisual} data-reveal="scale">
              <div className={styles.mosaic}>
                {consoleHeroPhotos.map((photo, index) => (
                  <div key={photo.src} className={styles.mosaicItem}>
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 50vw, 300px"
                      className={styles.mosaicImage}
                    />
                    <span className={styles.mosaicLabel}>{photo.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.container}>
        {/* ── COMBOS: the page's hook ── */}
        <section
          id="combos"
          className={styles.combosSection}
          aria-labelledby="console-combos-title"
          data-reveal="up"
        >
          <div className={styles.combosHeader}>
            <p className={styles.combosEyebrow}>Combos de mantenimiento</p>
            <h2 id="console-combos-title" className={styles.subtitle}>
              Aproveche que su consola ya está abierta: ahorre hasta{' '}
              <span className={styles.titleAccent}>{formatCop(maxConsoleComboSavings)}</span>
            </h2>
            <p className={styles.combosLead}>
              Agregue a su mantenimiento el cambio de disco, SSD, reinstalación de sistema o cambio
              de joystick por solo <strong>+{CONSOLE_ADD_ON_PRICE}</strong>.
            </p>
          </div>

          <div className={styles.combosGrid}>
            {consoleCombos.map((combo) => {
              return (
                <article
                  key={combo.id}
                  className={`${styles.comboCard} ${combo.featured ? styles.comboCardFeatured : ''}`}
                >
                  <div className={styles.comboTop}>
                    {combo.featured ? <span className={styles.comboBadge}>Más vendido</span> : null}
                    <span className={styles.comboSavings}>Ahorre {formatCop(combo.savings)}</span>
                  </div>
                  <h3 className={styles.comboTitle}>{combo.name}</h3>
                  <ul className={styles.comboIncludes}>
                    {combo.includes.map((line) => (
                      <li key={line}>
                        <CheckCircleIcon size={14} className={styles.scopeCheckIcon} />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  <p className={styles.comboPriceRow}>
                    <span className={styles.comboPrice}>{formatCop(combo.price)}</span>
                    <s className={styles.comboRegular}>{formatCop(combo.regularPrice)}</s>
                  </p>
                  <a
                    href={getConsoleComboWhatsAppUrl(combo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={combo.featured ? styles.ctaPrimary : styles.cta}
                  >
                    <WhatsAppIcon size={16} />
                    Pedir este combo
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── TARIFAS: console selector + cards grid ── */}
        <section
          id="tarifas"
          className={styles.tarifasSection}
          aria-labelledby="console-prices-title"
        >
          <div className={styles.catalogHeader}>
            <h2 id="console-prices-title" className={styles.subtitle}>
              Tarifas por consola
            </h2>

            <div className={styles.filterGroup}>
              <span className={styles.filterLabel} id="console-filter-label">
                ¿Qué consola tiene?
              </span>
              <div
                className={styles.segmentedControl}
                role="tablist"
                aria-labelledby="console-filter-label"
              >
                {CONSOLE_FILTERS.map((filter) => {
                  const isSelected = activeConsole === filter.id;
                  return (
                    <button
                      key={filter.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveConsole(filter.id)}
                      className={`${styles.segmentBtn} ${
                        isSelected ? styles.segmentBtnActive : ''
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div key={activeConsole} className={styles.grid}>
            {visibleServices.map((item, index) => {
              const isOrphan = hasOrphanCard && index === visibleServices.length - 1;

              return (
                <article
                  key={item.id}
                  className={`${styles.card} ${isOrphan ? styles.cardOrphan : ''}`}
                >
                  <div className={styles.cardBody}>
                    <div className={styles.cardMetaRow}>
                      <span className={styles.platformTag}>
                        <span
                          className={`${styles.platformDot} ${styles[`dot_${item.platform.tone}`]}`}
                          aria-hidden="true"
                        />
                        {item.platform.label}
                      </span>
                      {item.badge ? <span className={styles.badge}>{item.badge}</span> : null}
                    </div>

                    <h3 className={styles.cardTitle}>{item.name}</h3>
                    <p className={styles.cardSummary}>{item.summary}</p>

                    {item.note ? (
                      <div className={styles.noteCallout} role="note">
                        <InfoIcon />
                        <p className={styles.noteText}>{item.note}</p>
                      </div>
                    ) : null}
                  </div>

                  <div className={styles.cardFooter}>
                    <p className={styles.priceRow}>
                      <span className={styles.priceValue}>{item.price}</span>
                      <span className={styles.priceUnit}>
                        COP{item.priceNote ? ` · ${item.priceNote}` : ''}
                      </span>
                    </p>

                    <a
                      href={getConsoleItemWhatsAppUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cta}
                    >
                      <WhatsAppIcon size={16} />
                      Agendar por WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ── PASOS 01/02/03 ── */}
        <section
          className={styles.timelineSection}
          aria-label="Cómo funciona el servicio"
          data-reveal="up"
        >
          <ol className={styles.timeline}>
            {consoleProcessSteps.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? ShieldCheckIcon;
              return (
                <li key={item.step} className={styles.timelineStep}>
                  <div className={styles.timelineMarker}>
                    <span className={styles.timelineNum}>{item.step}</span>
                    <span className={styles.timelineIconWrap}>
                      <Icon size={18} />
                    </span>
                  </div>
                  <h2 className={styles.timelineTitle}>{item.title}</h2>
                  <p className={styles.timelineText}>{item.text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ── TRABAJOS EN EL TALLER (solo con fotos reales) ── */}
        {gallerySlots.length > 0 ? (
          <section
            className={styles.gallerySection}
            aria-labelledby="console-gallery-title"
            data-reveal="up"
          >
            <div className={styles.galleryHeader}>
              <h2 id="console-gallery-title" className={styles.subtitle}>
                Trabajos en el taller
              </h2>
              <p className={styles.galleryLead}>
                Cada mantenimiento incluye registro fotográfico del antes y después de su consola.
              </p>
            </div>

            <div className={styles.galleryGrid}>
              {gallerySlots.map((slot) => (
                <figure key={slot.id} className={styles.galleryCard}>
                  {slot.beforeImage && slot.afterImage ? (
                    <BeforeAfterSlider slot={slot} />
                  ) : (
                    <div className={styles.galleryImageWrap}>
                      <Image
                        src={slot.image ?? ''}
                        alt={slot.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                        className={styles.galleryImage}
                      />
                    </div>
                  )}
                  <figcaption className={styles.galleryCaption}>
                    <strong className={styles.galleryTitle}>{slot.title}</strong>
                    <span className={styles.galleryDesc}>{slot.caption}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* ── FAQ ── */}
        <section className={styles.faqSection} aria-labelledby="console-faq-title" data-reveal="up">
          <div className={styles.faqHeader}>
            <h2 id="console-faq-title" className={styles.subtitle}>
              Preguntas frecuentes sobre consolas
            </h2>
          </div>

          <div className={styles.faqGrid}>
            {consoleFaq.map(({ question, answer }, index) => {
              const isOpen = openFaqIndex === index;
              const panelId = `console-faq-panel-${index}`;
              const triggerId = `console-faq-trigger-${index}`;

              return (
                <div
                  key={question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className={styles.faqTrigger}
                  >
                    <span className={styles.faqQuestionText}>{question}</span>
                    <ChevronDown size={18} className={styles.faqChevron} />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    hidden={!isOpen}
                    className={styles.faqPanel}
                  >
                    <p className={styles.faqAnswer}>{answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── ALCANCE (único lugar) + CONDICIONES ── */}
        <section
          className={styles.scopeSection}
          aria-labelledby="console-scope-title"
          data-reveal="up"
        >
          <h2 id="console-scope-title" className={styles.subtitle}>
            Alcance y condiciones del servicio
          </h2>

          <div className={styles.scopeColumns}>
            <div className={`${styles.scopeCol} ${styles.scopeColYes}`}>
              <h3 className={styles.scopeColTitle}>{consoleScopeSplit.includedTitle}</h3>
              <ul className={styles.scopeList}>
                {consoleScopeSplit.included.map((point) => (
                  <li key={point} className={styles.scopeItem}>
                    <CheckCircleIcon size={16} className={styles.scopeCheckIcon} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${styles.scopeCol} ${styles.scopeColNo}`}>
              <h3 className={styles.scopeColTitle}>{consoleScopeSplit.excludedTitle}</h3>
              <ul className={styles.scopeList}>
                {consoleScopeSplit.excluded.map((point) => (
                  <li key={point} className={styles.scopeItem}>
                    <CloseIcon size={16} className={styles.scopeCloseIcon} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className={styles.conditionsStrip} aria-label="Condiciones del servicio">
            {consoleConditions.map((condition, idx) => {
              const Icon = CONDITION_ICONS[idx] ?? ShieldCheckIcon;
              return (
                <li key={condition} className={styles.conditionCard}>
                  <Icon size={18} className={styles.conditionIcon} />
                  <p className={styles.conditionText}>{condition}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── CTA FINAL CON HORARIOS ── */}
        <section
          className={styles.finalCta}
          aria-labelledby="console-final-cta-title"
          data-reveal="up"
        >
          <div className={styles.finalCtaMain}>
            <h2 id="console-final-cta-title" className={styles.finalCtaTitle}>
              ¿Listo para bajar la temperatura de su consola?
            </h2>
            <ul className={styles.hoursList} aria-label="Horarios de atención">
              {businessHours.map((slot) => (
                <li key={slot.day} className={styles.hoursItem}>
                  <ClockIcon size={14} className={styles.hoursIcon} />
                  <span>
                    <strong>{slot.day}:</strong> {slot.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={whatsappUrl(
              'Hola Fernando, quiero agendar el mantenimiento para mi consola en Montería.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.finalCtaButton}
          >
            <WhatsAppIcon size={18} />
            Agendar por WhatsApp
          </a>
        </section>

        {/* ── BOTTOM NAVIGATION ── */}
        <div className={styles.bottomLinks}>
          <Link href="/" className={styles.secondaryNavBtn}>
            ← Volver al inicio
          </Link>
          <Link href="/#planes" className={styles.secondaryNavBtn}>
            Ver planes para PC →
          </Link>
        </div>
      </div>

      {/* ── STICKY MOBILE CTA (CSS-only, hidden above 768px) ── */}
      <div className={styles.stickyBar}>
        <a
          href={CONSOLE_GAMES_WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.stickyGames}
        >
          <GamepadIcon size={16} />
          Pregunte por juegos
        </a>
        <a
          href={whatsappUrl(GENERAL_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.stickyCta}
          aria-label="Agendar mantenimiento de consola por WhatsApp"
        >
          <WhatsAppIcon size={18} />
          WhatsApp
        </a>
      </div>
    </article>
  );
}
