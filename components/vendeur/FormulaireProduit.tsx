"use client";

import { useActionState, useState } from "react";
import { Bouton, BoutonLien } from "@/components/ui/Bouton";
import { CaseACocher, Champ, MessageErreur, ZoneTexte } from "@/components/ui/Champ";
import { enregistrerProduit, type EtatProduit } from "@/app/vendeur/actions";
import { TeleversementImage } from "./TeleversementImage";

export type ProduitSaisi = {
  id?: string;
  nom: string;
  description: string;
  prix: string;
  duree_minutes: string;
  categorie: string;
  disponible: boolean;
  image_url: string | null;
  apercu: string | null;
};

export function FormulaireProduit({
  boutiqueId,
  initial,
  prestation,
}: {
  boutiqueId: string;
  initial: ProduitSaisi;
  /** Boutique en mode rendez-vous : on parle de prestation et on propose la durée. */
  prestation: boolean;
}) {
  const [etat, action, enCours] = useActionState<EtatProduit, FormData>(enregistrerProduit, {});
  const [image, setImage] = useState<string | null>(initial.image_url);
  const c = etat.champs ?? {};
  const mot = prestation ? "prestation" : "produit";

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}
      <input type="hidden" name="image_url" value={image ?? ""} />
      <Champ
        label={prestation ? "Nom de la prestation" : "Nom du produit"}
        aide={prestation ? "Court et clair. Exemple : Tresses simples." : "Court et clair. Exemple : Robe wax taille M."}
        name="nom"
        defaultValue={initial.nom}
        erreur={c.nom}
        maxLength={120}
        obligatoire
      />
      <Champ
        label="Prix en FCFA"
        aide="Chiffres seulement, sans espace. Laissez vide pour afficher « Prix sur demande »."
        name="prix"
        inputMode="numeric"
        defaultValue={initial.prix}
        erreur={c.prix}
        maxLength={12}
      />
      {prestation ? (
        <Champ
          label="Durée en minutes (facultatif)"
          name="duree_minutes"
          inputMode="numeric"
          defaultValue={initial.duree_minutes}
          erreur={c.duree_minutes}
          maxLength={4}
        />
      ) : (
        <input type="hidden" name="duree_minutes" value="" />
      )}
      <ZoneTexte
        label="Description"
        aide="Une ou deux phrases suffisent."
        name="description"
        defaultValue={initial.description}
        erreur={c.description}
        maxLength={2000}
      />
      <Champ
        label="Catégorie (facultatif)"
        aide="Pour regrouper vos produits. Exemple : Femmes, Boissons."
        name="categorie"
        defaultValue={initial.categorie}
        erreur={c.categorie}
        maxLength={60}
      />
      <TeleversementImage
        label={`Photo du ${mot}`}
        aide="Prenez-la en pleine lumière, produit bien visible."
        type="produit"
        boutiqueId={boutiqueId}
        apercuInitial={initial.apercu}
        onChange={setImage}
      />
      <CaseACocher name="disponible" defaultChecked={initial.disponible} label={`Afficher ce ${mot} dans la boutique`} />
      <MessageErreur>{etat.erreur}</MessageErreur>
      <div className="flex flex-wrap gap-3">
        <Bouton type="submit" chargement={enCours}>
          Enregistrer
        </Bouton>
        <BoutonLien href="/vendeur/catalogue" variante="contour">
          Annuler
        </BoutonLien>
      </div>
    </form>
  );
}
