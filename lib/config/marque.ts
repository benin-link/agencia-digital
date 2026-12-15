/*
 * Constantes de marque, source unique : tout le site lit ces valeurs.
 * Nom décidé : Agencia-Digital. Le logo et les coordonnées restent à renseigner (voir CONTACTS).
 */

export const SITE = {
  nom: "Agencia-Digital",
  description:
    "Une boutique en ligne simple et un accompagnement humain pour les petits entrepreneurs de Cotonou.",
  langue: "fr",
  ville: "Cotonou",
  pays: "Bénin",
  /** Adresse publique du site, lue dans l'environnement quand elle existe. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

/** Coordonnées à renseigner. Une valeur vide signifie « pas encore décidée » : ne rien afficher. */
export const CONTACTS = {
  /** Numéro WhatsApp officiel, format international sans + ni espaces. À renseigner. */
  whatsapp: "",
  /** Adresse e-mail de contact. À renseigner. */
  email: "",
  /** Réseaux sociaux de l'agence, à renseigner quand les comptes existent. */
  reseaux: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
} as const;

/** Vrai quand le numéro WhatsApp officiel est renseigné, donc quand les liens wa.me peuvent être affichés. */
export const WHATSAPP_PRET = CONTACTS.whatsapp.length > 0;
