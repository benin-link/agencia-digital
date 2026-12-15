"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { z } from "zod";
import { Bouton } from "@/components/ui/Bouton";
import { CaseACocher, MessageErreur } from "@/components/ui/Champ";
import { proposerSlug, schemaBoutique } from "@/lib/validation/boutique";
import { creerBoutique, enregistrerLogo } from "@/app/vendeur/actions";
import {
  GroupeApparence,
  GroupeContact,
  GroupeIdentite,
  GroupePaiement,
  type Erreurs,
  type SaisieBoutique,
} from "./ChampsBoutique";
import { TeleversementImage } from "./TeleversementImage";
import { televerserImage } from "./televersement";

const ETAPES = [
  { titre: "Votre boutique", champs: ["nom", "metier"] },
  { titre: "WhatsApp et adresse", champs: ["whatsapp", "slug", "quartier", "ville"] },
  { titre: "Logo et couleur", champs: ["couleur_principale"] },
  { titre: "Paiement", champs: ["moyens_paiement"] },
] as const;

function erreursDe(e: z.ZodError): Erreurs {
  const r: Erreurs = {};
  for (const i of e.issues) {
    const k = i.path.join(".");
    if (!r[k]) r[k] = i.message === "Invalid input" ? "Ce champ est nécessaire pour continuer." : i.message;
  }
  return r;
}

export function AssistantCreation({ urlSite }: { urlSite: string }) {
  const router = useRouter();
  const [etape, setEtape] = useState(0);
  const [valeurs, setValeurs] = useState<SaisieBoutique>({
    nom: "",
    metier: "",
    description: "",
    whatsapp: "",
    quartier: "",
    ville: "Cotonou",
    couleur_principale: "#0E4430",
    slug: "",
    moyens_paiement: [{ type: "mtn_momo", numero: "", nom_titulaire: "", instructions: "" }],
  });
  const [slugTouche, setSlugTouche] = useState(false);
  const [logo, setLogo] = useState<File | null>(null);
  const [consentement, setConsentement] = useState(false);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [erreurGlobale, setErreurGlobale] = useState<string>();
  const [enCours, setEnCours] = useState(false);

  function changer<K extends keyof SaisieBoutique>(cle: K, v: SaisieBoutique[K]) {
    setValeurs((prec) => {
      const suivant = { ...prec, [cle]: v };
      if (cle === "nom" && !slugTouche) suivant.slug = proposerSlug(String(v));
      return suivant;
    });
    if (cle === "slug") setSlugTouche(true);
    setErreurs((e) => ({ ...e, [cle]: "" }));
  }

  function verifierEtape(n: number): boolean {
    const r = schemaBoutique.safeParse(valeurs);
    const toutes = r.success ? {} : erreursDe(r.error);
    const prefixes = ETAPES[n].champs as readonly string[];
    const propres = Object.fromEntries(Object.entries(toutes).filter(([k]) => prefixes.some((p) => k === p || k.startsWith(`${p}.`))));
    setErreurs(propres);
    return Object.keys(propres).length === 0;
  }

  async function terminer() {
    if (!verifierEtape(3)) return;
    if (!consentement) {
      setErreurs({ consentement: "Acceptez les conditions d'utilisation pour continuer." });
      return;
    }
    setEnCours(true);
    setErreurGlobale(undefined);
    const r = await creerBoutique({ boutique: valeurs, consentement: true });
    if (!r.ok) {
      setEnCours(false);
      setErreurGlobale(r.erreur);
      if (r.champs) {
        setErreurs(Object.fromEntries(Object.entries(r.champs).map(([k, v]) => [k.replace(/^boutique\./, ""), v])));
        const premiere = ETAPES.findIndex((e) =>
          Object.keys(r.champs!).some((k) => (e.champs as readonly string[]).some((c) => k.replace(/^boutique\./, "").startsWith(c))),
        );
        if (premiere >= 0) setEtape(premiere);
      }
      return;
    }
    if (logo) {
      const t = await televerserImage(r.donnees.id, logo, "logo");
      if (t.ok) await enregistrerLogo(t.chemin);
    }
    router.push("/vendeur?cree=1");
  }

  return (
    <div className="flex flex-col gap-8">
      <ol className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Étapes">
        {ETAPES.map((e, i) => (
          <li
            key={e.titre}
            aria-current={i === etape ? "step" : undefined}
            className={i === etape ? "font-semibold text-forest" : "text-ink-soft"}
          >
            {i + 1}. {e.titre}
          </li>
        ))}
      </ol>

      <section key={etape} aria-labelledby="titre-etape" className="entre-etape flex flex-col gap-6">
        <h2 id="titre-etape" className="text-h3">
          {ETAPES[etape].titre}
        </h2>
        {etape === 0 ? <GroupeIdentite valeurs={valeurs} changer={changer} erreurs={erreurs} /> : null}
        {etape === 1 ? <GroupeContact valeurs={valeurs} changer={changer} erreurs={erreurs} urlSite={urlSite} /> : null}
        {etape === 2 ? (
          <div className="flex flex-col gap-6">
            <TeleversementImage
              label="Logo (facultatif)"
              aide="Une image carrée, bien nette. Vous pourrez la changer plus tard."
              type="logo"
              onFichier={setLogo}
            />
            <GroupeApparence valeurs={valeurs} changer={changer} erreurs={erreurs} />
          </div>
        ) : null}
        {etape === 3 ? (
          <div className="flex flex-col gap-6">
            <GroupePaiement valeurs={valeurs} changer={changer} erreurs={erreurs} />
            <CaseACocher
              checked={consentement}
              onChange={(e) => setConsentement(e.target.checked)}
              erreur={erreurs.consentement}
              label={
                <>
                  J&apos;accepte les{" "}
                  <Link href="/conditions" className="text-meadow underline underline-offset-[3px]">
                    conditions d&apos;utilisation
                  </Link>{" "}
                  et la{" "}
                  <Link href="/confidentialite" className="text-meadow underline underline-offset-[3px]">
                    politique de confidentialité
                  </Link>
                  .
                </>
              }
            />
          </div>
        ) : null}
      </section>

      <MessageErreur>{erreurGlobale}</MessageErreur>

      <div className="flex flex-wrap gap-3">
        {etape > 0 ? (
          <Bouton variante="contour" onClick={() => setEtape(etape - 1)} disabled={enCours}>
            Retour
          </Bouton>
        ) : null}
        {etape < ETAPES.length - 1 ? (
          <Bouton fleche onClick={() => verifierEtape(etape) && setEtape(etape + 1)}>
            Continuer
          </Bouton>
        ) : (
          <Bouton onClick={terminer} chargement={enCours}>
            Créer ma boutique
          </Bouton>
        )}
      </div>
      <p className="text-sm text-ink-soft">
        Votre boutique reste en brouillon : personne ne la voit tant que vous ne l&apos;avez pas mise en ligne.
      </p>
    </div>
  );
}
