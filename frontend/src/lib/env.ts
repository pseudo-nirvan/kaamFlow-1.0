/**
 * Reads the configured backend base URL without failing during build/SSR
 * when NEXT_PUBLIC_API_BASE_URL is not yet set.
 */
export function isApiConfigured(): boolean {
  const value = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  return Boolean(value);
}

/**
 * Returns the trimmed NEXT_PUBLIC_API_BASE_URL.
 * Throws only when an actual live API request is attempted without configuration.
 */
export function getApiBaseUrl(): string {
  const value = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!value) {
    throw new Error(
      "NEXT_PUBLIC_API_BASE_URL is not configured. Set it in frontend/.env.local before making live API requests.",
    );
  }
  return value.replace(/\/+$/, "");
}
