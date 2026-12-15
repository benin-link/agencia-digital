/**
 * Services liés (docs/ARCHITECTURE.md 1.1, COPY.md 1.6 « Services en plus, sur devis »).
 * Aucun prix : tout est sur devis. Les descriptions restent générales tant que l'offre n'est pas détaillée par les associés.
 */

export const SERVICES = {
  titre: "Des services en plus du site, sur devis.",
  introduction:
    "Votre boutique n'est qu'un début. Si vous voulez de l'aide pour la remplir et la faire connaître, nous pouvons nous en charger. Chaque service est chiffré à part, avant que vous ne vous engagiez.",
  elements: [
    {
      icone: "photo" as const,
      titre: "Photos de vos produits",
      texte:
        "Des photos prises par notre équipe, avec vos produits, pour que votre boutique montre la réalité.",
    },
    {
      icone: "whatsapp" as const,
      titre: "Contenus pour TikTok et Instagram",
      texte: "Des publications préparées avec vous, qui renvoient vers votre boutique.",
    },
    {
      icone: "lien" as const,
      titre: "Animation de vos pages",
      texte: "Nous publions et répondons pour vous, selon un rythme que nous fixons ensemble.",
    },
    {
      icone: "assistance" as const,
      titre: "Formation",
      texte:
        "Une séance pour apprendre à gérer vos produits et vos commandes depuis votre téléphone.",
    },
    {
      icone: "suivi" as const,
      titre: "Rapports",
      texte: "Un point régulier, simple, sur l'activité de votre boutique.",
    },
  ],
  mention:
    "Aucun prix n'est publié : nous vous remettons un devis écrit, et vous décidez ensuite.",
  libelleDevis: "Demander un devis",
};
