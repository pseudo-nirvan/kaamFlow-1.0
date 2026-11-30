/**
 * Lightweight validation helpers shared by API route handlers.
 */

export function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Accept common Indian mobile formats:
 * 9876543210, 919876543210, +919876543210, and values with spaces/hyphens.
 * This intentionally validates mobile numbers, not landlines.
 */
export function isValidPhoneIN(phone: string): boolean {
  if (typeof phone !== "string") return false;
  const normalized = phone.trim().replace(/[\s()-]/g, "").replace(/^\+/, "");
  const nationalNumber =
    normalized.startsWith("91") && normalized.length === 12
      ? normalized.slice(2)
      : normalized;

  return /^[6-9]\d{9}$/.test(nationalNumber);
}

export type RequiredFieldResult<T extends object> =
  | { valid: true; data: T }
  | { valid: false; missing: string[] };

/**
 * Checks that an object contains the requested fields.
 * String fields must be non-empty; other field types only need to be present.
 */
export function requireFields<T extends object>(
  body: unknown,
  fields: (keyof T)[],
): RequiredFieldResult<T> {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return { valid: false, missing: fields.map(String) };
  }

  const record = body as Record<string, unknown>;
  const missing = fields
    .filter((field) => {
      const value = record[String(field)];
      if (value === null || value === undefined) return true;
      return typeof value === "string" && value.trim().length === 0;
    })
    .map(String);

  return missing.length > 0
    ? { valid: false, missing }
    : { valid: true, data: body as T };
}

export type JsonBodyResult<T = unknown> =
  | { valid: true; data: T }
  | { valid: false; error: string };

/**
 * Safely parse a JSON request body, handling empty and malformed payloads.
 */
export async function parseJsonBody<T = unknown>(
  request: Request,
): Promise<JsonBodyResult<T>> {
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return { valid: false, error: "Unable to read request body" };
  }

  if (raw.trim().length === 0) {
    return { valid: false, error: "Request body cannot be empty" };
  }

  try {
    const parsed = JSON.parse(raw) as T;
    if (typeof parsed !== "object" || parsed === null) {
      return { valid: false, error: "Request body must be a JSON object or array" };
    }
    return { valid: true, data: parsed };
  } catch {
    return { valid: false, error: "Malformed JSON in request body" };
  }
}
