'use client';

import React, { useEffect, useState, useSyncExternalStore } from 'react';
import styles from './RotatingWord.module.css';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const subscribe = (onChange: () => void) => {
  const query = window.matchMedia?.(REDUCED_MOTION_QUERY);
  query?.addEventListener?.('change', onChange);
  return () => query?.removeEventListener?.('change', onChange);
};
const getReducedMotion = () => window.matchMedia?.(REDUCED_MOTION_QUERY).matches ?? false;

interface RotatingWordProps {
  words: string[];
  /** Milliseconds each word stays in focus. */
  interval?: number;
}

/**
 * A word that comes into focus from a blur, inside a viewfinder frame, and
 * swaps every few seconds. Screen readers get only the first word, once, so
 * the heading still reads as one sentence. Reduced motion keeps the first word.
 */
export default function RotatingWord({ words, interval = 2400 }: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(subscribe, getReducedMotion, () => true);

  useEffect(() => {
    if (reducedMotion || words.length < 2) {
      return;
    }
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [reducedMotion, words.length, interval]);

  return (
    <span className={styles.frame}>
      <span className={styles.srOnly}>{words[0]}</span>
      <span className={styles.stack} aria-hidden="true">
        {words.map((word, i) => (
          <span key={word} className={`${styles.word} ${i === index ? styles.active : ''}`}>
            {word}
          </span>
        ))}
      </span>
      <span className={`${styles.corner} ${styles.tl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.tr}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.bl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.br}`} aria-hidden="true" />
    </span>
  );
}
