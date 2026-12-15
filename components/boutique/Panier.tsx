"use client";

import { useEffect, useRef, useState } from "react";
import { usePanier } from "@/hooks/usePanier";
import { calculerTotal, formaterFCFA, libellePrix } from "@/lib/prix";
import { Bouton, BoutonLien } from "@/components/ui/Bouton";
import { Encadre } from "@/components/vendeur/Communs";
import { X } from "@/components/icones";
import { Minus, Plus } from "lucide-react";
import { FormulaireCommande, FormulaireRendezVous, type ResultatEnvoi } from "./FormulaireCommande";
import type { BoutiquePublique, ProduitPublic } from "./types";

export function BoutonAjouter({ boutiqueId, produitId, nom }: { boutiqueId: string; produitId: string; nom: string }) {
  const { panier, ajouter, definir } = usePanier(boutiqueId);
  const q = panier[produitId] ?? 0;
  if (q === 0) {
    return (
      <Bouton variante="secondaire" onClick={() => ajouter(produitId)} pleineLargeur className="px-3">
        <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
        <span className="sm:hidden">Ajouter</span>
        <span className="hidden sm:inline">Ajouter à ma commande</span>
        <span className="sr-only"> : {nom}</span>
      </Bouton>
    );
  }
  return <Quantite quantite={q} nom={nom} onChange={(n) => definir(produitId, n)} />;
}

function Quantite({ quantite, nom, onChange }: { quantite: number; nom: string; onChange: (n: number) => void }) {
  return (
    <div className="flex items-center gap-2" role="group" aria-label={`Quantité pour ${nom}`}>
      <Bouton variante="contour" onClick={() => onChange(quantite - 1)} aria-label={`Retirer un ${nom}`} className="w-11 px-0">
        <Minus size={18} strokeWidth={1.75} aria-hidden="true" />
      </Bouton>
      <span className="min-w-8 text-center font-semibold tabular-nums" aria-live="polite">
        {quantite}
      </span>
      <Bouton variante="contour" onClick={() => onChange(quantite + 1)} aria-label={`Ajouter un ${nom}`} className="w-11 px-0" disabled={quantite >= 99}>
        <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
      </Bouton>
    </div>
  );
}

function Resultat({ r, onFermer }: { r: ResultatEnvoi; onFermer: () => void }) {
  if (r.etat === "demo") {
    return (
      <div className="flex flex-col gap-4">
        <Encadre ton="alerte" titre="Boutique de démonstration" role="status">
          <p>
            Dans une vraie boutique, WhatsApp s&apos;ouvrirait maintenant avec ce message, envoyé au vendeur. Ici, rien
            n&apos;est envoyé ni enregistré.
          </p>
        </Encadre>
        <p className="text-sm font-semibold">Message d&apos;exemple :</p>
        <pre className="whitespace-pre-wrap rounded-md border border-linen bg-paper p-4 font-sans text-sm">{r.message}</pre>
        <Bouton variante="contour" onClick={onFermer}>
          Fermer
        </Bouton>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4">
      <Encadre ton="succes" titre={`Référence ${r.reference}`} role="status">
        <p>WhatsApp va s&apos;ouvrir avec votre message. Envoyez-le pour que le vendeur reçoive votre demande.</p>
      </Encadre>
      <BoutonLien href={r.lien} externe pleineLargeur taille="lg">
        Ouvrir WhatsApp
      </BoutonLien>
      <Bouton variante="contour" onClick={onFermer}>
        Fermer
      </Bouton>
    </div>
  );
}

/** Tiroir simple, sans bibliothèque : dialog natif, accessible au clavier. */
function Tiroir({ ouvert, onFermer, titre, children }: { ouvert: boolean; onFermer: () => void; titre: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (ouvert && !d.open) d.showModal();
    if (!ouvert && d.open) d.close();
  }, [ouvert]);
  return (
    <dialog
      ref={ref}
      onClose={onFermer}
      aria-label={titre}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-lg bg-paper p-0 text-ink backdrop:bg-deep/50 md:m-auto md:max-w-lg md:rounded-lg"
    >
      <div className="sticky top-0 flex items-center justify-between border-b border-linen bg-paper px-5 py-3">
        <h2 className="font-display text-xl font-semibold">{titre}</h2>
        <button type="button" onClick={onFermer} className="flex size-11 items-center justify-center rounded-sm hover:bg-sand" aria-label="Fermer">
          <X size={20} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </dialog>
  );
}

/** Barre de commande en bas d'écran + tiroir avec le récapitulatif et le formulaire. */
export function Panier({ boutique, produits }: { boutique: BoutiquePublique; produits: ProduitPublic[] }) {
  const { panier, definir, vider, nombreArticles } = usePanier(boutique.id);
  const [ouvert, setOuvert] = useState(false);
  const [resultat, setResultat] = useState<ResultatEnvoi | null>(null);
  const parId = new Map(produits.map((p) => [p.id, p]));
  const lignes = Object.entries(panier)
    .map(([id, quantite]) => ({ produit: parId.get(id), quantite }))
    .filter((l): l is { produit: ProduitPublic; quantite: number } => Boolean(l.produit));
  const { total } = calculerTotal(lignes.map((l) => ({ prix: l.produit.prix, quantite: l.quantite })));

  function surResultat(r: ResultatEnvoi) {
    setResultat(r);
    if (r.etat === "envoye") {
      vider();
      window.location.assign(r.lien);
    }
  }

  if (lignes.length === 0 && !ouvert) return null;
  return (
    <>
      {lignes.length > 0 ? (
        <div className="monte-panier fixed inset-x-0 bottom-0 z-30 border-t border-linen bg-cream/85 shadow-3 backdrop-blur-xl backdrop-saturate-150">
          <div className="container-page flex items-center justify-between gap-4 py-3">
            <p className="text-sm">
              <span className="font-semibold">
                {nombreArticles} article{nombreArticles > 1 ? "s" : ""}
              </span>
              <span className="block tabular-nums text-ink-soft">
                {total == null ? "Total à confirmer" : `Total estimé : ${formaterFCFA(total)}`}
              </span>
            </p>
            <Bouton onClick={() => setOuvert(true)}>Voir ma commande</Bouton>
          </div>
        </div>
      ) : null}
      <Tiroir
        ouvert={ouvert}
        titre="Ma commande"
        onFermer={() => {
          setOuvert(false);
          setResultat(null);
        }}
      >
        {resultat ? (
          <Resultat r={resultat} onFermer={() => { setOuvert(false); setResultat(null); }} />
        ) : lignes.length === 0 ? (
          <p className="text-ink-soft">Votre commande est vide.</p>
        ) : (
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col divide-y divide-linen">
              {lignes.map((l) => (
                <li key={l.produit.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold">{l.produit.nom}</p>
                    <p className="text-sm tabular-nums text-ink-soft">{libellePrix(l.produit.prix)}</p>
                  </div>
                  <Quantite quantite={l.quantite} nom={l.produit.nom} onChange={(n) => definir(l.produit.id, n)} />
                </li>
              ))}
            </ul>
            <p className="font-semibold tabular-nums">
              {total == null ? "Total : à confirmer avec le vendeur (un prix est sur demande)" : `Total estimé : ${formaterFCFA(total)}`}
            </p>
            {boutique.est_demo ? (
              <Encadre ton="alerte" titre="Boutique de démonstration">
                <p>Vous pouvez essayer : le message sera seulement affiché, rien n&apos;est envoyé ni enregistré.</p>
              </Encadre>
            ) : null}
            <FormulaireCommande boutique={boutique} lignes={lignes} onResultat={surResultat} />
          </div>
        )}
      </Tiroir>
    </>
  );
}

/** Bloc de demande de rendez-vous (boutiques en mode rendez_vous). */
export function BlocRendezVous({ boutique, prestations }: { boutique: BoutiquePublique; prestations: ProduitPublic[] }) {
  const [resultat, setResultat] = useState<ResultatEnvoi | null>(null);
  if (prestations.length === 0) return null;
  return (
    <section id="rendez-vous" aria-labelledby="titre-rdv" className="scroll-mt-6 rounded-md border border-linen bg-cream p-5">
      <h2 id="titre-rdv" className="text-h3">
        Demander un rendez-vous
      </h2>
      {boutique.est_demo ? (
        <div className="mt-4">
          <Encadre ton="alerte" titre="Boutique de démonstration">
            <p>Vous pouvez essayer : le message sera seulement affiché, rien n&apos;est envoyé ni enregistré.</p>
          </Encadre>
        </div>
      ) : null}
      <div className="mt-4">
        {resultat ? (
          <Resultat r={resultat} onFermer={() => setResultat(null)} />
        ) : (
          <FormulaireRendezVous
            boutique={boutique}
            prestations={prestations}
            onResultat={(r) => {
              setResultat(r);
              if (r.etat === "envoye") window.location.assign(r.lien);
            }}
          />
        )}
      </div>
    </section>
  );
}
