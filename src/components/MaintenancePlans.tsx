import React from 'react';
import { CheckCircleIcon, WhatsAppIcon } from './Icons';
import styles from './MaintenancePlans.module.css';
import {
  PLANS_SECTION,
  corporatePlan,
  getCorporatePlanWhatsAppUrl,
  getPlanWhatsAppUrl,
  getQuarterlyHookWhatsAppUrl,
  maintenancePlans,
  planConditions,
  quarterlyHook,
} from '@/data/plans';

const MaintenancePlans: React.FC = () => {
  return (
    <section id="planes" className={styles.plans} aria-labelledby="plans-title">
      <div className={styles.container}>
        {/* Header — same numbered editorial pattern as the other sections */}
        <div className={styles.header} data-reveal="up">
          <span className={styles.sectionNum}>03</span>
          <div className={styles.headerContent}>
            <h2 id="plans-title" className={styles.title}>
              {PLANS_SECTION.titleLead}{' '}
              <span className={styles.titleAccent}>{PLANS_SECTION.titleAccent}</span>
            </h2>
            <p className={styles.subtitle}>{PLANS_SECTION.subtitle}</p>
          </div>
        </div>

        {/* Quarterly prepayment hook — scoped to the Oficina plan */}
        <aside className={styles.hook} data-reveal="up" aria-label="Oferta de trimestre anticipado">
          <div className={styles.hookMain}>
            <span className={styles.hookLabel}>{quarterlyHook.label}</span>
            <p className={styles.hookTitle}>{quarterlyHook.planName}</p>
            <p className={styles.hookPrice}>
              <span className={styles.hookPriceValue}>{quarterlyHook.price}</span>
              <span className={styles.hookCompareAt}>
                en vez de <s>{quarterlyHook.compareAt}</s>
              </span>
            </p>
          </div>

          <div className={styles.hookBody}>
            <span className={styles.hookSaving}>Ahorre {quarterlyHook.saving}</span>
            <p className={styles.hookNote}>{quarterlyHook.note}</p>
          </div>

          <a
            href={getQuarterlyHookWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.hookCta}
          >
            <WhatsAppIcon size={16} />
            {quarterlyHook.ctaLabel}
          </a>
        </aside>

        <div className={styles.grid} data-reveal-stagger>
          {maintenancePlans.map((plan) => (
            <article
              key={plan.id}
              className={`${styles.card} ${plan.featured ? styles.cardFeatured : ''}`}
              data-reveal="scale"
            >
              {plan.featured && plan.badge ? (
                <span className={styles.badge}>{plan.badge}</span>
              ) : null}

              <h3 className={styles.name}>{plan.name}</h3>

              <p className={styles.price}>
                <span className={styles.priceValue}>{plan.price}</span>
                <span className={styles.priceNote}>COP / {plan.period}</span>
              </p>

              <p className={styles.coverage}>{plan.coverage}</p>

              <p className={styles.idealFor}>
                <span className={styles.idealForLabel}>Ideal para</span>
                {plan.idealFor}
              </p>

              <dl className={styles.features}>
                {plan.features.map((feature) => (
                  <div key={feature.label} className={styles.feature}>
                    <dt className={styles.featureLabel}>
                      <CheckCircleIcon className={styles.featureIcon} />
                      {feature.label}
                    </dt>
                    <dd className={styles.featureValue}>{feature.value}</dd>
                  </div>
                ))}
              </dl>

              <a
                href={getPlanWhatsAppUrl(plan)}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.cta} ${plan.featured ? styles.ctaFeatured : ''}`}
              >
                <WhatsAppIcon size={16} />
                {plan.ctaLabel}
              </a>
            </article>
          ))}
        </div>

        {/* Corporate plan for businesses above the standard coverage */}
        <div className={styles.corporate} data-reveal="up">
          <p className={styles.corporateText}>{corporatePlan.text}</p>
          <a
            href={getCorporatePlanWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.corporateCta}
          >
            <WhatsAppIcon size={16} />
            {corporatePlan.ctaLabel}
          </a>
        </div>

        <ul className={styles.conditions} aria-label="Condiciones de los planes">
          {planConditions.map((condition) => (
            <li key={condition} className={styles.condition}>
              {condition}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default MaintenancePlans;
