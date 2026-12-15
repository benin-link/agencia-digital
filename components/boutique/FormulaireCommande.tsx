"use client";

import { useState, type FormEvent } from "react";
import { Bouton } from "@/components/ui/Bouton";
import { Champ, GroupeChoix, MessageErreur, Selection, ZoneTexte } from "@/components/ui/Champ";
import { estTelephoneValide } from "@/lib/telephone";
import { LIBELLES_PAIEMENT, messageCommande, messageRendezVous } from "@/lib/whatsapp";
import type { BoutiquePublique, ProduitPublic } from "./types";

export type ResultatEnvoi =
  | { etat: "envoye"; lien: string; reference: string }
  | { etat: "demo"; message: string };

/**
 * Envoie l'intention de commande au serveur (ids et quantités seulement), puis
 * renvoie le lien wa.me. Boutique de démonstration : n'appelle PAS la route et
 * construit un message d'exemple localement.
 */
async function envoyer(
  boutique: BoutiquePublique,
  corps: Record<string, unknown>,
  messageDemo: () => string,
): Promise<ResultatEnvoi | { etat: "erreur"; erreur: string }> {
  if (boutique.est_demo) return { etat: "demo", message: messageDemo() };
  try {
    const r = await fetch("/api/commandes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ boutique_id: boutique.id, ...corps }),
    });
    const j = (await r.json().catch(() => null)) as
      | { ok: true; lien: string; reference: string }
      | { ok: false; erreur: string }
      | null;
    if (!j) return { etat: "erreur", erreur: "Un problème de notre côté. Réessayez dans un instant." };
    if (!j.ok) return { etat: "erreur", erreur: j.erreur };
    return { etat: "envoye", lien: j.lien, reference: j.reference };
  } catch {
    return { etat: "erreur", erreur: "Pas de connexion pour le moment. Vos informations sont gardées, réessayez dans un instant." };
  }
}

function useChampsClient() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [note, setNote] = useState("");
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  function verifier(): boolean {
    const e: Record<string, string> = {};
    if (!nom.trim()) e.nom = "Ce champ est nécessaire pour continuer.";
    if (telephone.trim() && !estTelephoneValide(telephone)) {
      e.telephone = "Ce numéro ne semble pas correct. Vérifiez-le, par exemple 01 97 00 00 00.";
    }
    setErreurs(e);
    return Object.keys(e).length === 0;
  }
  return { nom, setNom, telephone, setTelephone, note, setNote, erreurs, setErreurs, verifier };
}

export function FormulaireCommande({
  boutique,
  lignes,
  onResultat,
}: {
  boutique: BoutiquePublique;
  lignes: { produit: ProduitPublic; quantite: number }[];
  onResultat: (r: ResultatEnvoi) => void;
}) {
  const c = useChampsClient();
  const [livraison, setLivraison] = useState<"" | "livraison" | "retrait">("");
  const [quartier, setQuartier] = useState("");
  const [paiement, setPaiement] = useState("");
  const [erreur, setErreur] = useState<string>();
  const [enCours, setEnCours] = useState(false);
  const typesPaiement = [...new Set(boutique.moyens_paiement.map((m) => m.type))];

  async function soumettre(e: FormEvent) {
    e.preventDefault();
    if (enCours || !c.verifier()) return;
    setEnCours(true);
    setErreur(undefined);
    const r = await envoyer(
      boutique,
      {
        type: "commande",
        client_nom: c.nom,
        client_telephone: c.telephone,
        client_quartier: quartier,
        note: c.note,
        livraison,
        paiement,
        lignes: lignes.map((l) => ({ produit_id: l.produit.id, quantite: l.quantite })),
      },
      () =>
        messageCommande({
          lignes: lignes.map((l) => ({ nom: l.produit.nom, prix: l.produit.prix, quantite: l.quantite })),
          clientNom: c.nom,
          livraisonOuRetrait: livraison === "livraison" ? "Livraison" : livraison === "retrait" ? "Retrait" : "",
          quartier,
          paiement: paiement ? LIBELLES_PAIEMENT[paiement] : "",
          note: c.note,
          reference: "EXEMPLE",
        }),
    );
    setEnCours(false);
    if (r.etat === "erreur") return setErreur(r.erreur);
    onResultat(r);
  }

  return (
    <form onSubmit={soumettre} className="flex flex-col gap-4" noValidate>
      <Champ label="Votre nom" value={c.nom} onChange={(e) => c.setNom(e.target.value)} erreur={c.erreurs.nom} maxLength={80} autoComplete="name" obligatoire />
      <Champ
        label="Votre numéro (facultatif)"
        aide="Utile si le vendeur doit vous rappeler."
        prefixe="+229"
        inputMode="tel"
        autoComplete="tel"
        value={c.telephone}
        onChange={(e) => c.setTelephone(e.target.value)}
        erreur={c.erreurs.telephone}
      />
      <GroupeChoix
        legende="Livraison ou retrait"
        type="radio"
        name="livraison"
        options={[
          { valeur: "livraison", libelle: "Livraison" },
          { valeur: "retrait", libelle: "Je viens chercher" },
        ]}
        valeurs={livraison ? [livraison] : []}
        onChange={(v) => setLivraison((v[0] as "livraison" | "retrait") ?? "")}
      />
      <Champ label="Votre quartier (facultatif)" value={quartier} onChange={(e) => setQuartier(e.target.value)} maxLength={80} />
      {typesPaiement.length ? (
        <Selection
          label="Moyen de paiement prévu (facultatif)"
          placeholder="Choisir"
          options={typesPaiement.map((t) => ({ valeur: t, libelle: LIBELLES_PAIEMENT[t] ?? t }))}
          value={paiement}
          onChange={(e) => setPaiement(e.target.value)}
        />
      ) : null}
      <ZoneTexte label="Note (facultatif)" rows={3} value={c.note} onChange={(e) => c.setNote(e.target.value)} maxLength={500} />
      <MessageErreur>{erreur}</MessageErreur>
      <Bouton type="submit" chargement={enCours} pleineLargeur taille="lg">
        Commander sur WhatsApp
      </Bouton>
      <p className="text-sm text-ink-soft">
        WhatsApp s&apos;ouvre avec votre commande déjà écrite. Envoyez le message pour la confirmer avec le vendeur.
        Vos informations servent uniquement à cette commande.
      </p>
    </form>
  );
}

function aujourdhuiBenin(): string {
  // Date du jour à Cotonou (UTC+1), au format AAAA-MM-JJ.
  return new Date(Date.now() + 3600_000).toISOString().slice(0, 10);
}

export function FormulaireRendezVous({
  boutique,
  prestations,
  onResultat,
}: {
  boutique: BoutiquePublique;
  prestations: ProduitPublic[];
  onResultat: (r: ResultatEnvoi) => void;
}) {
  const c = useChampsClient();
  const [prestation, setPrestation] = useState(prestations[0]?.id ?? "");
  const [jour, setJour] = useState("");
  const [heure, setHeure] = useState("");
  const [erreur, setErreur] = useState<string>();
  const [enCours, setEnCours] = useState(false);

  async function soumettre(e: FormEvent) {
    e.preventDefault();
    const ok = c.verifier();
    const e2: Record<string, string> = {};
    if (!prestation) e2.prestation = "Choisissez une prestation.";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(jour)) e2.jour = "Choisissez un jour.";
    if (!/^\d{2}:\d{2}$/.test(heure)) e2.heure = "Choisissez une heure.";
    if (Object.keys(e2).length) c.setErreurs((p) => ({ ...p, ...e2 }));
    if (!ok || Object.keys(e2).length || enCours) return;
    setEnCours(true);
    setErreur(undefined);
    const nomPrestation = prestations.find((p) => p.id === prestation)?.nom ?? "";
    const r = await envoyer(
      boutique,
      {
        type: "rendez_vous",
        client_nom: c.nom,
        client_telephone: c.telephone,
        note: c.note,
        rdv_jour: jour,
        rdv_heure: heure,
        lignes: [{ produit_id: prestation, quantite: 1 }],
      },
      () => messageRendezVous({ prestation: nomPrestation, jour, heure, clientNom: c.nom, note: c.note, reference: "EXEMPLE" }),
    );
    setEnCours(false);
    if (r.etat === "erreur") return setErreur(r.erreur);
    onResultat(r);
  }

  if (prestations.length === 0) return null;
  return (
    <form onSubmit={soumettre} className="flex flex-col gap-4" noValidate>
      <Selection
        label="Prestation"
        options={prestations.map((p) => ({ valeur: p.id, libelle: p.nom }))}
        value={prestation}
        onChange={(e) => setPrestation(e.target.value)}
        erreur={c.erreurs.prestation}
        obligatoire
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Champ label="Jour souhaité" type="date" min={aujourdhuiBenin()} value={jour} onChange={(e) => setJour(e.target.value)} erreur={c.erreurs.jour} obligatoire />
        <Champ label="Heure souhaitée" type="time" step={900} value={heure} onChange={(e) => setHeure(e.target.value)} erreur={c.erreurs.heure} obligatoire />
      </div>
      <Champ label="Votre nom" value={c.nom} onChange={(e) => c.setNom(e.target.value)} erreur={c.erreurs.nom} maxLength={80} autoComplete="name" obligatoire />
      <Champ
        label="Votre numéro (facultatif)"
        prefixe="+229"
        inputMode="tel"
        autoComplete="tel"
        value={c.telephone}
        onChange={(e) => c.setTelephone(e.target.value)}
        erreur={c.erreurs.telephone}
      />
      <ZoneTexte label="Note (facultatif)" rows={3} value={c.note} onChange={(e) => c.setNote(e.target.value)} maxLength={500} />
      <MessageErreur>{erreur}</MessageErreur>
      <Bouton type="submit" chargement={enCours} pleineLargeur taille="lg">
        Demander le rendez-vous sur WhatsApp
      </Bouton>
      <p className="text-sm text-ink-soft">
        C&apos;est une demande : le vendeur vous confirme le créneau sur WhatsApp. Aucune disponibilité n&apos;est
        vérifiée en ligne.
      </p>
    </form>
  );
}
