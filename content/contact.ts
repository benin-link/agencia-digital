import { CONTACTS, SITE, WHATSAPP_PRET } from "@/lib/config/marque";

/**
 * Coordonnées et textes de contact (COPY.md 1.12). Une coordonnée vide n'est pas affichée.
 * Les valeurs viennent de lib/config/marque.ts (numéro, courriel, réseaux). Horaires : à renseigner ici.
 */

/** Horaires de réponse, par exemple « du lundi au samedi, de 9 h à 18 h ». Vide tant que non décidé. */
export const HORAIRES_REPONSE = "";

export const CONTACT_TEXTES = {
  titre: "Une question ? Écrivez-nous.",
  texte: WHATSAPP_PRET
    ? "Le plus simple, c'est WhatsApp. Nous répondons du lundi au samedi, aux heures indiquées ci-contre."
    : `Les coordonnées de ${SITE.nom} seront publiées très bientôt. En attendant, laissez-nous votre numéro WhatsApp dans la liste d'attente : nous vous répondons là-bas.`,
  libelleWhatsApp: "Écrire sur WhatsApp",
  libelleListe: "Rejoindre la liste d'attente",
  messageWhatsApp: `Bonjour ${SITE.nom}, je voudrais en savoir plus sur la plateforme.`,
};

export function coordonnees() {
  return [
    {
      libelle: "WhatsApp",
      valeur: CONTACTS.whatsapp ? `+${CONTACTS.whatsapp}` : "",
      href: CONTACTS.whatsapp ? `https://wa.me/${CONTACTS.whatsapp}` : undefined,
    },
    {
      libelle: "Courriel",
      valeur: CONTACTS.email,
      href: CONTACTS.email ? `mailto:${CONTACTS.email}` : undefined,
    },
    { libelle: "Horaires de réponse", valeur: HORAIRES_REPONSE },
    { libelle: "Lieu", valeur: `${SITE.ville}, ${SITE.pays}` },
    { libelle: "TikTok", valeur: CONTACTS.reseaux.tiktok ? "TikTok" : "", href: CONTACTS.reseaux.tiktok || undefined },
    { libelle: "Instagram", valeur: CONTACTS.reseaux.instagram ? "Instagram" : "", href: CONTACTS.reseaux.instagram || undefined },
    { libelle: "Facebook", valeur: CONTACTS.reseaux.facebook ? "Facebook" : "", href: CONTACTS.reseaux.facebook || undefined },
  ];
}

/** Lien wa.me avec message prérempli, ou null tant que le numéro officiel n'est pas renseigné. */
export function lienWhatsApp(message: string = CONTACT_TEXTES.messageWhatsApp): string | null {
  if (!WHATSAPP_PRET) return null;
  return `https://wa.me/${CONTACTS.whatsapp}?text=${encodeURIComponent(message)}`;
}
