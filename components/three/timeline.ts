/** Fonctions de temps : toute l'animation est une fonction pure de t (secondes), donc enregistrable image par image. */
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** Progression 0..1 entre les instants a et b. */
export const phase = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** Arrivée avec un très léger dépassement (ressort peu rebondissant). */
export const easeOutBack = (x: number, s = 1.15) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2);
/** Durée de l'intro avant l'état de repos. */
export const DUREE_INTRO = 7;
