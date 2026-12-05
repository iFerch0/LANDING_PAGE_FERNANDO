import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { WhatsAppIcon } from './Icons';
import styles from './AboutFernando.module.css';
import { whatsappUrl } from '@/data/contact';

const AboutFernando: React.FC = () => {
  return (
    <section id="sobre-mi" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.layout} data-reveal="up">
          {/* Photo Column */}
          <div className={styles.photoCol}>
            <div className={styles.photoWrapper}>
              <div className={styles.photoFrame}>
                <Image
                  src="/img/sobre-mi.webp"
                  alt="Fernando Rhenals — Ingeniero de Sistemas"
                  width={480}
                  height={640}
                  className={styles.photo}
                  style={{ objectFit: 'cover' }}
                />
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className={styles.content}>
            <span className={styles.overline}>Sobre mí</span>

            <h2 className={styles.name}>
              Fernando <span className={styles.nameAccent}>Rhenals</span>
            </h2>
            <p className={styles.role}>
              Ingeniero de Sistemas · Técnico en computadores y consolas
            </p>

            <p className={styles.bio}>
              Llevo más de 10 años arreglando computadores y consolas en Montería. Trabajo solo: el
              que recibe su equipo es el mismo que lo revisa, lo arregla y le responde por WhatsApp.
              Sin intermediarios ni sorpresas en el precio.
            </p>

            {/* Short version: the full story, specialties and promises live on /sobre-mi */}
            <div className={styles.actions}>
              <a
                href={whatsappUrl('Hola Fernando, quiero que revise mi equipo')}
                className={styles.cta}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={20} />
                Escríbame por WhatsApp
              </a>
              <Link href="/sobre-mi" className={styles.moreLink}>
                Conocer más sobre mí →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFernando;
