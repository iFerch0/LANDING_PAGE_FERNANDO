import { NextResponse } from 'next/server';
import { buildLlmsTxt } from '@/data/llmsTxt';

export function GET() {
  return new NextResponse(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
