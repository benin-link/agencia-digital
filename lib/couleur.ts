/**
 * Contraste WCAG 2.x entre deux couleurs hexadécimales (#RRGGBB ou #RGB).
 * Sert à choisir automatiquement un texte encre ou crème sur la couleur choisie par un vendeur.
 */

function canaux(hex: string): [number, number, number] | null {
  const h = hex.trim().replace(/^#/, "");
  const plein = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (!/^[0-9a-fA-F]{6}$/.test(plein)) return null;
  return [0, 2, 4].map((i) => parseInt(plein.slice(i, i + 2), 16) / 255) as [number, number, number];
}

export function luminance(hex: string): number | null {
  const c = canaux(hex);
  if (!c) return null;
  const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contraste(a: string, b: string): number | null {
  const la = luminance(a);
  const lb = luminance(b);
  if (la === null || lb === null) return null;
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export const ENCRE = "#15190F";
export const CREME = "#FCF9F1";

/** Texte le plus lisible (encre ou crème) sur un fond donné. Couleur invalide : crème (fond par défaut vert forêt). */
export function texteSur(fond: string): typeof ENCRE | typeof CREME {
  const avecCreme = contraste(CREME, fond);
  const avecEncre = contraste(ENCRE, fond);
  if (avecCreme === null || avecEncre === null) return CREME;
  return avecCreme >= avecEncre ? CREME : ENCRE;
}
