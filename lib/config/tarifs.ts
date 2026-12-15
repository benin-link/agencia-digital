/*
 * Configuration des prix, source unique de tous les montants (FCFA).
 * Règle (docs/ARCHITECTURE.md 6.4) : tant que `valide` est faux, aucun montant
 * n'est affiché. Les montants ci-dessous viennent du TDR (Annexe 1) et sont des
 * prix de départ à confirmer après l'enquête du mois 1. Ne passer `valide` à
 * true qu'après décision écrite des associés.
 */

export type Formule = "standard" | "pro" | "premium";

export interface TarifFormule {
  nom: string;
  /** Mensualité minimale en FCFA, ou null si inconnue. */
  mensualiteMin: number | null;
  /** Mensualité maximale en FCFA, égale au minimum si le montant est unique. */
  mensualiteMax: number | null;
  /** Montant de départ, formule A. Décidé après l'enquête. */
  departFormuleA: number | null;
  /** Frais de mise en route, formule B. Décidé après l'enquête. */
  fraisMiseEnRouteFormuleB: number | null;
}

export interface ConfigTarifs {
  /** Faux par défaut. Tant qu'il est faux, aucun montant n'est affiché. */
  valide: boolean;
  formules: Record<Formule, TarifFormule>;
}

export const TARIFS: ConfigTarifs = {
  valide: false,
  formules: {
    standard: {
      nom: "Standard",
      mensualiteMin: 30000,
      mensualiteMax: 30000,
      departFormuleA: null,
      fraisMiseEnRouteFormuleB: null,
    },
    pro: {
      nom: "Pro",
      mensualiteMin: 45000,
      mensualiteMax: 50000,
      departFormuleA: null,
      fraisMiseEnRouteFormuleB: null,
    },
    premium: {
      nom: "Premium",
      mensualiteMin: 70000,
      mensualiteMax: 80000,
      departFormuleA: null,
      fraisMiseEnRouteFormuleB: null,
    },
  },
};

/** Texte affiché à la place d'un montant tant que les prix ne sont pas validés. */
export const MENTION_TARIF_NON_VALIDE = "Tarif confirmé sur WhatsApp";

/**
 * Seul point d'accès aux montants pour l'interface.
 * Renvoie null tant que `valide` est faux : l'appelant affiche alors MENTION_TARIF_NON_VALIDE.
 */
export function getTarifAffichable(formule: Formule): TarifFormule | null {
  if (!TARIFS.valide) return null;
  return TARIFS.formules[formule];
}
