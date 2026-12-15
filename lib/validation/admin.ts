import { z } from "zod";
import { texteCourt, texteFacultatif, uuid } from "./communs";

export const STATUTS_LISTE_ATTENTE = ["nouveau", "contacte", "qualifie", "planifie", "client", "abandonne"] as const;
export const LIBELLES_STATUT_LISTE: Record<(typeof STATUTS_LISTE_ATTENTE)[number], string> = {
  nouveau: "Nouveau",
  contacte: "Contacté",
  qualifie: "Qualifié",
  planifie: "Planifié",
  client: "Client",
  abandonne: "Abandonné",
};

export const schemaMajListeAttente = z.object({
  id: uuid,
  statut: z.enum(STATUTS_LISTE_ATTENTE),
  date_demarrage_annoncee: z
    .string()
    .trim()
    .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Date au format AAAA-MM-JJ.")
    .transform((v) => (v === "" ? null : v)),
  note_interne: texteFacultatif(4000).transform((v) => v || null),
});

export const schemaStatutBoutiqueAdmin = z.object({
  id: uuid,
  statut: z.enum(["suspendue", "brouillon"]),
});

const mesure = z.object({
  indicateur: texteCourt(1, 120),
  avant: texteCourt(1, 60),
  apres: texteCourt(1, 60),
  periode: texteCourt(1, 120),
});

export const schemaEtudeDeCas = z
  .object({
    slug: z.string().trim().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Minuscules, chiffres et tirets.").max(80),
    nom_client: texteCourt(1, 120),
    activite: texteFacultatif(200),
    metier: z.enum(["beaute", "mode", "restauration", "rendez_vous", "autre", ""]),
    formule: z.enum(["standard", "pro", "premium", ""]),
    probleme: texteFacultatif(4000),
    solution: texteFacultatif(4000),
    temoignage: texteFacultatif(2000),
    /** Date de l'accord écrit du client (AAAA-MM-JJ). Obligatoire pour publier. */
    accord_client_le: z
      .string()
      .trim()
      .refine((v) => v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "Date au format AAAA-MM-JJ."),
    publie: z.boolean(),
    mesures: z.array(mesure).max(12),
  })
  .superRefine((e, ctx) => {
    if (e.publie && e.accord_client_le === "") {
      ctx.addIssue({
        code: "custom",
        path: ["accord_client_le"],
        message: "Publication impossible sans la date de l'accord écrit du client.",
      });
    }
  });

export const schemaPublicationEtude = z.object({ id: uuid, publie: z.boolean() });
