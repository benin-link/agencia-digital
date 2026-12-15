/** Modèles par métier (COPY.md 1.7). Les 8 modèles viennent de la rédaction et restent à valider par les associés. */

export interface Modele {
  slug: string;
  nom: string;
  pourQui: string;
  misEnAvant: string;
  /** Description de la capture attendue pour l'emplacement PhotoSlot. */
  descriptionCapture: string;
  /** Slug d'une boutique de démonstration réelle (table boutiques, est_demo), quand elle existe. */
  boutiqueDemo?: string;
}

export const MODELES: Modele[] = [
  {
    slug: "mode",
    nom: "Mode et vêtements",
    pourQui: "Boutiques de vêtements, tissus, accessoires, créateurs",
    misEnAvant:
      "De grandes photos, les tailles et les couleurs, un bouton de commande par article.",
    descriptionCapture: "le modèle Mode et vêtements, vu sur téléphone",
    boutiqueDemo: "demo-mode",
  },
  {
    slug: "restauration",
    nom: "Restauration et plats",
    pourQui: "Cuisinières, traiteurs, pâtisseries, restaurants",
    misEnAvant:
      "Le menu du jour, les prix, la livraison, la commande par WhatsApp avant midi.",
    descriptionCapture: "le modèle Restauration et plats, vu sur téléphone",
    boutiqueDemo: "demo-restauration",
  },
  {
    slug: "beaute",
    nom: "Beauté et coiffure",
    pourQui: "Salons, maquilleuses, onglerie, soins",
    misEnAvant: "Vos prestations, vos tarifs, la demande de rendez-vous.",
    descriptionCapture: "le modèle Beauté et coiffure, vu sur téléphone",
    boutiqueDemo: "demo-beaute",
  },
  {
    slug: "lunettes",
    nom: "Lunettes et optique",
    pourQui: "Opticiens, vendeurs de lunettes",
    misEnAvant: "Le choix de montures, les photos de près, la prise de contact rapide.",
    descriptionCapture: "le modèle Lunettes et optique, vu sur téléphone",
  },
  {
    slug: "electronique",
    nom: "Électronique et réparation",
    pourQui: "Vendeurs de téléphones, accessoires, réparateurs",
    misEnAvant:
      "Les produits en stock, les services de réparation, la demande de devis.",
    descriptionCapture: "le modèle Électronique et réparation, vu sur téléphone",
  },
  {
    slug: "artisanat",
    nom: "Artisanat et créateurs",
    pourQui: "Bijoux, maroquinerie, décoration, objets faits main",
    misEnAvant: "Votre histoire, vos créations, les commandes sur mesure.",
    descriptionCapture: "le modèle Artisanat et créateurs, vu sur téléphone",
  },
  {
    slug: "services",
    nom: "Services et prestataires",
    pourQui: "Couturiers, photographes, formateurs, réparateurs",
    misEnAvant: "Ce que vous faites, comment vous contacter, comment réserver.",
    descriptionCapture: "le modèle Services et prestataires, vu sur téléphone",
  },
  {
    slug: "general",
    nom: "Boutique générale",
    pourQui: "Tout autre commerce",
    misEnAvant: "Un catalogue simple, modifiable à votre goût.",
    descriptionCapture: "le modèle Boutique générale, vu sur téléphone",
  },
];

export const MODELES_TEXTES = {
  titre: "Un modèle pour *votre métier*, à personnaliser.",
  introduction:
    "Chaque modèle est un point de départ. Vous changez les couleurs, les photos, les textes et les produits. Les modèles ci-dessous sont des exemples de présentation : les images affichées sont marquées « Exemple ».",
  mention:
    "Un métier qui n'est pas dans la liste ? Utilisez « Boutique générale » ou dites-le-nous dans la liste d'attente.",
  libelleLien: "Voir ce modèle",
  libelleExemple: "Exemple",
  legendeImageAbsente: "Capture à fournir",
  libelleBoutiqueExemple: "Voir la boutique d'exemple",
  libelleCreer: "Créer ma boutique avec ce modèle",
};

export function trouverModele(slug: string) {
  return MODELES.find((m) => m.slug === slug);
}
