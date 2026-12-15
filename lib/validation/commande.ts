import { z } from "zod";
import { normaliserTelephone } from "@/lib/telephone";
import { texteCourt, texteFacultatif, uuid } from "./communs";

/**
 * Corps accepté par POST /api/commandes. Le navigateur n'envoie AUCUN prix :
 * uniquement des identifiants de produits et des quantités. Les noms et prix
 * sont relus en base par public.creer_commande().
 */
export const schemaCommande = z
  .object({
    boutique_id: uuid,
    type: z.enum(["commande", "rendez_vous"]),
    client_nom: texteCourt(1, 80),
    client_telephone: texteFacultatif(30),
    client_quartier: texteFacultatif(80),
    note: texteFacultatif(500),
    livraison: z.enum(["livraison", "retrait", ""]).optional().default(""),
    paiement: z.enum(["mtn_momo", "moov_money", "celtiis_cash", "especes", "autre", ""]).optional().default(""),
    /** Rendez-vous : jour AAAA-MM-JJ et heure HH:MM, heure du Bénin (UTC+1). */
    rdv_jour: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
    rdv_heure: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/).optional(),
    lignes: z
      .array(z.object({ produit_id: uuid, quantite: z.number().int().min(1).max(99) }).strict())
      .min(1)
      .max(50),
  })
  .strict()
  .transform((c, ctx) => {
    let telephone: string | null = null;
    if (c.client_telephone) {
      const r = normaliserTelephone(c.client_telephone);
      if (!r.ok) {
        ctx.addIssue({ code: "custom", path: ["client_telephone"], message: "Numéro invalide." });
        return z.NEVER;
      }
      telephone = r.numero;
    }
    // Lignes en double : on additionne les quantités (plafond 99).
    const parProduit = new Map<string, number>();
    for (const l of c.lignes) parProduit.set(l.produit_id, Math.min(99, (parProduit.get(l.produit_id) ?? 0) + l.quantite));
    const lignes = [...parProduit].map(([produit_id, quantite]) => ({ produit_id, quantite }));

    let rdv: string | null = null;
    if (c.type === "rendez_vous") {
      if (!c.rdv_jour || !c.rdv_heure) {
        ctx.addIssue({ code: "custom", path: ["rdv_jour"], message: "Choisissez un jour et une heure." });
        return z.NEVER;
      }
      const d = new Date(`${c.rdv_jour}T${c.rdv_heure}:00+01:00`);
      if (Number.isNaN(d.getTime())) {
        ctx.addIssue({ code: "custom", path: ["rdv_jour"], message: "Date invalide." });
        return z.NEVER;
      }
      rdv = d.toISOString();
    }
    return { ...c, client_telephone: telephone, lignes, rdv_souhaite_at: rdv };
  });

export type CorpsCommande = z.input<typeof schemaCommande>;

export const STATUTS_COMMANDE = ["envoyee", "confirmee", "livree", "annulee"] as const;
export const LIBELLES_STATUT_COMMANDE: Record<(typeof STATUTS_COMMANDE)[number], string> = {
  envoyee: "WhatsApp ouvert",
  confirmee: "Confirmée",
  livree: "Livrée",
  annulee: "Annulée",
};
export const schemaStatutCommande = z.object({ id: uuid, statut: z.enum(STATUTS_COMMANDE) });
