import { SITE } from "@/lib/config/marque";

/** Page À propos (COPY.md 2). Rien n'est inventé sur l'équipe : la présentation des fondateurs reste à fournir par les associés. */

const N = SITE.nom;

export const A_PROPOS = {
  titre: "Une agence de Cotonou, faite pour les petits entrepreneurs.",
  histoire: {
    titre: "Notre histoire",
    paragraphes: [
      "Nous avons remarqué la même chose partout : beaucoup de commerçants vendent déjà sur WhatsApp, TikTok ou Instagram, mais les commandes se mélangent, certaines se perdent, et rien ne rassure vraiment un nouveau client. Un site classique, lui, coûte souvent une grosse somme d'un coup, et demande du temps que personne n'a.",
      `${N} est née pour cela : donner à chaque petit entrepreneur une vraie présence en ligne, avec un abonnement mensuel simple, ou avec une boutique qu'il crée lui-même en quelques minutes.`,
    ],
  },
  mission: {
    titre: "Notre mission",
    texte:
      "Aider les petits entrepreneurs à avoir une vraie présence en ligne, à recevoir plus de commandes ou de rendez-vous, et à mieux s'organiser, sans payer une grosse somme au départ.",
  },
  valeurs: {
    titre: "Nos valeurs",
    elements: [
      { titre: "Simplicité.", texte: "Tout est expliqué clairement, sans mots compliqués." },
      { titre: "Accessibilité.", texte: "Des prix que les petits entrepreneurs peuvent payer." },
      { titre: "Fiabilité.", texte: "Nous respectons nos délais et nos engagements." },
      { titre: "Qualité.", texte: "Votre boutique reste en brouillon tant que vous ne l'avez pas mise en ligne." },
      {
        titre: "Innovation.",
        texte: "Nous proposons des fonctions utiles auxquelles vous ne pensiez pas.",
      },
      {
        titre: "Transparence.",
        texte:
          "Le nom de domaine est à vous, et vous pouvez racheter votre site à un prix connu d'avance.",
      },
    ],
  },
  distinction: {
    titre: "Ce qui nous distingue",
    elements: [
      "Un abonnement mensuel au lieu d'un gros paiement unique.",
      "Des services en plus du site : photos, contenus, réseaux sociaux.",
      "Un suivi régulier : hébergement, maintenance, assistance.",
      "Vous restez propriétaire de votre nom de domaine et de vos contenus.",
    ],
  },
  etat: {
    titre: "Où nous en sommes",
    texte:
      "Nous venons de démarrer. Nous préparons nos premières boutiques avec des entrepreneurs de notre entourage, et nous mesurerons avec eux les vrais résultats avant et après. Quand ils seront prêts, nous les publierons ici, avec l'accord de chacun. D'ici là, nous ne montrons aucun chiffre que nous n'avons pas.",
  },
  appel: {
    titre: "Parlons de votre activité.",
    listeAttente: { libelle: "Rejoindre la liste d'attente", href: "/liste-attente" },
    whatsapp: "Écrire sur WhatsApp",
  },
};
