'use client';

import React, { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HERO_SLIDES, type HeroSlide } from '../data/heroSlides';
import styles from './HeroSlider.module.css';
import { ChevronLeftIcon, ChevronRightIcon, WhatsAppIcon } from './Icons';

const DURATION = 5000;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

const subscribeToReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia?.(REDUCED_MOTION_QUERY);
  query?.addEventListener?.('change', onChange);
  return () => query?.removeEventListener?.('change', onChange);
};
const getReducedMotion = () => window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;

/** Small inline icons for the panel; aria-hidden because the text says it all. */
const CheckIcon = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ArrowIcon = () => (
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
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

function SlideVisual({ slide, priority }: { slide: HeroSlide; priority: boolean }) {
  if (slide.kind === 'beforeAfter' && slide.beforeSrc && slide.afterSrc) {
    return (
      <div className={styles.beforeAfter} role="img" aria-label={slide.alt}>
        {[
          { src: slide.beforeSrc, label: 'Antes' },
          { src: slide.afterSrc, label: 'Después' },
        ].map((half) => (
          <div key={half.label} className={styles.beforeAfterHalf}>
            <Image
              src={half.src}
              alt=""
              fill
              className={styles.imageCover}
              priority={priority}
              fetchPriority={priority ? 'high' : undefined}
              sizes="(max-width: 768px) 50vw, 300px"
              quality={60}
            />
            <span className={styles.beforeAfterLabel}>{half.label}</span>
          </div>
        ))}
      </div>
    );
  }

  return slide.src ? (
    <Image
      src={slide.src}
      alt={slide.alt}
      fill
      className={styles.image}
      priority={priority}
      fetchPriority={priority ? 'high' : undefined}
      sizes="(max-width: 768px) 100vw, 600px"
      quality={60}
      style={{ objectPosition: slide.objectPosition || 'center center' }}
    />
  ) : null;
}

/**
 * Hero offers carousel.
 *
 * - Auto-advances every 5 s; pauses on hover, on focus inside, with the pause
 *   button, and never auto-plays when the visitor prefers reduced motion.
 * - Arrow keys work only while the carousel has focus (never while typing in a form).
 * - Only the current slide and its neighbours mount an image, so the page does not
 *   download every photo up front.
 */
const HeroSliderStatic: React.FC = () => {
  const slides = HERO_SLIDES;
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotion,
    () => false
  );

  const isPlaying = !isHovered && !isFocused && !isUserPaused && !reducedMotion;

  useEffect(() => {
    if (!isPlaying) {
      return;
    }
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
      setProgressKey((prev) => prev + 1);
    }, DURATION);
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, slides.length]);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
    setProgressKey((prev) => prev + 1);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
    setProgressKey((p) => p + 1);
  }, [slides.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
    setProgressKey((p) => p + 1);
  }, [slides.length]);

  const touchStart = useRef(0);
  const touchEnd = useRef(0);

  const handleTouchEnd = () => {
    const diff = touchStart.current - touchEnd.current;
    if (touchEnd.current && Math.abs(diff) > 50) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
    touchEnd.current = 0;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const shouldMount = (index: number) =>
    index === current ||
    index === (current + 1) % slides.length ||
    index === (current - 1 + slides.length) % slides.length;

  const active = slides[current];

  return (
    <div
      className={styles.slider}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Ofertas destacadas"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocus={() => setIsFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchMove={(e) => {
        touchEnd.current = e.touches[0].clientX;
      }}
      onTouchEnd={handleTouchEnd}
    >
      {/* ── Media: the photo is never covered by text ── */}
      <div className={styles.media}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slide} ${index === current ? styles.active : ''}`}
            aria-hidden={index !== current}
          >
            {shouldMount(index) ? <SlideVisual slide={slide} priority={index === 0} /> : null}
          </div>
        ))}

        {/* Bottom fade: the photo melts into the panel below */}
        <div className={styles.fade} aria-hidden="true" />

        {/* Pill toolbar: ‹ 1/4 › | pause */}
        <div className={styles.toolbar}>
          <button className={styles.navButton} onClick={prev} aria-label="Anterior" type="button">
            <ChevronLeftIcon className={styles.navIcon} />
          </button>
          <div className={styles.counter} aria-hidden="true">
            <span className={styles.counterCurrent}>{current + 1}</span>
            <span className={styles.counterDivider}>/</span>
            <span className={styles.counterTotal}>{slides.length}</span>
          </div>
          <button className={styles.navButton} onClick={next} aria-label="Siguiente" type="button">
            <ChevronRightIcon className={styles.navIcon} />
          </button>
          <span className={styles.toolbarDivider} aria-hidden="true" />
          {/* Pause / play: autoplay must be stoppable without a mouse */}
          <button
            className={styles.pauseButton}
            onClick={() => setIsUserPaused((paused) => !paused)}
            aria-label={isUserPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
            aria-pressed={isUserPaused}
            type="button"
          >
            {isUserPaused ? '▶' : '❚❚'}
          </button>
        </div>

        {/* One segment per slide: shows progress and jumps to that slide */}
        <div className={styles.segments}>
          {slides.map((slide, index) => {
            const isCurrent = index === current;
            return (
              <button
                key={slide.id}
                className={`${styles.segment} ${isCurrent ? styles.segmentCurrent : ''}`}
                onClick={() => goTo(index)}
                aria-label={`Ir a imagen ${index + 1}: ${slide.title}`}
                aria-current={isCurrent ? 'true' : undefined}
                type="button"
              >
                <span
                  key={isCurrent ? progressKey : 'idle'}
                  className={`${styles.segmentFill} ${isCurrent && isPlaying ? styles.animate : ''}`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Panel: offer + CTA on a solid surface, below the photo ── */}
      <div
        key={active.id}
        className={styles.panel}
        role="group"
        aria-roledescription="diapositiva"
        aria-label={`${current + 1} de ${slides.length}: ${active.title}`}
        aria-live={isPlaying ? 'off' : 'polite'}
      >
        <span className={styles.captionTag}>{active.tag}</span>
        <p className={styles.captionTitle}>{active.title}</p>

        <ul className={styles.highlights}>
          {active.highlights.map((item) => (
            <li key={item} className={styles.highlight}>
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>

        <div className={styles.captionRow}>
          <p className={styles.price}>
            {active.price.label ? (
              <span className={styles.priceLabel}>{active.price.label}</span>
            ) : null}
            <span className={styles.priceLine}>
              <span className={styles.priceAmount}>{active.price.amount}</span>
              {active.price.suffix ? (
                <span className={styles.priceSuffix}>{active.price.suffix}</span>
              ) : null}
            </span>
          </p>
          {active.cta.external ? (
            <a
              href={active.cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.captionCta}
            >
              <WhatsAppIcon size={16} />
              {active.cta.label}
            </a>
          ) : (
            <Link href={active.cta.href} className={styles.captionCta}>
              {active.cta.label}
              <ArrowIcon />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default HeroSliderStatic;
