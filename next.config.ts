import type { NextConfig } from 'next';

const devOrigins = process.env.DEV_ALLOWED_ORIGINS?.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  // Development-only LAN origins, configured per machine via .env.local.
  ...(devOrigins?.length ? { allowedDevOrigins: devOrigins } : {}),
  experimental: {
    // The CSS is small (about 30 KB): inlined in the HTML it no longer blocks the
    // first paint with extra requests, which mobile PageSpeed flagged.
    inlineCss: true,
  },
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [60, 75, 85, 90, 95, 100],
    // Portfolio media lives in public/img and never changes after upload, so
    // the optimizer can cache its output for a full year.
    minimumCacheTTL: 31536000,
    // No remotePatterns: every image in the project is served from public/,
    // so the optimizer has no need for remote hosts. Add entries here only
    // when a remote image source is actually introduced.
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'ferchotecnico.com',
          },
        ],
        destination: 'https://www.ferchotecnico.com/:path*',
        permanent: true,
      },
      {
        source: '/servicios/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/areas-servicio/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/',
        permanent: true,
      },
      {
        source: '/privacy',
        destination: '/',
        permanent: true,
      },
      {
        source: '/sitemap',
        destination: '/sitemap.xml',
        permanent: true,
      },
      {
        source: '/en-construccion',
        destination: '/',
        permanent: true,
      },
      {
        source: '/soporte-tecnico-computadores-monteria',
        destination: '/',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
      {
        source: '/img/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/cotizaciones/:path*',
        destination: 'https://cotizacion-fercho.vercel.app/:path*',
      },
    ];
  },
};

export default nextConfig;
