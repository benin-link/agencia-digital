import { z } from "zod";

// Messages par défaut en français (les schémas précisent les plus fréquents).
z.config(z.locales.fr());

/** Retire les accents (comparaisons et slugs). */
export function sansAccents(s: string): string {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

/** Supprime les caractères de contrôle (sauf saut de ligne) qui n'ont rien à faire dans un texte saisi. */
export function nettoyerTexte(s: string): string {
  return s.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, "").trim();
}

export const texteCourt = (min: number, max: number) =>
  z
    .string({ message: "Ce champ est nécessaire pour continuer." })
    .transform(nettoyerTexte)
    .pipe(
      z
        .string()
        .min(min, min <= 1 ? "Ce champ est nécessaire pour continuer." : `Au moins ${min} caractères.`)
        .max(max, `Ce texte est trop long (${max} caractères au plus).`),
    );

/** Texte facultatif : chaîne vide, null ou absent deviennent "". */
export const texteFacultatif = (max: number) =>
  z
    .string()
    .nullish()
    .transform((v) => (v == null ? "" : nettoyerTexte(v)))
    .pipe(z.string().max(max, `Ce texte est trop long (${max} caractères au plus).`));

export const uuid = z.string().regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/);
