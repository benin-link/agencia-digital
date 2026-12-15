"use client";

import { useId, useState } from "react";
import { MessageErreur } from "@/components/ui/Champ";
import { ImageIcon, Loader2 } from "@/components/icones";
import { verifierFichierImage } from "@/lib/images";
import { televerserImage } from "./televersement";

/**
 * Choix d'une photo : compressée dans le navigateur puis envoyée tout de suite
 * vers Storage. Renvoie le chemin via `onChange`. Sans `boutiqueId` (assistant
 * de création), garde seulement le fichier : l'envoi se fera après la création.
 */
export function TeleversementImage({
  label,
  aide,
  boutiqueId,
  type,
  apercuInitial,
  onChange,
  onFichier,
}: {
  label: string;
  aide?: string;
  boutiqueId?: string;
  type: "logo" | "produit";
  apercuInitial?: string | null;
  onChange?: (chemin: string | null) => void;
  onFichier?: (f: File | null) => void;
}) {
  const id = useId();
  const [apercu, setApercu] = useState<string | null>(apercuInitial ?? null);
  const [erreur, setErreur] = useState<string>();
  const [enCours, setEnCours] = useState(false);

  async function choisir(f: File | undefined) {
    setErreur(undefined);
    if (!f) return;
    const e = verifierFichierImage(f);
    if (e) return setErreur(e);
    const urlLocale = URL.createObjectURL(f);
    if (!boutiqueId) {
      setApercu(urlLocale);
      onFichier?.(f);
      return;
    }
    setEnCours(true);
    const r = await televerserImage(boutiqueId, f, type);
    setEnCours(false);
    if (!r.ok) {
      URL.revokeObjectURL(urlLocale);
      return setErreur(r.erreur);
    }
    setApercu(urlLocale);
    onChange?.(r.chemin);
  }

  function retirer() {
    setApercu(null);
    onChange?.(null);
    onFichier?.(null);
  }

  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-semibold text-ink">{label}</span>
      <div className="flex items-center gap-4">
        <div className="flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-md border border-linen bg-sand">
          {apercu ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={apercu} alt="Aperçu de la photo choisie" className="size-full object-cover" />
          ) : (
            <ImageIcon size={28} strokeWidth={1.75} aria-hidden="true" className="text-ink-pale" />
          )}
        </div>
        <div className="flex flex-col items-start gap-2">
          <label
            htmlFor={id}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-sm border-[1.5px] border-ink px-4 font-semibold text-ink hover:bg-sand has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest"
          >
            {enCours ? <Loader2 size={18} strokeWidth={1.75} aria-hidden="true" className="animate-spin" /> : null}
            {apercu ? "Changer la photo" : "Ajouter une photo"}
            <input
              id={id}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              disabled={enCours}
              onChange={(e) => choisir(e.target.files?.[0])}
            />
          </label>
          {apercu ? (
            <button type="button" onClick={retirer} className="min-h-11 text-meadow underline underline-offset-[3px]">
              Retirer la photo
            </button>
          ) : null}
        </div>
      </div>
      {aide ? <p className="text-sm text-ink-soft">{aide}</p> : null}
      <MessageErreur>{erreur}</MessageErreur>
    </div>
  );
}
