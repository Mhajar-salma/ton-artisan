export function sanitizeText(value = '') {
  return value.replace(/[<>]/g, '').trim();
}