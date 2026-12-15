"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Garde } from "./Garde";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

type Mode = "attente" | "scene" | "image";

/** Vrai si l'appareil peut raisonnablement faire tourner la scène : WebGL2, mouvement permis, assez de cœurs et de mémoire, pas d'économie de données. */
export type Raison = "mouvement" | "donnees" | "faible" | "webgl";

/** Pourquoi la 3D ne démarre pas toute seule (null : elle peut démarrer). Seuils bas : seuls les appareils vraiment limités sont écartés. */
export function raisonSansScene(): Raison | null {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "mouvement";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean; effectiveType?: string } };
  if (nav.connection?.saveData) return "donnees";
  if (nav.connection?.effectiveType && /^(slow-2g|2g)$/.test(nav.connection.effectiveType)) return "donnees";
  if ((nav.hardwareConcurrency ?? 8) <= 2) return "faible";
  if ((nav.deviceMemory ?? 8) < 2) return "faible";
  try {
    const c = document.createElement("canvas");
    if (!(c.getContext("webgl2") || c.getContext("webgl"))) return "webgl";
  } catch {
    return "webgl";
  }
  return null;
}

export function appareilCapable(): boolean {
  return raisonSansScene() === null;
}

/** Bouton qui lance l'animation à la demande (appareil limité ou mouvement réduit) : un clic suffit, c'est un choix du visiteur. */
export function BoutonLancer({ onClick, libelle, className }: { onClick: () => void; libelle: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex min-h-11 items-center gap-2 rounded-md bg-ink/85 px-3.5 text-sm font-semibold text-cream transition-[background-color,scale] duration-200 hover:bg-ink active:scale-[0.97]",
        className,
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4"><path d="M4 2.5l9 5.5-9 5.5z" fill="currentColor" /></svg>
      {libelle}
    </button>
  );
}

/**
 * Hero 3D chargé à la demande : le texte et le titre s'affichent d'abord (le LCP reste du texte), la scène WebGL
 * se charge ensuite, au repos du navigateur. Appareil limité, mouvement réduit ou WebGL absent : image fixe
 * (rendu de la même scène). La scène se met en pause hors écran.
 */
export function Hero3D({ description, poster }: { description: string; poster: string }) {
  const [mode, setMode] = useState<Mode>("attente");
  const [visible, setVisible] = useState(true);
  const [pret, setPret] = useState(false);
  const [raison, setRaison] = useState<Raison | null>(null);
  const boite = useRef<HTMLDivElement>(null);
  const defil = useRef(0);

  useEffect(() => {
    // La scène ne démarre qu'au premier geste du visiteur (souris, doigt, clavier, défilement) :
    // le chargement initial reste léger, l'image fixe est affichée entre-temps.
    const evts = ["pointermove", "pointerdown", "touchstart", "keydown", "scroll", "wheel"] as const;
    const retirer = () => evts.forEach((e) => window.removeEventListener(e, decider));
    function decider() {
      retirer();
      const r = raisonSansScene();
      setRaison(r);
      setMode(r === null ? "scene" : "image");
    }
    evts.forEach((e) => window.addEventListener(e, decider, { passive: true, once: true }));
    return retirer;
  }, []);

  useEffect(() => {
    const el = boite.current;
    if (!el) return undefined;
    const o = new IntersectionObserver((e) => setVisible(e.some((x) => x.isIntersecting)), { threshold: 0.05 });
    o.observe(el);
    const surDefil = () => {
      const h = Math.max(el.offsetHeight, 1);
      defil.current = Math.min(1, Math.max(0, window.scrollY / (h * 1.2)));
    };
    window.addEventListener("scroll", surDefil, { passive: true });
    return () => {
      o.disconnect();
      window.removeEventListener("scroll", surDefil);
    };
  }, []);

  useEffect(() => {
    if (mode !== "scene") return undefined;
    const id = setTimeout(() => setPret(true), 600);
    return () => clearTimeout(id);
  }, [mode]);

  return (
    <div ref={boite} role="img" aria-label={description} className="relative size-full">
      {/* Image fixe présente dès le HTML (priorité haute) : c'est elle que voient les appareils limités, et elle sert d'attente à la scène. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        width={1200}
        height={1000}
        fetchPriority="high"
        decoding="async"
        className={cn("absolute inset-0 size-full object-contain transition-opacity duration-700", mode === "scene" && pret ? "opacity-0" : "opacity-100")}
      />
      {mode === "image" && raison !== "webgl" ? (
        <BoutonLancer onClick={() => setMode("scene")} libelle="Lancer l'animation 3D" className="absolute bottom-3 left-3 z-10" />
      ) : null}
      {mode === "scene" ? (
        <div className={cn("absolute inset-0 transition-opacity duration-700", pret ? "opacity-100" : "opacity-0")}>
          <Garde onErreur={() => { setRaison("webgl"); setPret(false); setMode("image"); }}>
            <HeroScene scrollRef={defil} actif={visible} />
          </Garde>
        </div>
      ) : null}
    </div>
  );
}
