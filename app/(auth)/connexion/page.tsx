import { EcranBoutique, Telephone } from "@/components/marketing/Telephone";
import type { Metadata } from "next";
import { Suspense } from "react";
import { FormulaireConnexion } from "./FormulaireConnexion";
import { cheminSuivantSur, supabaseConfigure } from "@/lib/supabase/config";
import { EnTeteEspace, Encadre, ServiceNonConfigure } from "@/components/vendeur/Communs";

export const metadata: Metadata = {
  title: "Se connecter",
  robots: { index: false },
};

async function Contenu({ searchParams }: { searchParams: PageProps<"/connexion">["searchParams"] }) {
  const sp = await searchParams;
  const valeur = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const suivant = cheminSuivantSur(valeur("suivant"));
  return (
    <div className="flex flex-col gap-6">
      {valeur("deconnecte") ? (
        <Encadre ton="succes" role="status">
          <p>Vous êtes déconnecté. À bientôt.</p>
        </Encadre>
      ) : null}
      {valeur("erreur") ? (
        <Encadre ton="erreur" titre="Ce lien ne fonctionne plus" role="alert">
          <p>Le lien a peut-être expiré ou a déjà servi. Demandez-en un nouveau ci-dessous.</p>
        </Encadre>
      ) : null}
      {supabaseConfigure() ? <FormulaireConnexion suivant={suivant} /> : <ServiceNonConfigure />}
    </div>
  );
}

export default function PageConnexion(props: PageProps<"/connexion">) {
  return (
    <>
      <EnTeteEspace titre="Espace vendeur" />
      <main id="contenu" className="grid flex-1 lg:grid-cols-2">
        <div className="container-page flex flex-col py-10 lg:max-w-none lg:justify-center lg:px-16 lg:py-12">
          <div className="mx-auto w-full max-w-md lg:mx-0">
            <p className="surtitre mb-5 flex items-center gap-3 text-ink-soft">
              <span aria-hidden="true" className="h-px w-8 bg-stem" />
              Espace vendeur
            </p>
            <h1 className="font-display text-[clamp(2.5rem,1.6rem+3vw,3.75rem)] font-semibold leading-[1.02]">
              Se <em>connecter</em>
            </h1>
            <p className="mt-4 mb-8 text-ink-soft">
              Pour créer ou gérer votre boutique, indiquez votre adresse e-mail. Le premier lien crée aussi votre compte.
            </p>
            <Suspense fallback={<p className="text-ink-soft">Un instant...</p>}>
              <Contenu searchParams={props.searchParams} />
            </Suspense>
          </div>
        </div>
        <div aria-hidden="true" className="on-dark texture-encre relative hidden items-center justify-center overflow-hidden lg:flex">
          <Telephone description="" className="w-[15rem]">
            <EcranBoutique />
          </Telephone>
          <p className="surtitre absolute bottom-6 left-8 text-mist">Aperçu d&apos;exemple</p>
        </div>
      </main>
    </>
  );
}
