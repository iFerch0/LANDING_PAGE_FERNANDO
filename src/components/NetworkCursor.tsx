'use client';

import { useEffect, useRef } from 'react';
import styles from './NetworkCursor.module.css';

interface NetworkCursorProps {
  /** id of the section the effect covers; the canvas fills it. */
  targetId: string;
}

/** Same spacing as the page's background grid, so the nodes sit on its crossings. */
const GRID = 32;
const RADIUS = 150;
const PING_MS = 800;
const COPPER = '200, 100, 50';
const GREEN = '34, 197, 94';

interface Ping {
  x: number;
  y: number;
  start: number;
}

/**
 * "Monitored network" cursor for /empresas: grid crossings near the pointer
 * light up as computers and link to it, a few of them green like machines
 * reporting "online"; a click sends a ping ring.
 *
 * Canvas, mouse only, never with reduced motion, and it only draws while the
 * pointer moves or a ping is fading, so it costs nothing at rest.
 */
export default function NetworkCursor({ targetId }: NetworkCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = document.getElementById(targetId);
    const ctx = canvas?.getContext('2d');
    if (!canvas || !section || !ctx || !window.matchMedia) {
      return;
    }
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      return;
    }

    let width = 0;
    let height = 0;
    let pointer: { x: number; y: number } | null = null;
    let pings: Ping[] = [];
    let frame = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      frame = 0;
      ctx.clearRect(0, 0, width, height);

      if (pointer) {
        const { x, y } = pointer;
        const fromCol = Math.max(0, Math.floor((x - RADIUS) / GRID));
        const toCol = Math.ceil((x + RADIUS) / GRID);
        const fromRow = Math.max(0, Math.floor((y - RADIUS) / GRID));
        const toRow = Math.ceil((y + RADIUS) / GRID);

        for (let col = fromCol; col <= toCol; col += 1) {
          for (let row = fromRow; row <= toRow; row += 1) {
            const nx = col * GRID;
            const ny = row * GRID;
            const distance = Math.hypot(nx - x, ny - y);
            if (distance > RADIUS) {
              continue;
            }
            const strength = 1 - distance / RADIUS;
            // A fixed pattern, not random: the same crossings are "online" every time.
            const online = (col * 7 + row * 3) % 5 === 0;
            const rgb = online ? GREEN : COPPER;

            ctx.strokeStyle = `rgba(${COPPER}, ${strength * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nx, ny);
            ctx.lineTo(x, y);
            ctx.stroke();

            ctx.fillStyle = `rgba(${rgb}, ${0.25 + strength * 0.75})`;
            ctx.beginPath();
            ctx.arc(nx, ny, 1.5 + strength * 2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // The pointer itself: a small hub.
        ctx.fillStyle = `rgba(${COPPER}, 0.9)`;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      pings = pings.filter((ping) => now - ping.start < PING_MS);
      for (const ping of pings) {
        const t = (now - ping.start) / PING_MS;
        ctx.strokeStyle = `rgba(${GREEN}, ${(1 - t) * 0.8})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ping.x, ping.y, 8 + t * 110, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (pings.length) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(draw);
      }
    };

    const local = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };

    const onMove = (event: PointerEvent) => {
      pointer = local(event);
      schedule();
    };
    const onLeave = () => {
      pointer = null;
      schedule();
    };
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) {
        return;
      }
      pings.push({ ...local(event), start: performance.now() });
      schedule();
    };

    resize();
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    observer?.observe(section);
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    section.addEventListener('pointerdown', onDown);
    return () => {
      observer?.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      section.removeEventListener('pointerdown', onDown);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, [targetId]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
