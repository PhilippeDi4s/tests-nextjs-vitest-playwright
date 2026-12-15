export function sanitizeString(string: string): string {
  return !string || typeof string !== "string" ? "" : string.trim().normalize();
}
