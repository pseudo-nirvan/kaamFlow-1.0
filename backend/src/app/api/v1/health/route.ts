import { NextResponse } from 'next/server';

/**
 * GET /api/v1/health
 *
 * Public health check endpoint.
 * Returns service name and status — no auth required.
 */
export async function GET() {
  return NextResponse.json(
    {
      success: true,
      service: 'kaamflow-backend',
      status: 'healthy',
    },
    { status: 200 }
  );
}
