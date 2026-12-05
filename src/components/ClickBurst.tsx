'use client';

import { useEffect } from 'react';

interface ClickBurstProps {
  /** id of the element where clicks make the burst. */
  targetId: string;
  /** Class for each flying particle (from the caller's CSS module). */
  particleClassName: string;
  /** Particles, each with its glyph and color. */
  particles: { glyph: string; color: string }[];
}

const LIFETIME_MS = 700;

/**
 * Small game-style burst where the visitor clicks: each particle flies out in
 * its own direction and fades. Mouse only, never with reduced motion, and the
 * particles are decorative (aria-hidden) and removed once the animation ends.
 */
export default function ClickBurst({ targetId, particleClassName, particles }: ClickBurstProps) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el || !window.matchMedia) {
      return;
    }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    const timers = new Set<number>();

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const step = (Math.PI * 2) / particles.length;
      // A random start angle, so two clicks never look the same.
      const offset = Math.random() * step;

      particles.forEach((particle, i) => {
        const angle = offset + i * step;
        const distance = 46 + Math.random() * 22;
        const span = document.createElement('span');
        span.className = particleClassName;
        span.textContent = particle.glyph;
        span.setAttribute('aria-hidden', 'true');
        span.style.left = `${x}px`;
        span.style.top = `${y}px`;
        span.style.color = particle.color;
        span.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
        span.style.setProperty('--dy', `${Math.sin(angle) * distance}px`);
        el.appendChild(span);
        const timer = window.setTimeout(() => {
          span.remove();
          timers.delete(timer);
        }, LIFETIME_MS);
        timers.add(timer);
      });
    };

    el.addEventListener('pointerdown', onDown);
    return () => {
      el.removeEventListener('pointerdown', onDown);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [targetId, particleClassName, particles]);

  return null;
}
