import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/motion/Reveal";
import "@/components/motion/boucles.css";
import { Section } from "@/components/marketing/Section";
import { BoutonLien } from "@/components/ui/Bouton";
import { BadgeExemple } from "@/components/ui/Badge";
import { EcranBoutique, PALETTES, PALETTE_DEFAUT, Telephone } from "@/components/marketing/Telephone";
import { MODELES, MODELES_TEXTES, trouverModele } from "@/content/modeles";
import { SITE } from "@/lib/config/marque";

export function generateStaticParams() {
  return MODELES.map((m) => ({ metier: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/modeles/[metier]">): Promise<Metadata> {
  const { metier } = await params;
  const modele = trouverModele(metier);
  if (!modele) return {};
  const description = `Modèle de boutique « ${modele.nom} » pour ${modele.pourQui.toLowerCase()}. ${modele.misEnAvant}`;
  return {
    title: modele.nom,
    description,
    alternates: { canonical: `/modeles/${modele.slug}` },
    openGraph: { title: `${modele.nom} | ${SITE.nom}`, description, url: `/modeles/${modele.slug}` },
  };
}

export default async function PageModele({ params }: PageProps<"/modeles/[metier]">) {
  const { metier } = await params;
  const modele = trouverModele(metier);
  if (!modele) notFound();
  const palette = PALETTES[modele.slug] ?? PALETTE_DEFAUT;

  return (
    <>
      <Section titreId="titre-modele">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal distance={0} className="lg:col-span-7">
            <BoutonLien href="/modeles" variante="texte">
              Tous les modèles
            </BoutonLien>
            <h1 id="titre-modele" className="mt-6 max-w-[14ch] font-display text-[clamp(2.5rem,1.4rem+4.4vw,4.75rem)] font-semibold leading-[1.02]">
              {modele.nom}
            </h1>
            <p className="mt-4 flex flex-wrap items-center gap-3 text-ink-soft">
              <BadgeExemple libelle={MODELES_TEXTES.libelleExemple} />
              <span>{modele.pourQui}</span>
            </p>
            <h2 className="mt-10 text-h3">Ce que ce modèle met en avant</h2>
            <p className="mt-3 text-lead text-ink-soft">{modele.misEnAvant}</p>
            <p className="mt-6 text-ink-soft">
              C&apos;est un point de départ : vous changez les couleurs, les photos, les textes et les produits.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <BoutonLien href="/vendeur/creer" taille="lg" fleche>
                {MODELES_TEXTES.libelleCreer}
              </BoutonLien>
              {modele.boutiqueDemo ? (
                <BoutonLien href={`/b/${modele.boutiqueDemo}`} taille="lg" variante="contour">
                  {MODELES_TEXTES.libelleBoutiqueExemple}
                </BoutonLien>
              ) : null}
            </div>
          </Reveal>
          <figure className="relative flex justify-center overflow-hidden rounded-lg border border-linen px-4 pb-16 pt-12 lg:col-span-5" style={{ backgroundColor: palette.teinte }}>
            <span aria-hidden="true" className="surtitre absolute left-4 top-4 text-ink">
              Exemple
            </span>
            <Telephone className="" description={`Exemple de boutique du modèle ${modele.nom}, avec des produits d'exemple.`}>
              <EcranBoutique metier={modele.slug} />
            </Telephone>
            <figcaption className="absolute inset-x-4 bottom-4 text-sm text-ink">
              Aperçu dessiné aux couleurs du modèle. Produits, prix et boutique fictifs.
            </figcaption>
          </figure>
        </div>
      </Section>
    </>
  );
}
