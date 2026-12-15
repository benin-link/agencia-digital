import type { Formule } from "@/lib/config/tarifs";
import { TARIFS } from "@/lib/config/tarifs";

/**
 * Formules d'accompagnement (COPY.md 1.8). Les montants ne sont JAMAIS saisis ici :
 * ils vivent dans lib/config/tarifs.ts et ne s'affichent que si `valide` est vrai.
 */

/**
 * Vrai quand les ventes sont ouvertes. Faux : les boutons disent « Me prévenir à l'ouverture ».
 * À passer à vrai par décision des associés, en même temps que TARIFS.valide.
 */
export const VENTES_OUVERTES = false;

export interface OffreFormule {
  formule: Formule;
  pour: string;
  inclusions: string[];
  libelleChoisir: string;
  miseEnAvant?: boolean;
}

export const FORMULES: OffreFormule[] = [
  {
    formule: "standard",
    pour: "Pour présenter votre activité.",
    libelleChoisir: "Choisir Standard",
    inclusions: [
      "Accueil, produits ou services, contact, questions fréquentes",
      "Bouton WhatsApp avec message déjà rempli",
      "Affichage adapté au téléphone",
      "Hébergement, sauvegardes, nom de domaine à votre nom",
      "Correction des erreurs",
      "2 petites modifications par mois (texte, photo, prix, horaire)",
      "Assistance WhatsApp, réponse sous 48 h",
    ],
  },
  {
    formule: "pro",
    pour: "Pour recevoir des commandes ou des rendez-vous.",
    libelleChoisir: "Choisir Pro",
    miseEnAvant: true,
    inclusions: [
      "Tout le Standard",
      "Commande ou réservation en ligne",
      "Rappels automatiques à vos clients, coût des messages compris dans la limite prévue (bientôt)",
      "4 petites modifications par mois",
      "Assistance WhatsApp, réponse sous 24 h",
      "Rapport mensuel simple",
    ],
  },
  {
    formule: "premium",
    pour: "Pour gérer et développer votre activité.",
    libelleChoisir: "Choisir Premium",
    inclusions: [
      "Tout le Pro",
      "Tableau de bord de suivi (bientôt)",
      "Fiches clients (bientôt)",
      "Fonctions sur mesure",
      "8 petites modifications par mois",
      "Une petite fonction en plus chaque trimestre",
      "Assistance WhatsApp, réponse sous 12 h",
      "Rapport mensuel détaillé",
    ],
  },
];

export const TARIFS_TEXTES = {
  titre: "Un abonnement par mois, sans *grosse somme* au départ.",
  /** Bandeau visible au-dessus des cartes. Le texte change selon que les montants sont affichés ou non. */
  bandeau: TARIFS.valide
    ? "Prix de départ, provisoires. Ils seront confirmés ou ajustés après notre enquête auprès d'entrepreneurs de Cotonou. Les inscrits sur la liste d'attente sont prévenus avant tout changement."
    : "Les prix ne sont pas encore affichés : ils seront confirmés après notre enquête auprès d'entrepreneurs de Cotonou. Inscrivez-vous sur la liste d'attente, ou écrivez-nous, pour connaître le tarif avant tout engagement.",
  introduction:
    "Ces formules sont celles de la voie « L'agence le fait pour moi ». L'abonnement comprend le site, l'hébergement et la maintenance. La voie « Je crée moi-même » est présentée à part, ses conditions seront annoncées au lancement.",
  notes: [
    "Pas inclus, sur devis : nouvelle page, grosse fonction, photos, contenus, réseaux sociaux, messages au-delà du volume prévu.",
    "Les conditions de démarrage (montant à payer au début, durée d'engagement) vous sont données par écrit avant toute signature.",
  ],
  libelleRecommande: "Recommandé",
  libelleBientot: "Bientôt",
  mentionPrix: "Prix de départ, provisoires",
  libelleProvisoire: "Provisoire",
  unite: "FCFA / mois",
  libelleDe: "de",
  libelleA: "à",
  libellePrevenir: "Me prévenir à l'ouverture",
};
