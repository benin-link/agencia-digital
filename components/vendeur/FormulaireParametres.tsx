"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Bouton } from "@/components/ui/Bouton";
import { MessageErreur, Selection } from "@/components/ui/Champ";
import { schemaBoutique } from "@/lib/validation/boutique";
import { enregistrerLogo, mettreAJourBoutique } from "@/app/vendeur/actions";
import {
  GroupeApparence,
  GroupeContact,
  GroupeDescription,
  GroupeIdentite,
  GroupePaiement,
  type Erreurs,
  type SaisieBoutique,
} from "./ChampsBoutique";
import { TeleversementImage } from "./TeleversementImage";
import { Encadre } from "./Communs";

function erreursDe(e: z.ZodError): Erreurs {
  const r: Erreurs = {};
  for (const i of e.issues) {
    const k = i.path.join(".");
    if (!r[k]) r[k] = i.message;
  }
  return r;
}

export function FormulaireParametres({
  initial,
  boutiqueId,
  logoUrl,
  urlSite,
}: {
  initial: SaisieBoutique;
  boutiqueId: string;
  logoUrl: string | null;
  urlSite: string;
}) {
  const router = useRouter();
  const [valeurs, setValeurs] = useState<SaisieBoutique>(initial);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [message, setMessage] = useState<{ ok: boolean; texte: string }>();
  const [enCours, setEnCours] = useState(false);

  function changer<K extends keyof SaisieBoutique>(cle: K, v: SaisieBoutique[K]) {
    setValeurs((p) => ({ ...p, [cle]: v }));
    setErreurs((e) => ({ ...e, [cle]: "" }));
    setMessage(undefined);
  }

  async function enregistrer(e: React.FormEvent) {
    e.preventDefault();
    const local = schemaBoutique.safeParse(valeurs);
    if (!local.success) {
      setErreurs(erreursDe(local.error));
      setMessage({ ok: false, texte: "Certaines réponses sont à corriger." });
      return;
    }
    setEnCours(true);
    const r = await mettreAJourBoutique(valeurs);
    setEnCours(false);
    if (!r.ok) {
      setErreurs(r.champs ?? {});
      setMessage({ ok: false, texte: r.erreur });
      return;
    }
    setMessage({ ok: true, texte: r.message ?? "Vos modifications sont enregistrées." });
    router.refresh();
  }

  return (
    <form onSubmit={enregistrer} className="flex flex-col gap-8" noValidate>
      <GroupeIdentite valeurs={valeurs} changer={changer} erreurs={erreurs} />
      <Selection
        label="Façon de commander"
        aide="Panier : le client choisit des produits. Rendez-vous : le client choisit une prestation, un jour et une heure."
        options={[
          { valeur: "panier", libelle: "Panier de commande" },
          { valeur: "rendez_vous", libelle: "Demande de rendez-vous" },
        ]}
        value={valeurs.mode_commande ?? "panier"}
        onChange={(e) => changer("mode_commande", e.target.value as "panier" | "rendez_vous")}
      />
      <GroupeDescription valeurs={valeurs} changer={changer} erreurs={erreurs} />
      <GroupeContact valeurs={valeurs} changer={changer} erreurs={erreurs} urlSite={urlSite} />
      <TeleversementImage
        label="Logo"
        type="logo"
        boutiqueId={boutiqueId}
        apercuInitial={logoUrl}
        onChange={async (chemin) => {
          const r = await enregistrerLogo(chemin);
          setMessage(r.ok ? { ok: true, texte: "Logo enregistré." } : { ok: false, texte: r.erreur });
        }}
      />
      <GroupeApparence valeurs={valeurs} changer={changer} erreurs={erreurs} />
      <section className="flex flex-col gap-4">
        <h3 className="text-h3">Moyens de paiement</h3>
        <GroupePaiement valeurs={valeurs} changer={changer} erreurs={erreurs} />
      </section>
      {message ? (
        message.ok ? (
          <Encadre ton="succes" role="status">
            <p>{message.texte}</p>
          </Encadre>
        ) : (
          <MessageErreur>{message.texte}</MessageErreur>
        )
      ) : null}
      <div>
        <Bouton type="submit" chargement={enCours}>
          Enregistrer
        </Bouton>
      </div>
    </form>
  );
}
