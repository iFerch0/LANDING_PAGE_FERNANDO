import React from 'react';
import Link from 'next/link';
import { CheckCircleIcon, WhatsAppIcon } from './Icons';
import MaintenanceFaq from './MaintenanceFaq';
import styles from './MaintenancePlans.module.css';
import {
  PLANS_SECTION,
  auditOffer,
  backupAddOn,
  corporatePlan,
  getAuditWhatsAppUrl,
  getCorporatePlanWhatsAppUrl,
  getPlanWhatsAppUrl,
  getSchoolDayWhatsAppUrl,
  SCHOOLS_PAGE_PATH,
  maintenancePlans,
  planConditions,
  schoolDayOffer,
} from '@/data/plans';

const MaintenancePlans: React.FC = () => {
  return (
    <section id="planes" className={styles.plans} aria-labelledby="plans-title">
      <div className={styles.container}>
        {/* Header — same numbered editorial pattern as the other sections */}
        <div className={styles.header} data-reveal="up">
          <div className={styles.headerContent}>
            <h2 id="plans-title" className={styles.title}>
              {PLANS_SECTION.titleLead}{' '}
              <span className={styles.titleAccent}>{PLANS_SECTION.titleAccent}</span>
            </h2>
            <p className={styles.subtitle}>{PLANS_SECTION.subtitle}</p>
          </div>
        </div>

        {/* Paid on-site audit — credited when the visitor activates a plan */}
        <aside className={styles.audit} data-reveal="up" aria-label="Auditoría técnica inicial">
          <div className={styles.auditMain}>
            <span className={styles.auditLabel}>{auditOffer.label}</span>
            <p className={styles.auditTitle}>{auditOffer.title}</p>
            <p className={styles.auditText}>{auditOffer.text}</p>
          </div>

          <a
            href={getAuditWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.auditCta}
          >
            <WhatsAppIcon size={16} />
            {auditOffer.ctaLabel}
          </a>
        </aside>

        {/* Audience switch: CSS-only (radio + :has), so the section stays a server component */}
        <div className={styles.audienceSwitch} role="radiogroup" aria-label="Tipo de cliente">
          <label className={styles.audienceOption}>
            <input
              type="radio"
              name="plan-audience"
              value="negocio"
              defaultChecked
              className={styles.audienceInput}
            />
            <span>Negocios y oficinas</span>
          </label>
          <label className={styles.audienceOption}>
            <input
              type="radio"
              name="plan-audience"
              value="hogar"
              className={styles.audienceInput}
            />
            <span>Hogar y gamers</span>
          </label>
        </div>

        <div className={styles.grid} data-reveal-stagger>
          {maintenancePlans.map((plan) => (
            <article
              key={plan.id}
              className={`${styles.card} ${plan.featured ? styles.cardFeatured : ''}`}
              data-audience={plan.audience}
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

              <div className={styles.quarterly}>
                <span className={styles.quarterlyLabel}>Trimestre anticipado</span>
                <p className={styles.quarterlyPrice}>
                  <span className={styles.quarterlyValue}>{plan.quarterly.price}</span>
                  <span className={styles.quarterlySaving}>Ahorre {plan.quarterly.saving}</span>
                </p>
                <p className={styles.quarterlyBonus}>{plan.quarterly.bonus}</p>
              </div>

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

        {/* Optional recurring add-on, offered on every plan */}
        <div className={styles.addOn} data-reveal="up">
          <span className={styles.addOnLabel}>{backupAddOn.label}</span>
          <p className={styles.addOnText}>{backupAddOn.text}</p>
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

        {/* One-off lab maintenance for schools: the door to a monthly plan */}
        <div className={styles.corporate} data-reveal="up">
          <div>
            <span className={styles.addOnLabel}>{schoolDayOffer.label}</span>
            <p className={styles.schoolTitle}>{schoolDayOffer.title}</p>
            <p className={styles.corporateText}>{schoolDayOffer.text}</p>
            <Link href={SCHOOLS_PAGE_PATH} className={styles.schoolLink}>
              Ver la jornada para colegios: qué incluye, precio y presupuesto →
            </Link>
          </div>
          <a
            href={getSchoolDayWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.corporateCta}
          >
            <WhatsAppIcon size={16} />
            {schoolDayOffer.ctaLabel}
          </a>
        </div>

        <MaintenanceFaq />

        {/* Fine print lives in a native disclosure: the two charges stay visible
            in the summary, the rest opens without JavaScript or a focus trap. */}
        <details className={styles.conditions}>
          <summary className={styles.conditionsSummary}>
            <span className={styles.conditionsLabel}>{PLANS_SECTION.conditionsTitle}</span>
            <span className={styles.conditionsFacts}>{PLANS_SECTION.conditionsFacts}</span>
            <span className={styles.conditionsHint}>Ver los {planConditions.length} puntos</span>
          </summary>

          <ul className={styles.conditionsList} aria-label="Condiciones de los planes">
            {planConditions.map((condition) => (
              <li key={condition} className={styles.condition}>
                {condition}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
};

export default MaintenancePlans;
