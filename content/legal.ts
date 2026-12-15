import { CONTACTS, SITE } from "@/lib/config/marque";

/*
 * NOTES POUR L'ÉQUIPE (ne pas publier)
 * -------------------------------------
 * Les trois textes de ce fichier (mentions légales, confidentialité, conditions d'utilisation) sont des TEXTES DE BASE
 * rédigés sans avis juridique. Ils sont À FAIRE RELIRE PAR UN JURISTE béninois avant la mise en ligne publique.
 * Points précis à faire vérifier :
 *  1. Références légales : le texte cite la législation béninoise sur les données à caractère personnel (Code du numérique)
 *     et l'Autorité de protection des données personnelles (APDP). Vérifier l'intitulé exact, les numéros d'articles
 *     et les formalités obligatoires (déclaration, autorisation) avant de les citer plus précisément.
 *  2. Aucun numéro d'enregistrement, de déclaration APDP, de RCCM ou d'IFU n'est inventé : les champs sont à renseigner.
 *  3. Durées de conservation (confidentialité) : valeurs PROPOSÉES (24 mois liste d'attente), à décider par les associés.
 *  4. Responsabilité, droit applicable et tribunal compétent (conditions) : à valider.
 *  5. Outil de mesure d'audience : le texte dit « statistiques simples, sans cookie publicitaire ». À confirmer selon l'outil retenu.
 *  6. Sous-traitants cités (hébergement, base de données) : à confirmer et à nommer quand les contrats sont signés.
 */

export const A_RENSEIGNER = "[À renseigner]";

export interface SectionTexte {
  titre: string;
  paragraphes?: string[];
  liste?: string[];
}

export interface PageLegale {
  titre: string;
  miseAJour: string;
  intro?: string;
  sections: SectionTexte[];
}

const N = SITE.nom;
const COURRIEL = CONTACTS.email || A_RENSEIGNER;
const MISE_A_JOUR = "Dernière mise à jour : 11 décembre 2026";

export const MENTIONS_LEGALES: PageLegale = {
  titre: "Mentions légales",
  miseAJour: MISE_A_JOUR,
  sections: [
    {
      titre: "Éditeur du site",
      liste: [
        `Nom de l'éditeur : ${N}`,
        `Forme juridique : ${A_RENSEIGNER}`,
        `Adresse du siège : ${A_RENSEIGNER}, ${SITE.ville}, ${SITE.pays}`,
        `Numéro d'immatriculation (RCCM) : ${A_RENSEIGNER}`,
        `Numéro d'identification fiscale (IFU) : ${A_RENSEIGNER}`,
        `Responsable de la publication : ${A_RENSEIGNER}`,
      ],
    },
    {
      titre: "Contact",
      liste: [
        `Courriel : ${COURRIEL}`,
        `WhatsApp : ${CONTACTS.whatsapp ? `+${CONTACTS.whatsapp}` : A_RENSEIGNER}`,
      ],
    },
    {
      titre: "Hébergement",
      liste: [
        `Hébergeur du site : ${A_RENSEIGNER}`,
        `Hébergeur de la base de données : ${A_RENSEIGNER}`,
      ],
    },
    {
      titre: "Protection des données personnelles",
      paragraphes: [
        `${N} traite des données personnelles dans le respect de la législation béninoise applicable. Les démarches auprès de l'Autorité de protection des données personnelles (APDP) sont indiquées ici quand elles sont accomplies : ${A_RENSEIGNER}.`,
        "Le détail des données collectées et de vos droits se trouve dans la politique de confidentialité.",
      ],
    },
    {
      titre: "Propriété intellectuelle",
      paragraphes: [
        `Les textes, la mise en page et les éléments graphiques du site sont la propriété de ${N}, sauf mention contraire. Les photos, logos et textes des boutiques créées sur la plateforme appartiennent à leurs propriétaires respectifs. Toute reproduction sans autorisation écrite est interdite.`,
      ],
    },
    {
      titre: "Contenus d'exemple",
      paragraphes: [
        "Les boutiques et les contenus signalés « Exemple » ou « Boutique d'exemple » sont créés pour la démonstration. Les commerces, les produits et les prix qu'ils montrent n'existent pas.",
      ],
    },
  ],
};

export const CONFIDENTIALITE: PageLegale = {
  titre: "Politique de confidentialité",
  miseAJour: MISE_A_JOUR,
  intro: `Cette page explique quelles informations ${N} recueille, pourquoi, combien de temps nous les gardons, et comment vous pouvez les consulter ou les faire supprimer. Nous traitons ces données conformément à la législation béninoise sur la protection des données à caractère personnel.`,
  sections: [
    {
      titre: "Qui est responsable de vos données",
      paragraphes: [
        `${N}, ${SITE.ville}, ${SITE.pays}, est responsable des données recueillies sur ce site. Pour toute question : ${COURRIEL}, ou sur WhatsApp.`,
        "Quand vous commandez dans la boutique d'un vendeur, c'est ce vendeur qui décide de l'usage de vos informations de commande. La plateforme les conserve pour son compte et ne s'en sert pas à d'autres fins.",
      ],
    },
    {
      titre: "Les informations que nous recueillons",
      liste: [
        "Liste d'attente : votre prénom et nom, votre numéro WhatsApp, votre activité, vos canaux de vente, votre ville, la voie qui vous intéresse, votre budget mensuel si vous l'indiquez, et votre message.",
        "Compte vendeur : votre adresse courriel (pour la connexion), le nom et les informations de votre boutique, vos produits et vos photos.",
        "Commandes passées dans une boutique : le nom du client, son quartier, son numéro s'il le donne, le contenu de la commande.",
        "Données techniques : des informations simples de fonctionnement du site et des statistiques de fréquentation, sans cookie publicitaire.",
      ],
    },
    {
      titre: "Pourquoi nous les utilisons",
      liste: [
        "Répondre à votre demande et vous contacter au sujet de la plateforme.",
        "Faire fonctionner votre boutique et transmettre les commandes à son vendeur.",
        "Régler nos prix et nos modèles sur les besoins réels des commerçants.",
        "Assurer la sécurité du service et empêcher les abus.",
      ],
      paragraphes: [
        "Nous ne vendons pas vos données. Nous ne les partageons pas avec d'autres entreprises à des fins de publicité.",
      ],
    },
    {
      titre: "Sur quelle base",
      paragraphes: [
        "Votre consentement, que vous donnez en cochant la case du formulaire de liste d'attente, et l'exécution du service que vous demandez (compte vendeur, commande). Vous pouvez retirer votre consentement à tout moment.",
      ],
    },
    {
      titre: "Combien de temps nous les gardons",
      liste: [
        "Liste d'attente : 24 mois après notre dernier échange, ou jusqu'à votre demande de suppression.",
        "Compte vendeur et boutique : tant que le compte existe. À la suppression du compte, les données de la boutique sont supprimées.",
        "Commandes : tant que la boutique existe, le vendeur pouvant les exporter à tout moment.",
      ],
    },
    {
      titre: "Qui peut y accéder",
      paragraphes: [
        `Les personnes de ${N} qui en ont besoin pour vous répondre. Nos prestataires techniques (hébergement du site, base de données) les traitent pour notre compte, sans les utiliser pour eux-mêmes. Certains de ces prestataires peuvent être situés hors du Bénin. Dans ce cas, nous nous assurons que la protection reste suffisante.`,
      ],
    },
    {
      titre: "Vos droits",
      paragraphes: [
        "Vous pouvez demander à tout moment : à voir les informations que nous avons sur vous, à les corriger, à les supprimer, à vous opposer à leur usage, ou à les recevoir sous une forme exploitable. Écrivez-nous, nous répondons dans un délai raisonnable. Un vendeur peut aussi exporter et supprimer lui-même les données de sa boutique depuis ses paramètres.",
        "Si vous pensez que vos droits ne sont pas respectés, vous pouvez saisir l'Autorité de protection des données personnelles (APDP) du Bénin.",
      ],
    },
    {
      titre: "Cookies",
      paragraphes: [
        "Nous utilisons seulement ce qui est nécessaire au fonctionnement du site (par exemple pour garder votre connexion) et des statistiques simples. Votre choix sur le bandeau d'information est gardé sur votre appareil. Nous n'utilisons aucun cookie publicitaire.",
      ],
    },
    {
      titre: "Sécurité",
      paragraphes: [
        "Les données sont stockées sur des services sécurisés, avec des accès limités. Aucun système n'est parfait : si un incident touchait vos données, nous vous préviendrions.",
      ],
    },
    {
      titre: "Changements de cette page",
      paragraphes: [
        "Si cette politique change de façon importante, nous l'indiquons sur cette page, avec la date de mise à jour.",
      ],
    },
  ],
};

export const CONDITIONS: PageLegale = {
  titre: "Conditions d'utilisation",
  miseAJour: MISE_A_JOUR,
  intro: `Ces conditions s'appliquent à l'utilisation du service de boutique en ligne proposé par ${N} (voie « Je crée moi-même »). L'accompagnement d'agence fait l'objet d'un contrat écrit séparé, remis avant toute signature.`,
  sections: [
    {
      titre: "Le service",
      paragraphes: [
        `${N} met à votre disposition un outil pour créer une boutique en ligne, y présenter vos produits ou vos services, et recevoir des commandes sous forme de message WhatsApp prérempli. Vous restez le vendeur : le contrat de vente est conclu entre vous et votre client.`,
      ],
    },
    {
      titre: "Votre compte",
      paragraphes: [
        "Vous vous connectez avec votre adresse courriel. Vous devez donner des informations exactes et garder l'accès à votre compte pour vous. Vous êtes responsable de ce qui se passe depuis votre compte.",
      ],
    },
    {
      titre: "Paiements",
      paragraphes: [
        `Aucun paiement ne passe par ${N}. Vos clients vous paient directement (mobile money, paiement à la livraison ou espèces), selon ce que vous indiquez dans votre boutique. ${N} n'est pas partie à ces paiements et ne peut en garantir ni la réception ni le remboursement.`,
      ],
    },
    {
      titre: "Vos contenus",
      paragraphes: [
        "Les textes, photos et logos que vous publiez restent les vôtres. Vous nous autorisez seulement à les afficher pour faire fonctionner votre boutique. Vous garantissez que vous avez le droit de les utiliser.",
      ],
    },
    {
      titre: "Ce qui est interdit",
      liste: [
        "Vendre des produits ou des services interdits par la loi.",
        "Tromper les clients : fausses informations, faux prix, faux avis, usurpation du nom d'une autre personne ou d'un autre commerce.",
        "Publier des contenus choquants, haineux ou qui portent atteinte aux droits d'autrui.",
        "Chercher à perturber le service ou à accéder aux données d'autres vendeurs.",
      ],
    },
    {
      titre: "Suspension",
      paragraphes: [
        `${N} peut suspendre une boutique qui ne respecte pas ces conditions, après vous avoir écrit quand c'est possible. En cas d'abus grave, la suspension peut être immédiate.`,
      ],
    },
    {
      titre: "Vos données",
      paragraphes: [
        "Vous pouvez exporter les produits, les commandes et les contacts de votre boutique, et supprimer votre compte avec ses données, depuis vos paramètres. Le traitement des données personnelles est décrit dans la politique de confidentialité.",
      ],
    },
    {
      titre: "Disponibilité du service",
      paragraphes: [
        `Nous faisons au mieux pour que le service soit disponible, mais nous ne pouvons pas promettre qu'il fonctionne sans interruption. Le lien WhatsApp ouvre l'application du client : ${N} ne sait pas si le message est réellement envoyé.`,
      ],
    },
    {
      titre: "Responsabilité",
      paragraphes: [
        `${N} n'est pas responsable du contenu des boutiques, de la qualité des produits vendus, ni des litiges entre un vendeur et ses clients. Dans la mesure permise par la loi, notre responsabilité est limitée aux dommages directs causés par une faute de notre part.`,
      ],
    },
    {
      titre: "Changements",
      paragraphes: [
        "Nous pouvons modifier ces conditions. En cas de changement important, nous vous prévenons avant qu'il s'applique. Continuer à utiliser le service après cette date vaut acceptation.",
      ],
    },
    {
      titre: "Droit applicable",
      paragraphes: [
        `Ces conditions sont régies par le droit béninois. En cas de désaccord, nous cherchons d'abord une solution à l'amiable. À défaut, les tribunaux compétents du Bénin sont saisis. Contact : ${COURRIEL}.`,
      ],
    },
  ],
};
