'use client';

import { useEffect } from 'react';

interface PointerTrackerProps {
  /** id of the element that receives the CSS variables. */
  targetId: string;
}

/**
 * Feeds the mouse position to CSS, so a server-rendered section can react to it:
 *
 * - `--mx` / `--my`: pointer position in px, relative to the element.
 * - `--rx` / `--ry`: the same position normalised to -1…1 from the centre.
 * - `data-pointer="on"` while the pointer is inside.
 *
 * Only for a real mouse (touch screens have no hover) and never when the
 * visitor prefers reduced motion. Updates are batched to one per frame.
 */
export default function PointerTracker({ targetId }: PointerTrackerProps) {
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

    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      if (!lastEvent) {
        return;
      }
      const rect = el.getBoundingClientRect();
      const x = lastEvent.clientX - rect.left;
      const y = lastEvent.clientY - rect.top;
      el.style.setProperty('--mx', `${x}px`);
      el.style.setProperty('--my', `${y}px`);
      el.style.setProperty('--rx', ((x / rect.width) * 2 - 1).toFixed(3));
      el.style.setProperty('--ry', ((y / rect.height) * 2 - 1).toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      lastEvent = event;
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };
    const onEnter = () => {
      el.dataset.pointer = 'on';
    };
    const onLeave = () => {
      el.dataset.pointer = 'off';
      el.style.setProperty('--rx', '0');
      el.style.setProperty('--ry', '0');
    };

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [targetId]);

  return null;
}
