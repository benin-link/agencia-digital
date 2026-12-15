import { cacheLife } from "next/cache";
import "@/components/motion/boucles.css";
import { EnTete } from "@/components/ui/EnTete";
import { PiedDePage } from "@/components/ui/PiedDePage";
import { NAVIGATION, PIED, ligneFin } from "@/content/navigation";
import { SITE } from "@/lib/config/marque";
import { RetourHaut } from "@/components/ui/RetourHaut";
import { BoutonWhatsAppFlottant } from "./_composants/BoutonWhatsAppFlottant";

/** Année courante, mise en cache : Next ne permet pas de lire l'heure directement dans un rendu mis en cache. */
async function anneeCourante() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default async function MarketingLayout({ children }: { children: React.ReactNode }) {
  const annee = await anneeCourante();
  return (
    <>
      <div aria-hidden="true" className="progression-lecture" />
      <EnTete nom={SITE.nom} {...NAVIGATION} />
      <main id="contenu" className="flex-1">
        {children}
      </main>
      <PiedDePage
        nom={SITE.nom}
        description={PIED.description}
        colonnes={PIED.colonnes}
        mentionPrix={PIED.mentionPrix}
        libelleNavigation={PIED.libelleNavigation}
        ligneFin={ligneFin(annee)}
      />
      <BoutonWhatsAppFlottant />
      <RetourHaut />
    </>
  );
}
