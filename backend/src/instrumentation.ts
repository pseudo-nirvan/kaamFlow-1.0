/**
 * Next.js server instrumentation.
 * Runs during server startup and fails fast when production configuration
 * is incomplete. Local development does not require Supabase/OpenAI keys.
 */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { validateProductionEnv } = await import("./config/env");
    validateProductionEnv();
  }
}
