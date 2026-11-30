import { NextResponse } from 'next/server';
import { SITE_URL } from '@/data/contact';

export function GET() {
  const body = `User-agent: *
Allow: /

# Block API routes while keeping static assets, fonts, and Next.js chunks crawlable for rendering
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;
  return new NextResponse(body, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
