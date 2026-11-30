/**
 * src/lib/validation.ts
 *
 * Lightweight validation utilities.
 * No external schema library yet — kept minimal for the foundation.
 * Replace with Zod when business logic is added.
 */

// ---- String helpers -----------------------------------------------------

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidPhoneIN(phone: string): boolean {
  // Indian mobile numbers: 10 digits starting with 6-9
  return /^[6-9]\d{9}$/.test(phone.trim());
}

// ---- Object helpers ------------------------------------------------------

export function requireFields<T extends object>(
  body: unknown,
  fields: (keyof T)[]
): { valid: true; data: T } | { valid: false; missing: string[] } {
  if (typeof body !== 'object' || body === null) {
    return { valid: false, missing: fields as string[] };
  }
  const missing = fields.filter(
    (f) => !isNonEmptyString((body as Record<string, unknown>)[f as string])
  );
  if (missing.length > 0) {
    return { valid: false, missing: missing as string[] };
  }
  return { valid: true, data: body as T };
}
