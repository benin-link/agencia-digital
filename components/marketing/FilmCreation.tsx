"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { MotifProduit, PALETTES, PRIX_EXEMPLE, PRODUITS_EXEMPLE } from "./Telephone";
import "./film.css";

const CHAPITRES = [
  ["01", "Le squelette de la page"],
  ["02", "Le nom et les couleurs"],
  ["03", "Les produits"],
  ["04", "La commande WhatsApp"],
  ["05", "En ligne"],
] as const;

/** Éclats de la mise en ligne : losange, triangle, arche, point. */
function Eclat({ i }: { i: number }) {
  const couleurs = ["#1DB954", "#E9A23B", "#9C3D1E", "#FCF9F1"];
  const c = couleurs[i % 4];
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      {i % 4 === 0 ? <path d="M10 1 19 10 10 19 1 10Z" fill={c} /> : null}
      {i % 4 === 1 ? <path d="M2 18 10 3 18 18Z" fill={c} /> : null}
      {i % 4 === 2 ? <path d="M3 18V10a7 7 0 0 1 14 0v8Z" fill="none" stroke={c} strokeWidth="2.4" /> : null}
      {i % 4 === 3 ? <circle cx="10" cy="10" r="6" fill="none" stroke={c} strokeWidth="2.4" /> : null}
    </svg>
  );
}

/**
 * « Film » : une boutique se construit sous les yeux du visiteur, avec une caméra qui zoome et se déplace,
 * des blocs qui entrent de tous les côtés, des pastilles de couleur qui volent, un téléphone qui glisse
 * et des éclats à la mise en ligne. Boucle de 56 s, CSS pur. Se met en pause hors écran, avec le bouton
 * et avec la pause globale. Sous prefers-reduced-motion : image finale fixe. Données d'exemple évidentes.
 */
export function FilmCreation({ description }: { description: string }) {
  const racine = useRef<HTMLDivElement>(null);
  const [manuel, setManuel] = useState(false);
  const [visible, setVisible] = useState(true);
  const palette = PALETTES.mode;
  const produits = PRODUITS_EXEMPLE.mode;

  useEffect(() => {
    const el = racine.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    const o = new IntersectionObserver((e) => setVisible(e.some((x) => x.isIntersecting)), { threshold: 0.1 });
    o.observe(el);
    return () => o.disconnect();
  }, []);

  return (
    <div ref={racine} className={cn("film w-full", (manuel || !visible) && "film-pause")}>
      <div role="img" aria-label={description} className="f-stage">
        {/* Décor lointain : formes qui dérivent, derrière la caméra */}
        <div aria-hidden="true">
          <div className="f-bg" style={{ left: "75%", top: "58%", width: "9%" }}>
            <svg viewBox="0 0 100 100" className="f-drift" fill="none" stroke="#2A7A5C" strokeWidth="1.6">
              <path d="M50 4 96 50 50 96 4 50Z" />
              <path d="M50 26 74 50 50 74 26 50Z" fill="#0E4430" />
            </svg>
          </div>
          <div className="f-bg" style={{ left: "3%", top: "62%", width: "7%" }}>
            <svg viewBox="0 0 100 100" className="f-drift b" fill="none" stroke="#2A7A5C" strokeWidth="1.6">
              <path d="M14 90V50a36 36 0 0 1 72 0v40Z" />
              <path d="M32 90V52a18 18 0 0 1 36 0v38Z" fill="#0E4430" />
            </svg>
          </div>
          <div className="f-bg" style={{ left: "52%", top: "4%", width: "6%" }}>
            <svg viewBox="0 0 100 100" className="f-drift b" fill="none" stroke="#2A7A5C" strokeWidth="1.6">
              <path d="M6 88 38 28 70 88Z" />
              <path d="M44 88 72 36 98 88Z" fill="#0E4430" />
            </svg>
          </div>
          <div className="f-bg" style={{ left: "92%", top: "10%", width: "4%" }}>
            <svg viewBox="0 0 100 100" className="f-drift" fill="none" stroke="#E9A23B" strokeWidth="3">
              <circle cx="50" cy="50" r="40" />
            </svg>
          </div>
        </div>

        <div className="f-scene f-anim">
          <div className="f-camera f-anim">
            <div className="f-win f-anim" aria-hidden="true">
              <div className="f-chrome">
                <i />
                <i />
                <i />
                <b>votre-boutique</b>
              </div>
              <div className="f-body">
                <div className="f-blk f-head f-anim" />
                <div className="f-fill f-anim">
                  <span className="f-nom f-anim">Boutique d&apos;exemple</span>
                  <span className="f-texte f-anim">Commandez en un message, payez par mobile money.</span>
                </div>
                <div className="f-barres f-anim">
                  <span className="a f-anim f-t1" />
                  <span className="b f-anim f-t2" />
                </div>
                {produits.map((nom, i) => (
                  <div key={nom} className={cn("f-blk f-card f-anim", `f-c${i}`)} style={{ left: `${3 + i * 24.3}%` }}>
                    <div className={cn("f-cf f-anim", `f-cf${i}`)}>
                      <div className={cn("f-im f-anim", `f-im${i}`)}>
                        <MotifProduit i={i} palette={palette} />
                      </div>
                      <span className="f-nm">{nom}</span>
                      <span className={cn("f-pr f-anim", `f-pr${i}`)}>{PRIX_EXEMPLE}</span>
                    </div>
                  </div>
                ))}
                <div className="f-blk f-btn f-anim">
                  <div className="f-btnfill f-anim">Commander sur WhatsApp</div>
                </div>
              </div>
            </div>

            {["#0E4430", "#1F3B5B", "#9C3D1E"].map((c, i) => (
              <span key={c} aria-hidden="true" className={cn("f-chip f-anim", `f-chip${i}`)} style={{ left: `${72 + i * 8}cqw`, backgroundColor: c }} />
            ))}

            <div className="f-tel f-anim" aria-hidden="true">
              <div className="f-ecran">
                <header>WhatsApp · Boutique d&apos;exemple</header>
                <div className="f-bulle moi f-anim f-m0" style={{ top: "12cqw" }}>
                  Bonjour, je voudrais commander : 1 x Robe en wax. Total : {PRIX_EXEMPLE}
                </div>
                <div className="f-bulle lui f-anim f-m1" style={{ top: "21.5cqw" }}>
                  Reçue. Je confirme dans un instant.
                </div>
                <div className="f-bulle lui f-anim f-m2" style={{ top: "28cqw" }}>
                  Confirmée. Livraison demain.
                </div>
              </div>
            </div>

            <div className="f-tampon f-anim" aria-hidden="true">
              En ligne
            </div>
            {Array.from({ length: 14 }, (_, i) => (
              <span key={i} aria-hidden="true" className={cn("f-eclat f-anim", `f-e${i}`)}>
                <Eclat i={i} />
              </span>
            ))}
          </div>
        </div>
        <div className="f-progress-piste" aria-hidden="true">
          <div className="f-progress f-anim" />
        </div>
      </div>

      <ol aria-hidden="true" className="f-chap">
        {CHAPITRES.map(([n, titre], i) => (
          <li key={n} className={cn("f-anim", `f-ch${i}`)}>
            <span>{n}</span>
            {titre}
          </li>
        ))}
      </ol>

      <button
        type="button"
        onClick={() => setManuel((p) => !p)}
        aria-pressed={manuel}
        className="mt-3 inline-flex items-center gap-1.5 rounded-xs px-1 py-1 text-[12px] font-semibold text-mist underline-offset-4 hover:text-paper hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
      >
        {manuel ? <Play className="size-3" aria-hidden="true" /> : <Pause className="size-3" aria-hidden="true" />}
        {manuel ? "Reprendre le film" : "Mettre le film en pause"}
      </button>
    </div>
  );
}
