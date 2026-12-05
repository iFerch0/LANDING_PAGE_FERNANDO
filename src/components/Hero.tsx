'use client';

import React, { useState } from 'react';
import { WhatsAppIcon, PhoneIcon, MapPinIcon } from './Icons';
import HeroSliderStatic from './HeroSliderStatic';
import styles from './Hero.module.css';
import { CONTACT, whatsappUrl } from '@/data/contact';
import { BUSINESS_HOURS_COMPACT } from '@/data/schedule';
import { TRUST } from '@/data/trust';
import Link from 'next/link';
import { EMPRESAS_PAGE_PATH, cheapestBusinessPlan } from '@/data/plans';
import { usedEquipmentList } from '@/data/usedEquipment';
import UsedEquipmentBanner from './UsedEquipmentBanner';
import UsedEquipmentModal from './UsedEquipmentModal';

const Hero: React.FC = () => {
  const [isEquipmentModalOpen, setIsEquipmentModalOpen] = useState(false);

  return (
    <section id="inicio" className={styles.hero}>
      {/* Blueprint grid background */}
      <div className={styles.background} aria-hidden="true" />

      <div className={styles.container}>
        {/* Banner equipos de segunda disponibles — Full Width Announcement Bar (solo visible si hay stock disponible) */}
        {usedEquipmentList.length > 0 && (
          <UsedEquipmentBanner onOpenModal={() => setIsEquipmentModalOpen(true)} />
        )}

        <div className={styles.grid}>
          {/* Content Column */}
          <div className={styles.content}>
            {/* Technical location label */}
            <div className={styles.location}>
              <span className={styles.locationDot} />
              Montería, Córdoba, CO
            </div>

            {/* Headlines */}
            <div className={styles.headlines}>
              <p className={styles.question}>¿Su PC tarda más de 5 minutos en encender?</p>
              <h1 className={styles.title}>
                {/* For search engines and screen readers; the subtitle below says it visibly. */}
                <span className="sr-only">Técnico de computadores en Montería: </span>
                <span className={styles.titleLine}>Lo reviso</span>
                <span className={styles.titleEmphasis}>HOY mismo</span>
              </h1>
            </div>

            {/* Subtitle — technical tone */}
            <p className={styles.subtitle}>
              <MapPinIcon className={styles.subtitleIcon} />
              Técnico de computadores en Montería · Ingeniero de Sistemas
            </p>

            {/* Description */}
            <p className={styles.description}>
              Diagnóstico gratis en taller el mismo día. Reparación y mantenimiento de PCs,
              portátiles y equipos de escritorio con repuestos de calidad y garantía.
            </p>

            {/* CTAs */}
            <div className={styles.ctas}>
              <a
                href={whatsappUrl('Hola, necesito ayuda con mi computador')}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.cta} ${styles.ctaPrimary} btn-press`}
              >
                <WhatsAppIcon className={styles.ctaIcon} />
                Diagnóstico Gratuito
                <span className={styles.ctaSub}>En taller · Respuesta en minutos</span>
              </a>
              <a href={`tel:${CONTACT.phone}`} className={`${styles.cta} ${styles.ctaSecondary}`}>
                <PhoneIcon className={styles.ctaIcon} />
                Llamar Ahora
                <span className={styles.ctaSub}>{BUSINESS_HOURS_COMPACT}</span>
              </a>
            </div>

            <Link href={EMPRESAS_PAGE_PATH} className={styles.plansLink}>
              ¿Tiene un negocio, oficina o colegio? Planes de mantenimiento desde{' '}
              {cheapestBusinessPlan.price}/mes →
            </Link>
          </div>

          {/* Slider Column */}
          <div className={styles.sliderColumn}>
            <div className={styles.sliderWrapper}>
              <HeroSliderStatic />
            </div>
          </div>
        </div>

        {/* Stats — Spec Sheet Style */}
        <div className={styles.statsGrid}>
          <div className={`${styles.statItem} ${styles.statHighlight}`}>
            <span className={styles.statNumber}>
              {TRUST.pcsRepaired.replace('+', '')}
              <span className={styles.statUnit}>+</span>
            </span>
            <span className={styles.statLabel}>PCs Reparadas</span>
            <span className={styles.statSub}>Clientes satisfechos</span>
          </div>

          <a href="#testimonios" className={`${styles.statItem} ${styles.statLink}`}>
            <span className={styles.statNumber}>
              {TRUST.rating}
              <span className={styles.statUnit}>/{TRUST.ratingScale}</span>
            </span>
            <span className={styles.statLabel}>Reseñas en Google →</span>
          </a>

          <div className={styles.statItem}>
            <span className={styles.statNumberSmall}>
              {TRUST.responseTime}
              <span className={styles.statUnit}>h</span>
            </span>
            <span className={styles.statLabel}>Tiempo de Respuesta</span>
          </div>

          <div className={styles.statItem}>
            <span className={styles.statNumberSmall}>
              {TRUST.warrantyDays}
              <span className={styles.statUnit}>d</span>
            </span>
            <span className={styles.statLabel}>Garantía</span>
          </div>

          <div className={styles.statItem}>
            <span className={styles.statNumberSmall}>Gratis</span>
            <span className={styles.statLabel}>Diagnóstico</span>
          </div>
        </div>
      </div>

      {/* Modal slider de equipos de segunda */}
      <UsedEquipmentModal
        isOpen={isEquipmentModalOpen}
        onClose={() => setIsEquipmentModalOpen(false)}
      />
    </section>
  );
};

export default Hero;
