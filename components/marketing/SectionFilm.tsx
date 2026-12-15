import { Reveal } from "@/components/motion/Reveal";
import { FilmVideo } from "./FilmVideo";
import { Section, TitreSection } from "./Section";

/** Section sombre « film » : la création d'une boutique racontée en cinq chapitres, sans une ligne de texte à lire. */
export function SectionFilm() {
  return (
    <Section id="film" titreId="titre-film" ton="sombre" className="overflow-hidden">
      <Reveal className="mb-8 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <TitreSection id="titre-film" surSombre surtitre={{ libelle: "En images" }}>
            Regardez une boutique se *construire*.
          </TitreSection>
        </div>
        <p className="text-lead text-mist lg:col-span-5">
          Du premier bloc à la mise en ligne : le nom, les couleurs, les produits, le bouton WhatsApp. Ce que vous voyez est
          une boutique d&apos;exemple en 3D, pas celle d&apos;un client.
        </p>
      </Reveal>
      <FilmVideo
        large={{ webm: "/films/creation-16x9.webm", mp4: "/films/creation-16x9.mp4", poster: "/films/creation-16x9-poster.webp" }}
        haut={{ webm: "/films/creation-9x16.webm", mp4: "/films/creation-9x16.mp4", poster: "/films/creation-9x16-poster.webp" }}
        description="Film 3D de 12 secondes : un téléphone affiche une boutique d'exemple, ses produits d'exemple et un message de commande WhatsApp arrivent de tous les côtés et s'assemblent, puis le badge « En ligne » apparaît."
      />
    </Section>
  );
}
