// Lecture des variables d'environnement Supabase.
// Le site doit compiler et tourner SANS ces variables : chaque appelant
// vérifie `supabaseConfigure()` et affiche « service non configuré » au lieu
// de planter. La clé de service n'est jamais lue ici (voir admin.ts).

export const MESSAGE_SERVICE_NON_CONFIGURE =
  "Le service n'est pas encore configuré. Écrivez-nous sur WhatsApp en attendant.";

export type ConfigSupabasePublique = { url: string; anonKey: string };

export function configSupabasePublique(): ConfigSupabasePublique | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return null;
  if (!/^https?:\/\//.test(url)) return null;
  return { url, anonKey };
}

export function supabaseConfigure(): boolean {
  return configSupabasePublique() !== null;
}

export function urlDuSite(): string {
  const brut = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return brut.replace(/\/+$/, "");
}

/** URL publique d'un fichier du bucket `boutiques` (lecture publique par URL). */
export function urlPubliqueStockage(chemin: string | null | undefined, bucket = "boutiques"): string | null {
  if (!chemin) return null;
  if (/^https?:\/\//.test(chemin)) return chemin;
  const config = configSupabasePublique();
  if (!config) return null;
  return `${config.url.replace(/\/+$/, "")}/storage/v1/object/public/${bucket}/${chemin
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
}

/**
 * N'accepte qu'un chemin interne (« /vendeur/... »), jamais une URL externe.
 * Le parseur d'URL supprime tabulations et sauts de ligne : « /\t/exemple.com »
 * deviendrait « //exemple.com ». On refuse donc tout caractère de contrôle et on
 * vérifie, après analyse, que l'origine reste celle du site.
 */
export function cheminSuivantSur(suivant: string | null | undefined): string {
  const defaut = "/vendeur";
  if (!suivant || suivant.length > 200) return defaut;
  if (/[\u0000-\u001f\u007f\\]/.test(suivant)) return defaut;
  if (!suivant.startsWith("/") || suivant.startsWith("//")) return defaut;
  try {
    const origine = "http://site.invalid";
    const analyse = new URL(suivant, origine);
    if (analyse.origin !== origine) return defaut;
    return `${analyse.pathname}${analyse.search}${analyse.hash}`;
  } catch {
    return defaut;
  }
}
