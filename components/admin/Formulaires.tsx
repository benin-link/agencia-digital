"use client";

import { useActionState, useState } from "react";
import { Bouton } from "@/components/ui/Bouton";
import { Champ, MessageErreur, Selection, ZoneTexte, CaseACocher } from "@/components/ui/Champ";
import {
  basculerPublicationEtude,
  changerStatutBoutiqueAdmin,
  creerEtudeDeCas,
  majListeAttente,
  type EtatAdmin,
} from "@/app/admin/actions";
import { LIBELLES_STATUT_LISTE, STATUTS_LISTE_ATTENTE } from "@/lib/validation/admin";
import { METIERS } from "@/lib/validation/boutique";

function Retour({ etat }: { etat: EtatAdmin }) {
  if (etat.erreur) return <MessageErreur>{etat.erreur}</MessageErreur>;
  if (etat.message) return <p role="status" className="text-sm text-success">{etat.message}</p>;
  return null;
}

export function FormulaireListeAttente({
  id,
  statut,
  date,
  note,
}: {
  id: string;
  statut: string;
  date: string | null;
  note: string | null;
}) {
  const [etat, action, enCours] = useActionState<EtatAdmin, FormData>(majListeAttente, {});
  return (
    <form action={action} className="grid gap-3 md:grid-cols-[1fr_1fr_2fr_auto] md:items-end">
      <input type="hidden" name="id" value={id} />
      <Selection
        label="Statut"
        name="statut"
        defaultValue={statut}
        options={STATUTS_LISTE_ATTENTE.map((s) => ({ valeur: s, libelle: LIBELLES_STATUT_LISTE[s] }))}
      />
      <Champ label="Démarrage annoncé" name="date_demarrage_annoncee" type="date" defaultValue={date ?? ""} />
      <Champ label="Note interne" name="note_interne" defaultValue={note ?? ""} maxLength={4000} />
      <Bouton type="submit" variante="secondaire" chargement={enCours}>
        Enregistrer
      </Bouton>
      <div className="md:col-span-4">
        <Retour etat={etat} />
      </div>
    </form>
  );
}

export function BoutonSuspension({ id, suspendue }: { id: string; suspendue: boolean }) {
  const [etat, action, enCours] = useActionState<EtatAdmin, FormData>(changerStatutBoutiqueAdmin, {});
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!suspendue && !window.confirm("Suspendre cette boutique ? Elle ne sera plus visible.")) e.preventDefault();
      }}
      className="flex flex-col items-start gap-1"
    >
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="statut" value={suspendue ? "brouillon" : "suspendue"} />
      <Bouton type="submit" variante="contour" chargement={enCours}>
        {suspendue ? "Lever la suspension" : "Suspendre"}
      </Bouton>
      <Retour etat={etat} />
    </form>
  );
}

export function BoutonPublication({ id, publie }: { id: string; publie: boolean }) {
  const [etat, action, enCours] = useActionState<EtatAdmin, FormData>(basculerPublicationEtude, {});
  return (
    <form action={action} className="flex flex-col items-start gap-1">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="publie" value={publie ? "false" : "true"} />
      <Bouton type="submit" variante="contour" chargement={enCours}>
        {publie ? "Retirer" : "Publier"}
      </Bouton>
      <Retour etat={etat} />
    </form>
  );
}

type Mesure = { indicateur: string; avant: string; apres: string; periode: string };

export function FormulaireEtude() {
  const [etat, action, enCours] = useActionState<EtatAdmin, FormData>(creerEtudeDeCas, {});
  const [mesures, setMesures] = useState<Mesure[]>([]);
  const maj = (i: number, m: Partial<Mesure>) => setMesures((l) => l.map((x, j) => (j === i ? { ...x, ...m } : x)));
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="mesures" value={JSON.stringify(mesures)} />
      <div className="grid gap-4 md:grid-cols-2">
        <Champ label="Slug (adresse)" name="slug" aide="Minuscules, chiffres et tirets." obligatoire maxLength={80} />
        <Champ label="Nom du client" name="nom_client" obligatoire maxLength={120} />
        <Champ label="Activité" name="activite" maxLength={200} />
        <Selection label="Métier" name="metier" placeholder="Non précisé" options={METIERS.map((m) => ({ valeur: m.valeur, libelle: m.libelle }))} />
        <Selection
          label="Formule"
          name="formule"
          placeholder="Non précisée"
          options={[
            { valeur: "standard", libelle: "Standard" },
            { valeur: "pro", libelle: "Pro" },
            { valeur: "premium", libelle: "Premium" },
          ]}
        />
        <Champ
          label="Date de l'accord écrit du client"
          name="accord_client_le"
          type="date"
          aide="Obligatoire pour publier. Gardez l'accord signé dans le dossier du client."
        />
      </div>
      <ZoneTexte label="Problème" name="probleme" maxLength={4000} />
      <ZoneTexte label="Solution" name="solution" maxLength={4000} />
      <ZoneTexte label="Témoignage (mot pour mot, facultatif)" name="temoignage" maxLength={2000} />
      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold">Mesures réelles (avant la mise en ligne, puis après)</legend>
        {mesures.map((m, i) => (
          <div key={i} className="grid gap-2 md:grid-cols-4">
            <Champ label="Indicateur" value={m.indicateur} onChange={(e) => maj(i, { indicateur: e.target.value })} />
            <Champ label="Avant" value={m.avant} onChange={(e) => maj(i, { avant: e.target.value })} />
            <Champ label="Après" value={m.apres} onChange={(e) => maj(i, { apres: e.target.value })} />
            <Champ label="Période" value={m.periode} onChange={(e) => maj(i, { periode: e.target.value })} />
          </div>
        ))}
        <div>
          <Bouton variante="texte" onClick={() => setMesures((l) => [...l, { indicateur: "", avant: "", apres: "", periode: "" }])}>
            Ajouter une mesure
          </Bouton>
        </div>
      </fieldset>
      <CaseACocher name="publie" label="Publier maintenant (seulement avec l'accord écrit du client)" />
      <Retour etat={etat} />
      <div>
        <Bouton type="submit" chargement={enCours}>
          Enregistrer l&apos;étude
        </Bouton>
      </div>
    </form>
  );
}
