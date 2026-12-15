"use client";

import { useActionState } from "react";
import { envoyerLienMagique, type EtatConnexion } from "../actions";
import { Champ, MessageErreur } from "@/components/ui/Champ";
import { Bouton } from "@/components/ui/Bouton";
import { Encadre } from "@/components/vendeur/Communs";

export function FormulaireConnexion({ suivant }: { suivant: string }) {
  const [etat, action, enCours] = useActionState<EtatConnexion, FormData>(envoyerLienMagique, { statut: "initial" });

  if (etat.statut === "envoye") {
    return (
      <Encadre ton="succes" titre="Lien envoyé" role="status">
        <p>
          Ouvrez l&apos;e-mail que nous venons d&apos;envoyer et appuyez sur le lien pour vous connecter. Pensez à
          regarder dans les indésirables. Le lien n&apos;est valable que peu de temps.
        </p>
      </Encadre>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-5" noValidate>
      <input type="hidden" name="suivant" value={suivant} />
      <Champ
        label="Votre adresse e-mail"
        name="email"
        type="email"
        inputMode="email"
        autoComplete="email"
        aide="Nous vous envoyons un lien de connexion. Pas de mot de passe à retenir."
        obligatoire
      />
      <MessageErreur>{etat.statut === "erreur" ? etat.message : undefined}</MessageErreur>
      <Bouton type="submit" chargement={enCours} pleineLargeur>
        Recevoir mon lien de connexion
      </Bouton>
    </form>
  );
}
