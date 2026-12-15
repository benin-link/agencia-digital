import { SITE } from "@/lib/config/marque";
import type { ElementIcone } from "@/components/marketing/Section";

/** Textes de la page d'accueil, dans l'ordre de COPY.md (1.1 à 1.12). Le nom vient de lib/config/marque.ts. */

const N = SITE.nom;

export const HERO = {
  titre: "Votre boutique en ligne prête en quelques minutes, avec commande par WhatsApp.",
  motCle: "WhatsApp",
  sousTitre: `Vous montrez vos produits, vos clients vous écrivent sur WhatsApp avec la commande déjà remplie, et vous êtes payé par mobile money. Vous la créez vous-même, ou ${N} la fait pour vous.`,
  ctaPrincipal: { libelle: "Créer ma boutique", href: "/vendeur/creer" },
  ctaSecondaire: { libelle: "Voir comment ça marche", href: "#comment-ca-marche" },
  ligne: "Pensé pour les petits commerçants de Cotonou. Commencez sans gros paiement.",
  surtitre: "Boutique en ligne et commande WhatsApp, à Cotonou",
  legendeScene: "Boutique d'exemple, créée pour la démonstration. Produits, prix et client fictifs.",
  parcours: [
    "Le client choisit dans votre boutique.",
    "Il appuie sur Commander : le message WhatsApp s'ouvre, déjà rempli.",
    "Vous confirmez, il paie comme il a l'habitude.",
  ],
};

export const PAIEMENTS = {
  titre: "Vos clients paient comme ils ont *l'habitude* de payer.",
  texte:
    "Mobile money, paiement à la livraison ou en espèces : vous choisissez ce que vous acceptez. Chaque commande arrive avec le nom du client, ce qu'il a commandé et son numéro.",
  titrePanneau: "Comment le client paie",
  moyens: [
    {
      icone: "paiement",
      titre: "Mobile money.",
      texte:
        "Vos clients envoient l'argent depuis leur téléphone. Vous voyez la commande et vous confirmez la réception.",
    },
    {
      icone: "livraison",
      titre: "Paiement à la livraison.",
      texte: "Pour ceux qui préfèrent payer quand ils reçoivent.",
    },
    {
      icone: "especes",
      titre: "Espèces en boutique.",
      texte: "Le client commande à l'avance, il paie en venant chercher.",
    },
  ] satisfies ElementIcone[],
  mention: "Les opérateurs proposés dépendent de ce qui est disponible au moment de votre inscription.",
};

export const TOUT_EN_UN = {
  titre: "Tout ce qu'il faut pour vendre, au *même endroit*.",
  introduction: "Plus besoin de jongler entre un carnet, des captures d'écran et dix conversations.",
  elements: [
    {
      icone: "catalogue",
      titre: "Catalogue de produits.",
      texte: "Ajoutez une photo, un nom, un prix. C'est tout.",
    },
    {
      icone: "whatsapp",
      titre: "Commande par WhatsApp.",
      texte:
        "Le client appuie sur un bouton, un message prêt à envoyer s'ouvre avec sa commande.",
    },
    {
      icone: "paiement",
      titre: "Paiement mobile money.",
      texte: "Vos clients paient avec leur téléphone.",
    },
    {
      icone: "suivi",
      titre: "Suivi des commandes.",
      texte: "Reçue, confirmée, livrée : vous voyez où en est chaque commande.",
    },
    {
      icone: "lien",
      titre: "Adresse à vous.",
      texte: "Votre boutique a son lien à partager sur WhatsApp, TikTok et Instagram.",
    },
    {
      icone: "telephone",
      titre: "Affichage sur téléphone.",
      texte: "Vos clients achètent depuis leur téléphone, sans zoomer ni se perdre.",
    },
    {
      icone: "domaine",
      titre: "Nom de domaine à votre nom.",
      texte: "Avec la formule gérée, le domaine est enregistré à votre nom dès le départ.",
    },
    {
      icone: "assistance",
      titre: "Assistance sur WhatsApp.",
      texte: "Une question, un blocage : vous nous écrivez.",
    },
  ] satisfies ElementIcone[],
};

export const AVANT_APRES = {
  titre: "Avant, les commandes se perdent. Après, elles *s'alignent*.",
  mention: "Situation type, donnée à titre d'exemple. Ce n'est pas le résultat d'un client précis.",
  libelleExemple: "Exemple",
  libelleBascule: "Comparer la situation avant et après",
  avant: {
    titre: "Avant",
    lignes: [
      "Vos prix sont dans des messages que personne ne retrouve.",
      "Les commandes arrivent en vrac dans WhatsApp, TikTok et Instagram.",
      "Vous répondez « c'est combien ? » vingt fois par jour.",
      "Un client demande où en est sa commande, vous cherchez.",
      "Vous n'avez rien à montrer pour rassurer un nouveau client.",
    ],
  },
  apres: {
    titre: "Après",
    lignes: [
      "Vos prix sont sur une page claire que vous partagez en un lien.",
      "Chaque commande arrive avec les détails, au même endroit.",
      "Le client voit le prix et commande seul.",
      "Vous voyez l'état de chaque commande.",
      "Vous avez une vraie boutique, avec votre nom.",
    ],
  },
  phraseFin: "Vous gardez WhatsApp. Vous ajoutez simplement de *l'ordre*.",
};

export const ETAPES = {
  titre: "Quatre étapes, et votre boutique est *en ligne*.",
  etapes: [
    {
      titre: "Choisissez un modèle.",
      texte: "Prenez celui qui ressemble à votre métier : mode, restauration, beauté, ou un autre.",
    },
    {
      titre: "Ajoutez vos produits.",
      texte: "Votre logo, vos photos, vos prix. Depuis votre téléphone si vous voulez.",
    },
    {
      titre: "Branchez WhatsApp et le paiement.",
      texte: "Indiquez votre numéro et ce que vous acceptez comme paiement.",
    },
    {
      titre: "Partagez votre lien.",
      texte: "Mettez-le dans votre statut, votre bio TikTok et Instagram, vos messages.",
    },
  ],
  phrase: `Besoin d'aide à une étape ? Écrivez-nous sur WhatsApp, ou laissez ${N} s'en occuper (voir plus bas).`,
};

export const VOIES = {
  titre: `Faites-le *vous-même*, ou laissez ${N} le faire.`,
  introduction: "Vous choisissez selon votre temps. Vous pouvez changer d'avis plus tard.",
  voies: [
    {
      titre: "Je crée moi-même",
      pourQui: "Vous avez un peu de temps et vous voulez avancer tout de suite.",
      blocs: [
        {
          titre: "Ce que vous faites",
          elements: [
            "Vous choisissez un modèle.",
            "Vous ajoutez vos produits et vos prix.",
            "Vous partagez votre lien.",
          ],
        },
        {
          titre: "Ce que vous recevez",
          elements: [
            "Une boutique avec commande WhatsApp.",
            "Un guide pas à pas.",
            "Une aide si vous êtes bloqué.",
          ],
        },
      ],
      bouton: { libelle: "Créer ma boutique", href: "/vendeur/creer" },
      photo: "une commerçante de Cotonou qui ajoute un produit depuis son téléphone",
    },
    {
      titre: "L'agence le fait pour moi",
      pourQui: "Vous n'avez pas le temps, ou vous préférez qu'on s'en charge.",
      blocs: [
        {
          titre: `Ce que fait ${N}`,
          elements: [
            "On échange avec vous sur WhatsApp pour comprendre votre activité.",
            "On prépare votre boutique à partir de vos photos et de vos textes.",
            "On la met en ligne, on vous montre comment l'utiliser, puis on la suit chaque mois.",
          ],
        },
        {
          titre: "Ce qui est inclus dans l'abonnement mensuel",
          elements: [
            "Le site, l'hébergement et la maintenance.",
            "Le nom de domaine, enregistré à votre nom.",
            "La possibilité de racheter votre site si vous arrêtez, à un prix connu d'avance.",
          ],
        },
      ],
      enPlus: {
        titre: "Services en plus, sur devis.",
        texte:
          "Photos de vos produits, contenus pour TikTok et Instagram, animation de vos pages, formation.",
      },
      bouton: { libelle: `Demander à ${N} de le faire`, href: "/liste-attente" },
    },
  ],
};

export const SECTION_MODELES = {
  voirTous: { libelle: "Voir tous les modèles", href: "/modeles" },
};

export const LISTE_ATTENTE_ACCUEIL = {
  titre: "Rejoignez la liste d'attente.",
};

export const CONTACT_ACCUEIL_TITRE = "Une question ? Écrivez-nous.";

/** Surtitres numérotés des sections de l'accueil (libellés repris de la navigation et des titres). */
export const SURTITRES = {
  paiements: { numero: "01", libelle: "Paiement" },
  toutEnUn: { numero: "02", libelle: "Tout-en-un" },
  avantApres: { numero: "03", libelle: "Avant, après" },
  etapes: { numero: "04", libelle: "Comment ça marche" },
  voies: { numero: "05", libelle: "Deux façons de commencer" },
  modeles: { numero: "06", libelle: "Modèles" },
  tarifs: { numero: "07", libelle: "Tarifs" },
  engagements: { numero: "08", libelle: "Engagements" },
  questions: { numero: "09", libelle: "Questions" },
  listeAttente: { numero: "10", libelle: "Liste d'attente" },
};

/** Bande de mots clés sous le hero (reprend les fonctions de « Tout-en-un »). */
export const BANDE = {
  mots: [
    "Catalogue de produits",
    "Commande par WhatsApp",
    "Paiement mobile money",
    "Suivi des commandes",
    "Adresse à vous",
    "Affichage sur téléphone",
    "Assistance sur WhatsApp",
  ],
  libellePause: "Mettre en pause ou relancer le défilement des mots clés",
};

/** Appel final (reprend la phrase de fin de l'avant / après et les boutons existants). */
export const APPEL_FINAL = {
  surtitre: "Prêt quand vous l'êtes",
  titre: "Vous gardez WhatsApp. Vous ajoutez simplement de *l'ordre*.",
  texte: "Créez votre boutique vous-même, ou rejoignez la liste d'attente pour que l'agence la prépare avec vous.",
  principal: { libelle: "Créer ma boutique", href: "/vendeur/creer" },
  secondaire: { libelle: "Rejoindre la liste d'attente", href: "/liste-attente" },
};
