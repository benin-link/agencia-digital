// Export CSV compatible tableur (Excel, LibreOffice, Google Sheets) en français :
// séparateur point-virgule, fins de ligne CRLF, BOM UTF-8 pour les accents.
// Protection contre l'injection de formules : une cellule texte qui commence
// par = + - @ tabulation ou retour chariot est préfixée d'une apostrophe.

export const SEPARATEUR = ";";
export const BOM = "﻿";

export type Colonne<T> = { entete: string; valeur: (ligne: T) => string | number | boolean | null | undefined };

export function echapperCellule(valeur: string | number | boolean | null | undefined): string {
  if (valeur == null) return "";
  if (typeof valeur === "number") return Number.isFinite(valeur) ? String(valeur) : "";
  if (typeof valeur === "boolean") return valeur ? "oui" : "non";
  let s = valeur;
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  if (/[";\r\n]/.test(s) || s !== s.trim()) s = `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function versCSV<T>(colonnes: Colonne<T>[], lignes: T[], options: { bom?: boolean } = {}): string {
  const entete = colonnes.map((c) => echapperCellule(c.entete)).join(SEPARATEUR);
  const corps = lignes.map((l) => colonnes.map((c) => echapperCellule(c.valeur(l))).join(SEPARATEUR));
  const texte = [entete, ...corps].join("\r\n") + "\r\n";
  return (options.bom === false ? "" : BOM) + texte;
}

/** Nom de fichier sûr : boutique-produits-2026-12-11.csv */
export function nomFichierCSV(prefixe: string, type: string, date: Date): string {
  const propre = (s: string) => s.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "") || "export";
  return `${propre(prefixe)}-${propre(type)}-${date.toISOString().slice(0, 10)}.csv`;
}

export type ClientCommande = {
  client_nom: string;
  client_telephone: string | null;
  client_quartier: string | null;
  created_at: string;
};

export type ClientDeduplique = {
  nom: string;
  telephone: string;
  quartier: string;
  nombre_commandes: number;
  premiere_commande: string;
  derniere_commande: string;
};

/**
 * Clients dédupliqués depuis les commandes (ARCHITECTURE D8) : par téléphone
 * quand il existe, sinon par nom normalisé. Le nom et le quartier gardés sont
 * ceux de la commande la plus récente.
 */
export function dedupliquerClients(commandes: ClientCommande[]): ClientDeduplique[] {
  const parCle = new Map<string, ClientDeduplique>();
  const triees = [...commandes].sort((a, b) => a.created_at.localeCompare(b.created_at));
  for (const c of triees) {
    const cle = c.client_telephone
      ? `t:${c.client_telephone}`
      : `n:${c.client_nom.trim().toLowerCase().replace(/\s+/g, " ")}`;
    const existant = parCle.get(cle);
    if (!existant) {
      parCle.set(cle, {
        nom: c.client_nom.trim(),
        telephone: c.client_telephone ?? "",
        quartier: c.client_quartier ?? "",
        nombre_commandes: 1,
        premiere_commande: c.created_at,
        derniere_commande: c.created_at,
      });
    } else {
      existant.nombre_commandes += 1;
      existant.derniere_commande = c.created_at;
      existant.nom = c.client_nom.trim();
      if (c.client_quartier) existant.quartier = c.client_quartier;
    }
  }
  return [...parCle.values()].sort((a, b) => b.derniere_commande.localeCompare(a.derniere_commande));
}
