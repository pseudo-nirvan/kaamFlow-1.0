/**
 * src/types/api.types.ts
 *
 * Shared API response envelope types.
 * Used by all route handlers for consistent response shapes.
 */

// ---- Success response ---------------------------------------------------

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  data: T;
  /** Optional pagination metadata */
  meta?: {
    page: number;
    limit: number;
    total: number;
  };
}

// ---- Error response -----------------------------------------------------

export interface ApiErrorResponse {
  success: false;
  error: string;
  /** Optional field-level validation errors */
  details?: Record<string, string>;
}

// ---- Health response (special case, no data wrapper) --------------------

export interface HealthResponse {
  success: true;
  service: string;
  status: 'healthy' | 'degraded' | 'unhealthy';
}
