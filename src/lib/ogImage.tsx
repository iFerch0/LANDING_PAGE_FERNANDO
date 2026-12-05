import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { CONTACT } from '@/data/contact';

/**
 * Share image for a page (WhatsApp, Facebook, LinkedIn, X previews).
 *
 * Every page gets its own card so a shared console link does not show the PC
 * repair photo. The layout echoes the site: dark workshop background, Archivo
 * semi-condensed headline, and the service-order ticket with the price in mono.
 *
 * Rendered at build time (the pages are static), so the fonts are read from disk.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export interface OgCard {
  /** Short mono label above the headline, e.g. "Mantenimiento de consolas". */
  eyebrow: string;
  title: string;
  /** Second headline line in copper. */
  accent?: string;
  /** Price ticket, e.g. { label: 'Desde', amount: '$44.900' }. */
  price?: { label: string; amount: string; suffix?: string };
  /** Up to three short facts under the headline. */
  facts?: string[];
}

const COLORS = {
  background: '#09090b',
  surface: '#18181c',
  text: '#f4f4f5',
  secondary: '#a1a1aa',
  copper: '#d97736',
  border: 'rgba(255, 255, 255, 0.16)',
};

const fontFile = (name: string) => readFile(path.join(process.cwd(), 'src/assets/fonts', name));

export async function renderOgImage({ eyebrow, title, accent, price, facts = [] }: OgCard) {
  const [archivoBold, archivoMedium, plexMono] = await Promise.all([
    fontFile('archivo-latin-700.woff'),
    fontFile('archivo-latin-500.woff'),
    fontFile('plex-mono-latin-500.woff'),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        backgroundColor: COLORS.background,
        // Blueprint grid, as in the home hero.
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        fontFamily: 'Archivo',
        color: COLORS.text,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 28, height: 3, backgroundColor: COLORS.copper }} />
        <div
          style={{
            fontFamily: 'Plex Mono',
            fontSize: 24,
            letterSpacing: 2,
            textTransform: 'uppercase',
            color: COLORS.copper,
          }}
        >
          {eyebrow}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 48 }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 24 }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            <span>{title}</span>
            {accent ? <span style={{ color: COLORS.copper }}>{accent}</span> : null}
          </div>
          {facts.length > 0 ? (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                columnGap: 28,
                rowGap: 8,
                fontSize: 24,
                fontWeight: 500,
              }}
            >
              {facts.slice(0, 3).map((fact) => (
                <div
                  key={fact}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    whiteSpace: 'nowrap',
                    color: COLORS.secondary,
                  }}
                >
                  <div style={{ width: 8, height: 8, backgroundColor: COLORS.copper }} />
                  {fact}
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {price ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              padding: '24px 32px',
              border: `2px dashed ${COLORS.border}`,
              borderRadius: 12,
              backgroundColor: COLORS.surface,
              fontFamily: 'Plex Mono',
            }}
          >
            <span style={{ fontSize: 22, color: COLORS.secondary }}>{price.label}</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span style={{ fontSize: 56, color: COLORS.text }}>{price.amount}</span>
              {price.suffix ? (
                <span style={{ fontSize: 24, color: COLORS.secondary }}>{price.suffix}</span>
              ) : null}
            </div>
            <span style={{ fontSize: 20, color: COLORS.secondary }}>COP</span>
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingTop: 24,
          borderTop: `1px solid ${COLORS.border}`,
          fontSize: 26,
          fontWeight: 500,
          color: COLORS.secondary,
        }}
      >
        <span style={{ color: COLORS.text, fontWeight: 700 }}>
          FerchoTécnico · Fernando Rhenals
        </span>
        <span style={{ fontFamily: 'Plex Mono', fontSize: 24 }}>
          ferchotecnico.com · {CONTACT.phoneDisplay.replace('+57 ', '')}
        </span>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Archivo', data: archivoBold, weight: 700, style: 'normal' },
        { name: 'Archivo', data: archivoMedium, weight: 500, style: 'normal' },
        { name: 'Plex Mono', data: plexMono, weight: 500, style: 'normal' },
      ],
    }
  );
}
