/**
 * Server-only environment configuration.
 * Never import this module from client components.
 */

function optionalEnv(key: string, fallback = ""): string {
  return process.env[key] ?? fallback;
}

function parsePort(value: string): number {
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT value "${value}". Expected an integer from 1 to 65535.`);
  }
  return port;
}

export const env = {
  port: parsePort(optionalEnv("PORT", "8000")),
  frontendOrigin: optionalEnv("FRONTEND_ORIGIN", "http://localhost:3000"),
  supabaseUrl: optionalEnv("SUPABASE_URL"),
  supabaseServiceRoleKey: optionalEnv("SUPABASE_SERVICE_ROLE_KEY"),
  openaiApiKey: optionalEnv("OPENAI_API_KEY"),
  isProd: process.env.NODE_ENV === "production",
} as const;

/**
 * Validate credentials required for production persistence.
 * AI credentials remain optional so the API can start when voice features
 * are not configured.
 */
export function validateProductionEnv(): void {
  if (!env.isProd) return;

  const missing: string[] = [];
  if (!env.supabaseUrl) missing.push("SUPABASE_URL");
  if (!env.supabaseServiceRoleKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");

  if (missing.length > 0) {
    throw new Error(
      `Missing required production environment variable(s): ${missing.join(", ")}`,
    );
  }

  try {
    new URL(env.supabaseUrl);
  } catch {
    throw new Error("SUPABASE_URL must be a valid absolute URL.");
  }
}
