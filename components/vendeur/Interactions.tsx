"use client";

import { useActionState, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Bouton } from "@/components/ui/Bouton";
import { Champ, MessageErreur } from "@/components/ui/Champ";
import {
  basculerDisponibilite,
  changerStatutBoutique,
  changerStatutCommande,
  supprimerCompte,
  supprimerProduit,
  type EtatSuppression,
} from "@/app/vendeur/actions";
import { LIBELLES_STATUT_COMMANDE, STATUTS_COMMANDE } from "@/lib/validation/commande";

export function CopierLien({ url }: { url: string }) {
  const [copie, setCopie] = useState(false);
  return (
    <Bouton
      variante="contour"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopie(true);
        } catch {
          setCopie(false);
        }
      }}
    >
      {copie ? "Lien copié." : "Copier mon lien"}
    </Bouton>
  );
}

export function BoutonStatutBoutique({ publiee }: { publiee: boolean }) {
  const router = useRouter();
  const [enCours, demarrer] = useTransition();
  const [message, setMessage] = useState<string>();
  return (
    <div className="flex flex-col items-start gap-2">
      <Bouton
        variante={publiee ? "contour" : "primaire"}
        chargement={enCours}
        onClick={() => {
          if (!publiee && !window.confirm("Votre boutique sera visible par tout le monde. Mettre en ligne maintenant ?")) return;
          demarrer(async () => {
            const r = await changerStatutBoutique(publiee ? "brouillon" : "publiee");
            setMessage(r.ok ? r.message : r.erreur);
            router.refresh();
          });
        }}
      >
        {publiee ? "Retirer ma boutique du public" : "Mettre ma boutique en ligne"}
      </Bouton>
      {message ? (
        <p role="status" className="text-sm text-ink-soft">
          {message}
        </p>
      ) : null}
    </div>
  );
}

export function ActionsProduit({ id, disponible, nom }: { id: string; disponible: boolean; nom: string }) {
  const router = useRouter();
  const [enCours, demarrer] = useTransition();
  const [erreur, setErreur] = useState<string>();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Bouton
        variante="texte"
        disabled={enCours}
        onClick={() =>
          demarrer(async () => {
            const r = await basculerDisponibilite(id, !disponible);
            if (!r.ok) setErreur(r.erreur);
            router.refresh();
          })
        }
      >
        {disponible ? "Masquer" : "Afficher"}
        <span className="sr-only"> {nom}</span>
      </Bouton>
      <Bouton
        variante="texte"
        disabled={enCours}
        onClick={() => {
          if (!window.confirm("Supprimer ce produit ? Il ne sera plus visible dans votre boutique.")) return;
          demarrer(async () => {
            const r = await supprimerProduit(id);
            if (!r.ok) setErreur(r.erreur);
            router.refresh();
          });
        }}
      >
        Supprimer<span className="sr-only"> {nom}</span>
      </Bouton>
      <MessageErreur>{erreur}</MessageErreur>
    </div>
  );
}

export function SelecteurStatutCommande({ id, statut }: { id: string; statut: (typeof STATUTS_COMMANDE)[number] }) {
  const router = useRouter();
  const [valeur, setValeur] = useState(statut);
  const [enCours, demarrer] = useTransition();
  const [message, setMessage] = useState<string>();
  return (
    <div className="flex flex-wrap items-end gap-2">
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Statut
        <select
          value={valeur}
          disabled={enCours}
          onChange={(e) => {
            const s = e.target.value as typeof statut;
            setValeur(s);
            demarrer(async () => {
              const r = await changerStatutCommande(id, s);
              setMessage(r.ok ? "Statut enregistré." : r.erreur);
              if (!r.ok) setValeur(statut);
              router.refresh();
            });
          }}
          className="h-11 rounded-sm border-[1.5px] border-stem bg-cream px-3 text-base font-normal"
        >
          {STATUTS_COMMANDE.map((s) => (
            <option key={s} value={s}>
              {LIBELLES_STATUT_COMMANDE[s]}
            </option>
          ))}
        </select>
      </label>
      {message ? (
        <span role="status" className="pb-2 text-sm text-ink-soft">
          {message}
        </span>
      ) : null}
    </div>
  );
}

export function SuppressionCompte() {
  const [etat, action, enCours] = useActionState<EtatSuppression, FormData>(supprimerCompte, {});
  return (
    <form action={action} className="flex flex-col gap-4">
      <p>
        Votre boutique, vos produits, vos photos et vos commandes seront supprimés définitivement. Exportez vos données
        avant si vous voulez les garder.
      </p>
      <Champ label="Pour confirmer, écrivez SUPPRIMER" name="confirmation" autoComplete="off" />
      <MessageErreur>{etat.erreur}</MessageErreur>
      <div>
        <Bouton type="submit" variante="contour" chargement={enCours} className="border-danger text-danger">
          Supprimer mon compte et mes données
        </Bouton>
      </div>
    </form>
  );
}
