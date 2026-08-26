// Los códigos postales españoles tienen 5 dígitos. Los dos primeros
// corresponden a la provincia (01-52).
const CP_REGEX = /^[0-5][0-9]{4}$/;

export function isValidSpanishPostalCode(value: string): boolean {
  if (!CP_REGEX.test(value)) return false;
  const provincia = parseInt(value.slice(0, 2), 10);
  return provincia >= 1 && provincia <= 52;
}

export function sanitizePostalCode(raw: string): string {
  return raw.trim().replace(/\D/g, "").slice(0, 5);
}
