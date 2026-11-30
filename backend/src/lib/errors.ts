/**
 * src/lib/errors.ts
 *
 * Centralised HTTP error helpers.
 * Keeps API route handlers clean and consistent.
 */

import { NextResponse } from 'next/server';
import type { ApiErrorResponse } from '@/types/api.types';

// ---- HTTP status helpers -----------------------------------------------

export function badRequest(
  message: string,
  details?: Record<string, string>,
): NextResponse<ApiErrorResponse> {
  return NextResponse.json<ApiErrorResponse>(
    details ? { success: false, error: message, details } : { success: false, error: message },
    { status: 400 },
  );
}

export function unauthorized(message = 'Unauthorized'): NextResponse<ApiErrorResponse> {
  return NextResponse.json<ApiErrorResponse>(
    { success: false, error: message },
    { status: 401 },
  );
}

export function notFound(message = 'Resource not found'): NextResponse<ApiErrorResponse> {
  return NextResponse.json<ApiErrorResponse>(
    { success: false, error: message },
    { status: 404 },
  );
}

export function internalError(message = 'Internal server error'): NextResponse<ApiErrorResponse> {
  return NextResponse.json<ApiErrorResponse>(
    { success: false, error: message },
    { status: 500 },
  );
}
