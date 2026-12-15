// Compression des photos dans le navigateur avant l'envoi vers Supabase Storage.
// Le bucket accepte 2 Mo au plus et seulement WebP, JPEG ou PNG : on redimensionne
// et on convertit en WebP (JPEG si le navigateur ne sait pas encoder le WebP).
// À n'utiliser que côté client (canvas).

export const TAILLE_MAX_OCTETS = 2 * 1024 * 1024;
export const TAILLE_MAX_ENTREE = 15 * 1024 * 1024; // photo brute d'un téléphone
export const TYPES_ACCEPTES = ["image/jpeg", "image/png", "image/webp"];

export const MESSAGE_PHOTO_LOURDE = "Cette photo est trop lourde. Essayez-en une plus légère.";
export const MESSAGE_FORMAT_PHOTO = "Ce format n'est pas accepté. Utilisez une photo JPG ou PNG.";

export type ResultatCompression =
  | { ok: true; fichier: Blob; type: "image/webp" | "image/jpeg" }
  | { ok: false; erreur: string };

export function verifierFichierImage(f: { type: string; size: number }): string | null {
  if (!TYPES_ACCEPTES.includes(f.type)) return MESSAGE_FORMAT_PHOTO;
  if (f.size > TAILLE_MAX_ENTREE) return MESSAGE_PHOTO_LOURDE;
  return null;
}

/** Dimensions cibles en gardant les proportions. */
export function dimensionsCibles(largeur: number, hauteur: number, cote: number) {
  const ratio = Math.min(1, cote / Math.max(largeur, hauteur));
  return { largeur: Math.round(largeur * ratio), hauteur: Math.round(hauteur * ratio) };
}

function versBlob(canvas: HTMLCanvasElement, type: string, qualite: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, qualite));
}

export async function compresserImage(
  fichier: File,
  options: { cote?: number; qualite?: number } = {},
): Promise<ResultatCompression> {
  const erreur = verifierFichierImage(fichier);
  if (erreur) return { ok: false, erreur };
  const cote = options.cote ?? 1200;
  let qualite = options.qualite ?? 0.8;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(fichier);
  } catch {
    return { ok: false, erreur: MESSAGE_FORMAT_PHOTO };
  }
  const { largeur, hauteur } = dimensionsCibles(bitmap.width, bitmap.height, cote);
  const canvas = document.createElement("canvas");
  canvas.width = largeur;
  canvas.height = hauteur;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { ok: false, erreur: MESSAGE_FORMAT_PHOTO };
  ctx.drawImage(bitmap, 0, 0, largeur, hauteur);
  bitmap.close?.();

  for (let essai = 0; essai < 4; essai++) {
    let blob = await versBlob(canvas, "image/webp", qualite);
    let type: "image/webp" | "image/jpeg" = "image/webp";
    if (!blob || blob.type !== "image/webp") {
      blob = await versBlob(canvas, "image/jpeg", qualite);
      type = "image/jpeg";
    }
    if (blob && blob.size <= TAILLE_MAX_OCTETS) return { ok: true, fichier: blob, type };
    qualite -= 0.15;
  }
  return { ok: false, erreur: MESSAGE_PHOTO_LOURDE };
}
