import React from 'react';
import Image from 'next/image';
import styles from './EmpresasGallery.module.css';

/**
 * Real photos from a client's office (published with the client's permission;
 * anything that identified the business was cropped out).
 */
const PHOTOS: { src: string; alt: string; caption: string; width: number; height: number }[] = [
  {
    src: '/img/empresas/equipo-limpio-v2.webp',
    alt: 'Computador de oficina HP abierto y limpio por dentro, con el ventilador, la placa y la fuente sin polvo',
    caption: 'Limpio por dentro, en el puesto de trabajo',
    width: 1200,
    height: 936,
  },
  {
    src: '/img/empresas/equipo-abierto-oficina.webp',
    alt: 'Torre de oficina abierta en el puesto de trabajo, con el monitor detrás',
    caption: 'Mantenimiento en el puesto de trabajo',
    width: 1200,
    height: 900,
  },
  {
    src: '/img/empresas/cambio-ssd-mini-pc.webp',
    alt: 'Mini PC de oficina abierto con un SSD ADATA SU650 listo para instalar',
    caption: 'Cambio a SSD en un mini PC',
    width: 900,
    height: 1200,
  },
  {
    src: '/img/empresas/equipo-listo-puesto.webp',
    alt: 'Computador de oficina Lenovo con monitor HP encendido y funcionando en el escritorio',
    caption: 'Equipo listo y funcionando',
    width: 1200,
    height: 900,
  },
  {
    src: '/img/empresas/equipo-encendido.webp',
    alt: 'Mini PC de oficina con su monitor encendido en la pantalla de inicio de Windows',
    caption: 'Entregado en el mismo puesto',
    width: 1004,
    height: 1200,
  },
];

export default function EmpresasGallery() {
  return (
    <section className={styles.section} aria-labelledby="empresas-gallery-title">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="empresas-gallery-title" className={styles.title}>
            Así trabajo en la oficina del cliente
          </h2>
          <p className={styles.lead}>
            Fotos reales de una visita de mantenimiento: llego, reviso y dejo cada equipo
            funcionando en su puesto.
          </p>
        </header>
        <ul className={styles.grid}>
          {PHOTOS.map((photo) => (
            <li key={photo.src} className={styles.item}>
              <figure className={styles.figure}>
                <div className={styles.frame}>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className={styles.image}
                  />
                </div>
                <figcaption className={styles.caption}>{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
