// Faixas salariais canônicas (10 faixas de alta procura) em módulo leve separado
// para evitar incluir o catálogo completo de profissões no bundle client-side.
export const FAIXAS_SALARIAIS_SEO: number[] = [
  3000, 4000, 5000, 6000, 7000, 8000, 10000, 12000, 15000, 20000,
];

/**
 * Retorna a faixa salarial oficial do sitemap mais próxima de um valor informado,
 * evitando que links internos apontem para URLs fora da malha canônica do Google.
 */
export function getNearestSalarioSEO(valor: number): number {
  const safeVal = Number.isFinite(valor) ? valor : 5000;
  return FAIXAS_SALARIAIS_SEO.reduce((prev, curr) =>
    Math.abs(curr - safeVal) < Math.abs(prev - safeVal) ? curr : prev
  );
}
