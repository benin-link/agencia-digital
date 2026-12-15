// Liens wa.me et messages préremplis (docs/COPY.md 3.7, docs/ARCHITECTURE.md 6.1).
// Aucun fournisseur, aucune clé : wa.me est un lien public de WhatsApp.
// Limite assumée : la plateforme ne sait pas si le message a vraiment été envoyé.

import { calculerTotal, formaterFCFA, libellePrix } from "./prix";

/** Longueur maximale d'une note dans le message (le lien reste raisonnable). */
export const NOTE_MAX_MESSAGE = 300;

/** Garde uniquement les chiffres (format international sans +, voir lib/telephone.ts). */
export function chiffresSeuls(numero: string): string {
  return numero.replace(/\D/g, "");
}

/** https://wa.me/<numéro>?text=<message encodé>. Sans message : https://wa.me/<numéro>. */
export function lienWhatsApp(numero: string, message?: string): string {
  const n = chiffresSeuls(numero).replace(/^0+/, "");
  const base = `https://wa.me/${n}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Tronque proprement un texte libre (note du client) et retire les sauts de ligne multiples. */
export function tronquer(texte: string, max: number): string {
  const propre = texte.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (propre.length <= max) return propre;
  return `${propre.slice(0, max - 3).trimEnd()}...`;
}

export type LigneMessage = { nom: string; quantite: number; prix: number | null };

export type DonneesMessageCommande = {
  lignes: LigneMessage[];
  clientNom: string;
  /** « Livraison » ou « Retrait » ; facultatif. */
  livraisonOuRetrait?: string;
  quartier?: string;
  /** Libellé du moyen de paiement choisi, par exemple « MTN MoMo ». */
  paiement?: string;
  note?: string;
  reference?: string;
};

/**
 * Message de commande (COPY.md 3.7) :
 *   Bonjour, je voudrais commander :
 *   2 x Robe en wax, 12 000 FCFA
 *   Total : 24 000 FCFA
 *   Nom : Awa
 *   Livraison ou retrait : Livraison
 * puis quartier, paiement, note et référence s'ils sont fournis.
 */
export function messageCommande(d: DonneesMessageCommande): string {
  const lignes = d.lignes.map(
    (l) => `${l.quantite} x ${l.nom.trim()}, ${libellePrix(l.prix, { texteSimple: true })}`,
  );
  const { total } = calculerTotal(d.lignes);
  const parties = [
    "Bonjour, je voudrais commander :",
    ...lignes,
    total == null
      ? "Total : à confirmer (un prix est sur demande)"
      : `Total : ${formaterFCFA(total, { texteSimple: true })}`,
    `Nom : ${d.clientNom.trim()}`,
  ];
  if (d.livraisonOuRetrait?.trim()) parties.push(`Livraison ou retrait : ${d.livraisonOuRetrait.trim()}`);
  if (d.quartier?.trim()) parties.push(`Quartier : ${d.quartier.trim()}`);
  if (d.paiement?.trim()) parties.push(`Paiement : ${d.paiement.trim()}`);
  if (d.note?.trim()) parties.push(`Note : ${tronquer(d.note, NOTE_MAX_MESSAGE)}`);
  if (d.reference) parties.push(`Référence : ${d.reference}`);
  return parties.join("\n");
}

export type DonneesMessageRendezVous = {
  prestation: string;
  /** Date au format AAAA-MM-JJ. */
  jour: string;
  /** Heure au format HH:MM. */
  heure: string;
  clientNom: string;
  note?: string;
  reference?: string;
};

const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];

/** "2026-12-15" -> "mardi 15 décembre 2026" (calcul sans fuseau, la date est un jour civil). */
export function formaterJour(jour: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(jour);
  if (!m) return jour;
  const [a, mo, j] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const d = new Date(Date.UTC(a, mo - 1, j));
  if (d.getUTCMonth() !== mo - 1) return jour;
  return `${JOURS[d.getUTCDay()]} ${j} ${MOIS[mo - 1]} ${a}`;
}

/** "09:30" -> "9 h 30", "14:00" -> "14 h". */
export function formaterHeure(heure: string): string {
  const m = /^(\d{1,2}):(\d{2})$/.exec(heure);
  if (!m) return heure;
  const h = Number(m[1]);
  return m[2] === "00" ? `${h} h` : `${h} h ${m[2]}`;
}

/** Message de demande de rendez-vous (COPY.md 3.7). */
export function messageRendezVous(d: DonneesMessageRendezVous): string {
  const parties = [
    `Bonjour, je voudrais prendre rendez-vous pour : ${d.prestation.trim()}.`,
    `Jour souhaité : ${formaterJour(d.jour)}. Heure souhaitée : ${formaterHeure(d.heure)}.`,
    `Nom : ${d.clientNom.trim()}`,
  ];
  if (d.note?.trim()) parties.push(`Note : ${tronquer(d.note, NOTE_MAX_MESSAGE)}`);
  if (d.reference) parties.push(`Référence : ${d.reference}`);
  return parties.join("\n");
}

/** Libellés des moyens de paiement (affichage et message). */
export const LIBELLES_PAIEMENT: Record<string, string> = {
  mtn_momo: "MTN MoMo",
  moov_money: "Moov Money",
  celtiis_cash: "Celtiis Cash",
  especes: "Espèces",
  autre: "Autre moyen",
};

/** Lien de partage sans destinataire : WhatsApp demande à qui envoyer. */
export function lienPartageWhatsApp(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
