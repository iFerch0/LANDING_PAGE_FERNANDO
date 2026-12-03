'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * RevealOnScroll — Zero-dependency replacement for AOS.
 *
 * Observes all [data-reveal] elements and adds .revealed when they enter viewport.
 * Re-runs on route changes (`pathname`) so client-side navigation between pages
 * never leaves sections hidden at opacity 0.
 */
export default function RevealOnScroll() {
  const pathname = usePathname();
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const revealAll = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        el.classList.add('revealed');
      });
    };

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    ) {
      revealAll();
      return;
    }

    // Assign stagger indices
    document.querySelectorAll('[data-reveal-stagger]').forEach((container) => {
      const children = container.querySelectorAll(':scope > [data-reveal]');
      children.forEach((child, i) => {
        (child as HTMLElement).style.setProperty('--stagger-index', String(i));
      });
    });

    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observerRef.current?.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1,
      }
    );

    document.querySelectorAll('[data-reveal]:not(.revealed)').forEach((el) => {
      observerRef.current?.observe(el);
    });

    const rafId = window.requestAnimationFrame(() => {
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll('[data-reveal]:not(.revealed)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportHeight && rect.bottom > 0) {
          el.classList.add('revealed');
          observerRef.current?.unobserve(el);
        }
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observerRef.current?.disconnect();
    };
  }, [pathname]);

  return null;
}
