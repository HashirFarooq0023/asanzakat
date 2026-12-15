/**
 * Sanitizes a numeric input so negative, NaN, or Infinity values become 0.
 */
export function sanitizeNonNegativeNumber(value: unknown): number {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : 0;
  }
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) return 0;
    const parsed = Number(trimmed);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  }
  return 0;
}

/**
 * Clamps a gold karat value to a valid range [1, 24].
 */
export function sanitizeKarat(karat: unknown): number {
  const num = sanitizeNonNegativeNumber(karat);
  if (num <= 0) return 22;
  if (num > 24) return 24;
  return num;
}

/**
 * Formats a number in Pakistani Rupees (PKR) with clear grouping.
 */
export function formatPKR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `PKR ${safe.toLocaleString("en-PK")}`;
}

/**
 * Formats weight cleanly up to 3 decimal places without trailing zeros.
 */
export function formatWeight(weight: number): string {
  const safe = sanitizeNonNegativeNumber(weight);
  return Number(safe.toFixed(3)).toString();
}
