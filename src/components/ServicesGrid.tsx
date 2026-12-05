'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ClockIcon, CheckCircleIcon, GamepadIcon, WhatsAppIcon } from './Icons';
import styles from './ServicesGrid.module.css';
import { whatsappUrl } from '@/data/contact';
import {
  compactServices,
  featuredPcCombo,
  getPcComboWhatsAppUrl,
  getServiceStartingPrice,
  getServiceWhatsAppUrl,
  pcCombos,
} from '@/data/servicesCompact';
import { CONSOLE_STARTING_PRICE, formatCop, maxConsoleComboSavings } from '@/data/consoles';
import { FEES } from '@/data/plans';

const ServicesGrid: React.FC = () => {
  return (
    <section id="servicios" className={styles.services} aria-labelledby="services-title">
      <div className={styles.container}>
        {/* Header — numbered, editorial */}
        <div className={styles.header} data-reveal="up">
          <span className={styles.sectionNum}>02</span>
          <div className={styles.headerContent}>
            <h2 id="services-title" className={styles.title}>
              ¿Qué necesita <span className={styles.titleAccent}>su computador?</span>
            </h2>
            <p className={styles.subtitle}>
              Diagnóstico gratuito incluido en todos los servicios. Si no puede traer su equipo, lo
              recojo y se lo entrego a domicilio en Montería por {FEES.travel} ida y vuelta; si lo
              trae usted, no paga domicilio.
            </p>
          </div>
        </div>

        {/* Featured Service — Hardware Repair */}
        <article className={styles.featured} data-reveal="scale">
          <div>
            <p className={styles.featuredLabel}>Servicio más solicitado</p>
            <h3 className={styles.featuredTitle}>Reparación de Hardware</h3>
            <p className={styles.featuredSub}>Diagnóstico gratis el mismo día</p>
            <p className={styles.featuredDesc}>
              Diagnóstico y reparación de componentes dañados, con repuestos de calidad y garantía
              de hasta 6 meses. El tiempo de reparación depende del daño y se lo confirmo con el
              diagnóstico.
            </p>
            <div className={styles.featuredMeta}>
              <span className={styles.featuredDuration}>
                <ClockIcon size={14} />
                Diagnóstico el mismo día
              </span>
            </div>
            <a
              href={whatsappUrl('Hola, necesito ayuda con mi computador')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.featuredCta}
            >
              <WhatsAppIcon size={16} />
              Solicitar cotización
            </a>
          </div>

          <div className={styles.featuredIncludes}>
            <span className={styles.includesTitle}>Incluye</span>
            <ul className={styles.includesList}>
              {[
                'Diagnóstico gratuito sin compromiso',
                'Reparación de componentes',
                'Repuestos de calidad con garantía de hasta 6 meses',
                'Pruebas de funcionamiento completas',
              ].map((item) => (
                <li key={item} className={styles.includesItem}>
                  <CheckCircleIcon className={styles.includesIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* Services List — varied, not uniform */}
        <div className={styles.servicesList} data-reveal-stagger>
          {compactServices.map((service) => {
            const IconComponent = service.icon;
            const startingPrice = getServiceStartingPrice(service);
            return (
              <article
                key={service.title}
                className={`${styles.serviceItem} service-hover`}
                data-reveal="scale"
              >
                <div className={styles.serviceHeader}>
                  <div className={styles.serviceIcon}>
                    <IconComponent />
                  </div>
                  <div>
                    <h3 className={styles.serviceName}>{service.title}</h3>
                    <span className={styles.serviceDuration}>{service.duration}</span>
                  </div>
                </div>
                <p className={styles.serviceDesc}>{service.description}</p>
                <div className={styles.serviceFeatures}>
                  {service.features.map((feat) => (
                    <div key={feat} className={styles.serviceFeature}>
                      <CheckCircleIcon />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
                {startingPrice && service.prices ? (
                  <div className={styles.servicePricing}>
                    <p className={styles.serviceFrom}>
                      Desde <strong>{startingPrice}</strong> COP
                    </p>
                    <details className={styles.priceDetails}>
                      <summary className={styles.priceSummary}>Ver precios</summary>
                      <ul className={styles.priceList}>
                        {service.prices.map((row) => (
                          <li key={row.id} className={styles.priceRow}>
                            <span>{row.label}</span>
                            <span className={styles.priceAmount}>{row.price}</span>
                          </li>
                        ))}
                      </ul>
                      {service.priceNote ? (
                        <p className={styles.priceNote}>{service.priceNote}</p>
                      ) : null}
                    </details>
                  </div>
                ) : null}
                <a
                  href={getServiceWhatsAppUrl(service)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.serviceCta}
                >
                  {startingPrice ? 'Agendar' : 'Cotizar'}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </article>
            );
          })}
        </div>

        {/* PC combos: one strip, featured combo first */}
        <div className={styles.comboStrip} data-reveal="up">
          <div className={styles.comboStripMain}>
            <span className={styles.consoleBannerBadge}>Combo · {featuredPcCombo.name}</span>
            <p className={styles.comboStripTitle}>{featuredPcCombo.includes.join(' + ')}</p>
            <p className={styles.comboStripPrice}>
              <strong>{formatCop(featuredPcCombo.price)}</strong>{' '}
              <s>{formatCop(featuredPcCombo.regularPrice)}</s>{' '}
              <span className={styles.comboStripSavings}>
                Ahorre {formatCop(featuredPcCombo.savings)}
              </span>
            </p>
            <p className={styles.comboStripOthers}>
              También:{' '}
              {pcCombos
                .filter((combo) => combo.id !== featuredPcCombo.id)
                .map((combo, index) => (
                  <React.Fragment key={combo.id}>
                    {index > 0 ? ' · ' : null}
                    <a
                      href={getPcComboWhatsAppUrl(combo)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.comboStripLink}
                    >
                      {combo.name} {formatCop(combo.price)}
                    </a>
                  </React.Fragment>
                ))}
            </p>
          </div>
          <a
            href={getPcComboWhatsAppUrl(featuredPcCombo)}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.comboStripCta}
          >
            Pedir combo →
          </a>
        </div>

        {/* Console Maintenance Callout */}
        <div className={styles.consoleBanner} data-reveal="up">
          <div className={styles.consoleBannerThumb}>
            <Image
              src="/img/consolas/ps4-mini.webp"
              alt="PlayStation 4 negra con un control rojo y un control negro"
              fill
              sizes="120px"
              className={styles.consoleBannerImage}
            />
          </div>
          <div className={styles.consoleBannerMain}>
            <span className={styles.consoleBannerBadge}>
              Nuevo · Consolas desde {CONSOLE_STARTING_PRICE}
            </span>
            <p className={styles.consoleBannerTitle}>
              <GamepadIcon size={18} />
              Mantenimiento de PS4, PS5, Xbox y Nintendo Switch
            </p>
            <p className={styles.consoleBannerDesc}>
              Limpieza interna, metal líquido en PS5, cambio a SSD y piezas sin soldadura. Combos
              con ahorro de hasta {formatCop(maxConsoleComboSavings)}.
            </p>
          </div>
          <Link href="/consolas" className={styles.consoleBannerCta}>
            Ver tarifas de consolas →
          </Link>
        </div>

        {/* Promo Banner */}
        <div className={styles.promo} data-reveal="up">
          <div className={styles.promoContent}>
            <p className={styles.promoTitle}>¿No sabe qué servicio necesita?</p>
            <p className={styles.promoDesc}>
              Escríbame por WhatsApp y le oriento sin compromiso. Diagnóstico inicial gratuito.
            </p>
          </div>
          <a
            href={whatsappUrl('Hola, no estoy seguro de qué servicio necesito')}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.promoCta}
          >
            <WhatsAppIcon />
            Consultar por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
