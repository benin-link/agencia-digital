import { SITE } from "@/lib/config/marque";
import { TARIFS } from "@/lib/config/tarifs";

/** Navigation, pied de page, bandeau cookies et textes communs (COPY.md 1.0, 1.13, 3.9). */

export const NAVIGATION = {
  liens: [
    { libelle: "Comment ça marche", href: "/#comment-ca-marche" },
    { libelle: "Modèles", href: "/modeles" },
    { libelle: "Tarifs", href: "/offres" },
    { libelle: "Questions", href: "/faq" },
    { libelle: "À propos", href: "/a-propos" },
  ],
  cta: { libelle: "Créer ma boutique", href: "/vendeur/creer" },
  lienSecondaire: { libelle: "Se connecter", href: "/connexion" },
  libelleMenu: "Ouvrir le menu",
  libelleFermerMenu: "Fermer le menu",
  libelleNavigation: "Navigation principale",
  libelleEvitement: "Aller au contenu",
};

export const PIED = {
  description: `${SITE.nom} aide les petits entrepreneurs de Cotonou à vendre en ligne, avec une boutique simple, des commandes par WhatsApp et le paiement par mobile money.`,
  colonnes: [
    {
      titre: "Produit",
      liens: [
        { libelle: "Comment ça marche", href: "/#comment-ca-marche" },
        { libelle: "Modèles", href: "/modeles" },
        { libelle: "Tarifs", href: "/offres" },
        { libelle: "Liste d'attente", href: "/liste-attente" },
      ],
    },
    {
      titre: "Entreprise",
      liens: [
        { libelle: "À propos", href: "/a-propos" },
        { libelle: "Nos engagements", href: "/engagements" },
        { libelle: "Contact", href: "/contact" },
        { libelle: "Questions fréquentes", href: "/faq" },
      ],
    },
    {
      titre: "Légal",
      liens: [
        { libelle: "Conditions d'utilisation", href: "/conditions" },
        { libelle: "Politique de confidentialité", href: "/confidentialite" },
        { libelle: "Mentions légales", href: "/mentions-legales" },
      ],
    },
  ],
  /** Tant que les prix ne sont pas validés, aucun montant n'est affiché : la mention le dit. */
  mentionPrix: TARIFS.valide
    ? "Les prix affichés sont des prix de départ provisoires, en FCFA."
    : "Aucun prix n'est définitif avant la fin de notre enquête. Les tarifs vous sont confirmés par écrit avant toute signature.",
  libelleNavigation: "Pied de page",
};

/** La ligne de fin reçoit l'année en paramètre : elle est calculée par la mise en page, jamais écrite en dur. */
export function ligneFin(annee: number) {
  return `© ${annee} ${SITE.nom}. ${SITE.ville}, ${SITE.pays}. Tous droits réservés.`;
}

export const COOKIES = {
  texte:
    "Nous utilisons seulement ce qui est nécessaire au fonctionnement du site. Aucun cookie publicitaire.",
  libelleAccepter: "Accepter",
  libelleRefuser: "Refuser",
  libelleRegion: "Cookies",
};
