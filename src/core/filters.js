// Filtros de productos que no queremos publicar aunque tengan descuento.

/** Bebidas/jugos en polvo o instantáneos: no van a la lista. */
export const EXCLUDED_NAME_PATTERNS = [
  /\bjugos?\b[^|]*\b(en\s+)?polvo\b/i,
  /\bjugo\s+instant[aá]ne[oa]\b/i,
  /\binstant[aá]ne[oa]\b[^|]*\b(jugo|bebida|refresco)\b/i,
  /\b(jugo|bebida|refresco)\b[^|]*\binstant[aá]ne[oa]\b/i,
  /\bpolvo\s+para\s+preparar\b/i,
  /\bpara\s+preparar\s+(jugo|bebida|refresco)\b/i,
  /\bsaborizante\b/i,
  /\brefresco\b[^|]*\bpolvo\b/i,
];

export function isExcludedProduct(product, { patterns = EXCLUDED_NAME_PATTERNS } = {}) {
  const name = String(product?.name ?? product?.rawName ?? '');
  if (!name) return false;
  return patterns.some(pattern => pattern.test(name));
}
