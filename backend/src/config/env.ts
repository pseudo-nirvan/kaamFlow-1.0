/**
 * src/config/env.ts
 *
 * Central environment configuration.
 *
 * ⚠ï¸  Never import this in client-side code.
 *      NEXT_PUBLIC_* variables are intentionally NOT defined here —
 *      they belong in the frontend application.
 */

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function optionalEnv(key: string, fallback: string): string {
  return process.env[key] ?? fallback;
}

// ---- Server config -------------------------------------------------------

export const env = {
  /** Port the backend listens on. Default: 8000 */
  port: parseInt(optionalEnv('PORT', '8000'), 10),

  /** Allowed browser origin for CORS. Default: http://localhost:3000 */
  frontendOrigin: optionalEnv('FRONTEND_ORIGIN', 'http://localhost:3000'),

  /** Supabase project URL. Required in production. */
  supabaseUrl: optionalEnv('SUPABASE_URL', ''),

  /** Supabase service-role key. NEVER expose to the browser. */
  supabaseServiceRoleKey: optionalEnv('SUPABASE_SERVICE_ROLE_KEY', ''),

  /** OpenAI API key for voice/LLM features. Optional in development. */
  openaiApiKey: optionalEnv('OPENAI_API_KEY', ''),

  /** True when running in production. */
  isProd: process.env.NODE_ENV === 'production',
} as const;

/**
 * Call this at startup to validate required production credentials.
 * Not called automatically so dev mode can start without credentials.
 */
export function validateProductionEnv(): void {
  if (env.isProd) {
    requireEnv('SUPABASE_URL');
    requireEnv('SUPABASE_SERVICE_ROLE_KEY');
  }
}
