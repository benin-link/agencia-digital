import { SITE } from "@/lib/config/marque";
import type { ChampListe } from "@/components/marketing/ListeAttente";

/** Formulaire de liste d'attente (COPY.md 1.11) et messages (COPY.md 3.3, 3.4). */

const N = SITE.nom;

export const LISTE_ATTENTE = {
  titre: "Rejoignez la liste d'attente.",
  texte:
    "Dites-nous ce que vous vendez. Nous vous répondons sur WhatsApp et nous vous prévenons dès que votre place est ouverte. Ce formulaire nous aide aussi à régler les prix et les modèles sur ce dont les commerçants ont vraiment besoin.",
  bouton: "Rejoindre la liste d'attente",
  sousBouton: "Nous ne vous enverrons pas de messages sans rapport avec votre demande.",
  consentement: {
    label: `J'accepte que ${N} utilise ces informations pour me contacter au sujet de la plateforme. Mes informations ne sont pas partagées avec d'autres. Je peux demander leur suppression à tout moment.`,
  },
  mentionConfidentialite:
    "Vos informations servent uniquement à répondre à votre demande. Elles ne sont ni vendues ni partagées.",
  prefixeTelephone: "+229",
  messages: {
    obligatoire: "Ce champ est nécessaire pour continuer.",
    telephone: "Ce numéro ne semble pas correct. Vérifiez-le, par exemple 01 97 00 00 00.",
    consentement: "Ce champ est nécessaire pour continuer.",
    resume: "Quelques champs sont à corriger. Ils sont signalés plus bas.",
    succes: "Merci, c'est reçu. Nous vous écrivons sur WhatsApp dès que votre place est ouverte.",
    echec:
      "Un problème de notre côté. Réessayez dans un instant, et si cela continue, écrivez-nous sur WhatsApp.",
    libelleChoisir: "Choisissez",
    mentionObligatoire: "obligatoire",
  },
};

export const CHAMPS_LISTE_ATTENTE: ChampListe[] = [
  {
    cle: "prenom",
    type: "texte",
    label: "Votre prénom et votre nom",
    aide: "Comment doit-on vous appeler ?",
    obligatoire: true,
  },
  {
    cle: "whatsapp",
    type: "telephone",
    label: "Votre numéro WhatsApp",
    aide: "Nous vous répondons ici. Exemple : 01 97 00 00 00.",
    obligatoire: true,
  },
  {
    cle: "activite",
    type: "selection",
    label: "Quelle est votre activité ?",
    obligatoire: true,
    libellePrecision: "Précisez votre activité",
    options: [
      { valeur: "mode", libelle: "Mode et vêtements" },
      { valeur: "restauration", libelle: "Restauration et plats" },
      { valeur: "beaute", libelle: "Beauté et coiffure" },
      { valeur: "lunettes", libelle: "Lunettes et optique" },
      { valeur: "electronique", libelle: "Électronique et réparation" },
      { valeur: "artisanat", libelle: "Artisanat et créations" },
      { valeur: "services", libelle: "Services (couture, photo, formation, autre)" },
      { valeur: "autre", libelle: "Autre (précisez)", precise: true },
    ],
  },
  {
    cle: "canaux",
    type: "choix-multiple",
    label: "Où vendez-vous aujourd'hui ?",
    options: [
      { valeur: "whatsapp", libelle: "WhatsApp" },
      { valeur: "facebook", libelle: "Facebook" },
      { valeur: "instagram", libelle: "Instagram" },
      { valeur: "tiktok", libelle: "TikTok" },
      { valeur: "boutique", libelle: "En boutique ou au marché" },
      { valeur: "pas-en-ligne", libelle: "Je ne vends pas encore en ligne" },
      { valeur: "autre", libelle: "Autre" },
    ],
  },
  {
    cle: "commandes",
    type: "texte",
    label: "Comment recevez-vous vos commandes aujourd'hui ?",
    aide: "Par exemple, messages WhatsApp, appels, visites. Facultatif.",
  },
  {
    cle: "ville",
    type: "selection",
    label: "Dans quelle ville êtes-vous ?",
    obligatoire: true,
    libellePrecision: "Précisez votre ville",
    options: [
      { valeur: "cotonou", libelle: "Cotonou" },
      { valeur: "abomey-calavi", libelle: "Abomey-Calavi" },
      { valeur: "porto-novo", libelle: "Porto-Novo" },
      { valeur: "autre-benin", libelle: "Autre ville du Bénin (précisez)", precise: true },
      { valeur: "hors-benin", libelle: "En dehors du Bénin (précisez)", precise: true },
    ],
  },
  {
    cle: "voie",
    type: "choix-unique",
    label: "Quelle voie vous intéresse ?",
    obligatoire: true,
    options: [
      { valeur: "moi-meme", libelle: "Je veux créer ma boutique moi-même" },
      { valeur: "agence", libelle: `Je veux que ${N} la fasse pour moi` },
      { valeur: "ne-sait-pas", libelle: "Je ne sais pas encore" },
    ],
  },
  {
    cle: "budget",
    type: "selection",
    label: "Quel budget mensuel vous semble raisonnable ?",
    aide: "Il n'y a pas de bonne ou de mauvaise réponse. Cela nous aide à fixer des prix justes. Facultatif.",
    options: [
      { valeur: "moins-10000", libelle: "Moins de 10 000 FCFA" },
      { valeur: "10000-20000", libelle: "De 10 000 à 20 000 FCFA" },
      { valeur: "20000-30000", libelle: "De 20 000 à 30 000 FCFA" },
      { valeur: "30000-50000", libelle: "De 30 000 à 50 000 FCFA" },
      { valeur: "plus-50000", libelle: "Plus de 50 000 FCFA" },
      { valeur: "ne-sait-pas", libelle: "Je ne sais pas" },
    ],
  },
  {
    cle: "message",
    type: "zone",
    label: "Quelque chose à nous dire ?",
    aide: "Ce qui vous gêne aujourd'hui pour vendre en ligne. Facultatif.",
  },
];

export const MERCI = {
  titre: "Merci, c'est reçu.",
  texte: "Nous vous écrivons sur WhatsApp dès que votre place est ouverte.",
  libelleAccueil: "Retour à l'accueil",
};
