import type { Metadata } from "next";
import { AvantApresSection } from "@/components/marketing/AvantApresSection";
import { CommentCaMarche } from "@/components/marketing/CommentCaMarche";
import { DeuxVoies, type Voie } from "@/components/marketing/DeuxVoies";
import { Engagements } from "@/components/marketing/Engagements";
import { Faq } from "@/components/marketing/Faq";
import { Hero } from "@/components/marketing/Hero";
import { ModelesParMetier } from "@/components/marketing/ModelesParMetier";
import { MoyensPaiement } from "@/components/marketing/MoyensPaiement";
import { SectionFilm } from "@/components/marketing/SectionFilm";
import { BandeFilm } from "@/components/marketing/BandeFilm";
import { ToutEnUn } from "@/components/marketing/ToutEnUn";
import { BandeMotsCles } from "@/components/marketing/BandeMotsCles";
import {
  AVANT_APRES,
  BANDE,
  CONTACT_ACCUEIL_TITRE,
  SURTITRES,
  ETAPES,
  HERO,
  PAIEMENTS,
  TOUT_EN_UN,
  VOIES,
} from "@/content/accueil";
import { ENGAGEMENTS } from "@/content/engagements";
import { FAQ } from "@/content/faq";
import { MODELES, MODELES_TEXTES } from "@/content/modeles";
import { SEO } from "@/content/seo";
import { ContactCompact } from "./_composants/ContactCompact";
import { SectionListeAttente } from "./_composants/SectionListeAttente";
import { SectionTarifs } from "./_composants/SectionTarifs";

export const metadata: Metadata = {
  title: { absolute: SEO.accueil.titre },
  description: SEO.accueil.description,
  alternates: { canonical: "/" },
  openGraph: { title: SEO.accueil.titre, description: SEO.accueil.description, url: "/" },
};

export default function Accueil() {
  return (
    <>
      <Hero {...HERO} />

      <BandeMotsCles mots={BANDE.mots} libellePause={BANDE.libellePause} />

      <MoyensPaiement {...PAIEMENTS} surtitre={SURTITRES.paiements} />

      <BandeFilm
        scene="paiements"
        legende="Mobile money, colis à la livraison, espèces : trois façons de payer, une seule commande."
        description="Film 3D : des pièces partent d'un téléphone vers une boutique, un colis arrive, une pile de pièces monte."
      />

      <ToutEnUn {...TOUT_EN_UN} surtitre={SURTITRES.toutEnUn} bouton={HERO.ctaPrincipal} />

      <BandeFilm
        scene="toutEnUn"
        mots={TOUT_EN_UN.elements.map((e) => e.titre.replace(/\.$/, ""))}
        legende="Catalogue, WhatsApp, paiement, suivi, lien, domaine : tout tourne autour du même téléphone."
        description="Film 3D : huit étiquettes (catalogue, WhatsApp, paiement, suivi, lien, téléphone, domaine, assistance) tournent autour d'un téléphone."
      />

      <SectionFilm />

      <AvantApresSection {...AVANT_APRES} phraseFin={undefined} surtitre={SURTITRES.avantApres} />

      <BandeFilm
        scene="avantApres"
        legende="Des messages éparpillés qui s'alignent en commandes rangées. Situation type, à titre d'exemple."
        description="Film 3D : des notes éparpillées se rangent en une grille de commandes alignées, puis se dispersent de nouveau."
      />

      <CommentCaMarche {...ETAPES} surtitre={SURTITRES.etapes} />

      <BandeFilm
        scene="etapes"
        mots={ETAPES.etapes.map((e) => e.titre)}
        legende="Quatre marches, une balle : choisir, ajouter, brancher, partager."
        description="Film 3D : une balle monte quatre marches numérotées, chaque marche s'allume à son passage."
      />

      <DeuxVoies {...VOIES} voies={VOIES.voies as [Voie, Voie]} surtitre={SURTITRES.voies} />

      <BandeFilm
        scene="voies"
        legende="À gauche, vous posez les blocs vous-même. À droite, l'agence les livre."
        description="Film 3D : deux téléphones ; à gauche des blocs se posent d'eux-mêmes, à droite un colis de l'agence livre les blocs."
      />

      <ModelesParMetier
        titre={MODELES_TEXTES.titre}
        introduction={MODELES_TEXTES.introduction}
        mention={MODELES_TEXTES.mention}
        libelleLien={MODELES_TEXTES.libelleLien}
        libelleExemple={MODELES_TEXTES.libelleExemple}
        legendeImageAbsente={MODELES_TEXTES.legendeImageAbsente}
        surtitre={SURTITRES.modeles}
        modeles={MODELES.map((m) => ({
          nom: m.nom,
          metier: m.pourQui,
          href: `/modeles/${m.slug}`,
          descriptionImage: m.descriptionCapture,
          apercu: m.slug,
        }))}
      />

      <BandeFilm
        scene="modeles"
        noms={MODELES.map((m) => m.nom)}
        legende="Huit modèles, un par métier : chacun se transforme en votre boutique."
        description="Film 3D : un carrousel de huit modèles de boutique tourne, avec le modèle de face au premier plan."
      />

      <SectionTarifs surtitre={SURTITRES.tarifs} />

      <BandeFilm
        scene="tarifs"
        legende="Trois façons de démarrer, de la plus légère à la plus complète. Les tarifs seront affichés dès qu'ils seront validés."
        description="Film 3D : trois piliers de hauteur croissante, avec une pièce qui tourne au-dessus de chacun, sans aucun prix affiché."
      />

      <Engagements {...ENGAGEMENTS} surtitre={SURTITRES.engagements} />

      <Faq titre={FAQ.titre} questions={FAQ.questions} surtitre={SURTITRES.questions} />

      {/* Finale : la liste d'attente sert d'appel final (section sombre, très grand titre). */}
      <SectionListeAttente
        sombre
        surtitre={SURTITRES.listeAttente}
        complement={<ContactCompact titre={CONTACT_ACCUEIL_TITRE} surSombre />}
      />
    </>
  );
}
