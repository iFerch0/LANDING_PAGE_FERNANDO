import React from 'react';
import Link from 'next/link';
import { WhatsAppIcon } from './Icons';
import EmpresasShowcase from './EmpresasShowcase';
import NetworkCursor from './NetworkCursor';
import styles from './EmpresasHero.module.css';
import {
  AUDIT_PRICE,
  COMERCIO_MAX_EQUIPOS,
  cheapestBusinessPlan,
  getAuditWhatsAppUrl,
  schoolDayOffer,
} from '@/data/plans';

/** Header of /empresas: who it is for, the starting price and the first step (the audit). */
export default function EmpresasHero() {
  return (
    <section id="empresas-hero" className={styles.hero} aria-labelledby="empresas-title">
      {/* Mouse only: grid crossings light up as a monitored network of computers */}
      <NetworkCursor targetId="empresas-hero" />
      <div className={styles.inner}>
        <nav className={styles.breadcrumb} aria-label="Ruta de navegación">
          <ol className={styles.breadcrumbList}>
            <li>
              <Link href="/" className={styles.breadcrumbLink}>
                Inicio
              </Link>
            </li>
            <li aria-current="page" className={styles.breadcrumbCurrent}>
              Empresas y colegios
            </li>
          </ol>
        </nav>

        <div className={styles.grid}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Empresas, oficinas y colegios · Montería</p>
            <h1 id="empresas-title" className={styles.title}>
              Mantenimiento de computadores para empresas y colegios,{' '}
              <span className={styles.accent}>con precio fijo al mes</span>
            </h1>
            <p className={styles.lead}>
              Visitas programadas, soporte por WhatsApp y un informe claro del estado de sus
              equipos. Planes para negocios desde {cheapestBusinessPlan.price}/mes, de 1 a{' '}
              {COMERCIO_MAX_EQUIPOS} equipos, y jornadas para salas de sistemas.
            </p>

            <div className={styles.actions}>
              <a
                href={getAuditWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryCta}
              >
                <WhatsAppIcon size={18} />
                Agendar auditoría de {AUDIT_PRICE}
              </a>
              <a href="#planes" className={styles.secondaryCta}>
                Ver planes
              </a>
            </div>

            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Negocios desde</dt>
                <dd>{cheapestBusinessPlan.price}/mes</dd>
              </div>
              <div className={styles.fact}>
                <dt>Auditoría, abonable a su plan</dt>
                <dd>{AUDIT_PRICE}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Jornada para colegios, por equipo</dt>
                <dd>{schoolDayOffer.pricePerEquipo}</dd>
              </div>
            </dl>
          </div>

          <EmpresasShowcase />
        </div>
      </div>
    </section>
  );
}
