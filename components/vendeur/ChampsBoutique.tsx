"use client";

import { Champ, GroupeChoix, Selection, ZoneTexte } from "@/components/ui/Champ";
import { Bouton } from "@/components/ui/Bouton";
import { METIERS, PALETTE_COULEURS, TYPES_PAIEMENT } from "@/lib/validation/boutique";
import { LIBELLES_PAIEMENT } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Check } from "@/components/icones";

export type MoyenSaisi = { type: (typeof TYPES_PAIEMENT)[number]; numero: string; nom_titulaire: string; instructions: string };

export type SaisieBoutique = {
  nom: string;
  metier: string;
  mode_commande?: "panier" | "rendez_vous";
  description: string;
  whatsapp: string;
  quartier: string;
  ville: string;
  couleur_principale: string;
  slug: string;
  moyens_paiement: MoyenSaisi[];
};

export type Erreurs = Record<string, string>;

type PropsGroupe = {
  valeurs: SaisieBoutique;
  changer: <K extends keyof SaisieBoutique>(cle: K, v: SaisieBoutique[K]) => void;
  erreurs: Erreurs;
};

export function GroupeIdentite({ valeurs, changer, erreurs }: PropsGroupe) {
  return (
    <div className="flex flex-col gap-5">
      <Champ
        label="Nom de votre boutique"
        aide="Le nom que vos clients connaissent."
        value={valeurs.nom}
        onChange={(e) => changer("nom", e.target.value)}
        erreur={erreurs.nom}
        maxLength={80}
        obligatoire
      />
      <GroupeChoix
        legende="Votre métier"
        aide="Il choisit le modèle de départ : panier de commande, ou demande de rendez-vous pour les prestations."
        type="radio"
        name="metier"
        options={METIERS.map((m) => ({ valeur: m.valeur, libelle: m.libelle }))}
        valeurs={valeurs.metier ? [valeurs.metier] : []}
        onChange={(v) => changer("metier", v[0] ?? "")}
        erreur={erreurs.metier}
        obligatoire
      />
    </div>
  );
}

export function GroupeContact({
  valeurs,
  changer,
  erreurs,
  urlSite,
}: PropsGroupe & { urlSite: string }) {
  return (
    <div className="flex flex-col gap-5">
      <Champ
        label="Votre numéro WhatsApp"
        aide="Les commandes arriveront sur ce numéro. Exemple : 01 97 00 00 00."
        prefixe="+229"
        inputMode="tel"
        autoComplete="tel"
        value={valeurs.whatsapp}
        onChange={(e) => changer("whatsapp", e.target.value)}
        erreur={erreurs.whatsapp}
        obligatoire
      />
      <Champ
        label="Adresse de votre boutique"
        aide={`Lettres et chiffres, sans espace. Votre lien sera ${urlSite}/b/${valeurs.slug || "votre-boutique"}`}
        value={valeurs.slug}
        onChange={(e) => changer("slug", e.target.value.toLowerCase())}
        erreur={erreurs.slug}
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        maxLength={40}
        obligatoire
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <Champ
          label="Quartier"
          value={valeurs.quartier}
          onChange={(e) => changer("quartier", e.target.value)}
          erreur={erreurs.quartier}
          maxLength={80}
        />
        <Champ
          label="Ville"
          placeholder="Cotonou"
          value={valeurs.ville}
          onChange={(e) => changer("ville", e.target.value)}
          erreur={erreurs.ville}
          maxLength={80}
        />
      </div>
    </div>
  );
}

export function GroupeApparence({ valeurs, changer, erreurs }: PropsGroupe) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1.5 text-sm font-semibold text-ink">Couleur de votre boutique</legend>
      <div className="flex flex-wrap gap-3">
        {PALETTE_COULEURS.map((c) => {
          const choisie = valeurs.couleur_principale === c.valeur;
          return (
            <label
              key={c.valeur}
              className={cn(
                "flex min-h-11 cursor-pointer items-center gap-2 rounded-sm border bg-cream px-3 py-2 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-forest",
                choisie ? "border-2 border-forest" : "border-linen",
              )}
            >
              <input
                type="radio"
                name="couleur"
                value={c.valeur}
                checked={choisie}
                onChange={() => changer("couleur_principale", c.valeur)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className="flex size-6 items-center justify-center rounded-xs"
                style={{ backgroundColor: c.valeur }}
              >
                {choisie ? <Check size={16} strokeWidth={1.75} className="text-cream" /> : null}
              </span>
              <span className="text-sm">{c.libelle}</span>
            </label>
          );
        })}
      </div>
      {erreurs.couleur_principale ? <p className="text-sm text-danger">{erreurs.couleur_principale}</p> : null}
    </fieldset>
  );
}

export function GroupeDescription({ valeurs, changer, erreurs }: PropsGroupe) {
  return (
    <ZoneTexte
      label="Description"
      aide="Une ou deux phrases suffisent : ce que vous vendez, comment vous livrez."
      value={valeurs.description}
      onChange={(e) => changer("description", e.target.value)}
      erreur={erreurs.description}
      maxLength={1000}
    />
  );
}

export function GroupePaiement({ valeurs, changer, erreurs }: PropsGroupe) {
  const moyens = valeurs.moyens_paiement;
  const modifier = (i: number, m: Partial<MoyenSaisi>) =>
    changer(
      "moyens_paiement",
      moyens.map((x, j) => (j === i ? { ...x, ...m } : x)),
    );
  return (
    <div className="flex flex-col gap-5">
      <p className="text-ink-soft">
        Indiquez comment vos clients peuvent vous payer. Ils vous paient directement, depuis leur téléphone ou en
        espèces : aucun argent ne passe par notre plateforme.
      </p>
      {moyens.map((m, i) => (
        <fieldset key={i} className="flex flex-col gap-4 rounded-md border border-linen bg-cream p-4">
          <legend className="px-1 text-sm font-semibold">Moyen de paiement {i + 1}</legend>
          <Selection
            label="Type"
            options={TYPES_PAIEMENT.map((t) => ({ valeur: t, libelle: LIBELLES_PAIEMENT[t] }))}
            value={m.type}
            onChange={(e) => modifier(i, { type: e.target.value as MoyenSaisi["type"] })}
          />
          {m.type !== "especes" ? (
            <Champ
              label="Numéro qui reçoit les paiements"
              prefixe="+229"
              inputMode="tel"
              value={m.numero}
              onChange={(e) => modifier(i, { numero: e.target.value })}
              erreur={erreurs[`moyens_paiement.${i}.numero`]}
            />
          ) : null}
          <Champ
            label="Nom du titulaire"
            aide="Le nom que le client verra au moment de payer."
            value={m.nom_titulaire}
            onChange={(e) => modifier(i, { nom_titulaire: e.target.value })}
            maxLength={120}
          />
          <Champ
            label="Instructions (facultatif)"
            aide="Par exemple : payez après la confirmation sur WhatsApp."
            value={m.instructions}
            onChange={(e) => modifier(i, { instructions: e.target.value })}
            maxLength={500}
          />
          <div>
            <Bouton
              variante="texte"
              onClick={() => changer("moyens_paiement", moyens.filter((_, j) => j !== i))}
            >
              Retirer ce moyen de paiement
            </Bouton>
          </div>
        </fieldset>
      ))}
      {moyens.length < 10 ? (
        <div>
          <Bouton
            variante="contour"
            onClick={() =>
              changer("moyens_paiement", [
                ...moyens,
                { type: "mtn_momo", numero: "", nom_titulaire: "", instructions: "" },
              ])
            }
          >
            Ajouter un moyen de paiement
          </Bouton>
        </div>
      ) : null}
    </div>
  );
}
