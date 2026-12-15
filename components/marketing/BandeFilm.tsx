"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { BoutonLancer, raisonSansScene, type Raison } from "@/components/three/Hero3D";
import type { NomScene } from "@/components/three/Scenes";
import { cn } from "@/lib/utils";
import { Garde } from "@/components/three/Garde";

const Scenes = dynamic(() => import("@/components/three/Scenes"), { ssr: false });

type Etat = "attente" | "scene" | "calme";

/**
 * Film d'une section : bande 3D en boucle, montée seulement quand elle approche de l'écran (un seul contexte WebGL à la fois ou presque),
 * démontée dès qu'elle est loin. Appareil limité, économie de données ou mouvement réduit : bande calme avec la légende seule.
 */
export function BandeFilm({
  scene,
  legende,
  description,
  mots,
  noms,
}: {
  scene: NomScene;
  legende: string;
  description: string;
  mots?: string[];
  noms?: string[];
}) {
  const boite = useRef<HTMLDivElement>(null);
  const [etat, setEtat] = useState<Etat>("attente");
  const [proche, setProche] = useState(false);
  const [raison, setRaison] = useState<Raison | null>(null);

  useEffect(() => {
    const el = boite.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([e]) => {
        setProche(e.isIntersecting);
        if (e.isIntersecting) {
          const r = raisonSansScene();
          setRaison(r);
          setEtat((s) => (s === "attente" ? (r === null ? "scene" : "calme") : s));
        }
      },
      { rootMargin: "150px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div className="border-y border-linen bg-paper py-6 md:py-8">
      <figure className="container-page">
        <div
          ref={boite}
          role="img"
          aria-label={description}
          className={cn("relative aspect-[4/3] overflow-hidden rounded-lg border border-linen bg-sand/60 sm:aspect-[21/9]")}
        >
          {etat === "scene" && proche ? (
            <div className="absolute inset-0 animate-[apparait_700ms_ease-out_both]">
              <Garde onErreur={() => { setRaison("webgl"); setEtat("calme"); }}>
                <Scenes scene={scene} mots={mots} noms={noms} />
              </Garde>
            </div>
          ) : null}
          {etat === "calme" && raison !== "webgl" ? (
            <BoutonLancer onClick={() => setEtat("scene")} libelle="Lancer le film" className="absolute bottom-3 left-3" />
          ) : null}
        </div>
        <figcaption className="mt-3 flex items-baseline gap-3 text-xs text-ink-soft">
          <span aria-hidden="true" className="surtitre shrink-0 !text-[11px] text-forest">Film</span>
          <span>{legende}</span>
        </figcaption>
      </figure>
    </div>
  );
}
