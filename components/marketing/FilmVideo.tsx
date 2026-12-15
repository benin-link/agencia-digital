"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface Source {
  webm: string;
  mp4: string;
  poster: string;
}

/**
 * Film 3D (12 s) en deux cadrages : 16:9 sur écran large, 9:16 sur téléphone. Rien n'est téléchargé avant que le film
 * approche de l'écran (preload="none"), la lecture démarre seulement quand il est visible, et s'arrête dès qu'il sort.
 * Mouvement réduit ou économie de données : image fixe, lecture au bouton. Muet, sans piste sonore.
 */
export function FilmVideo({ large, haut, description }: { large: Source; haut: Source; description: string }) {
  return (
    <div className="mx-auto w-full max-w-[34rem] sm:max-w-none">
      <Lecteur source={haut} classe="aspect-[9/16] sm:hidden" description={description} />
      <Lecteur source={large} classe="hidden aspect-video sm:block" description={description} />
    </div>
  );
}

function Lecteur({ source, classe, description }: { source: Source; classe: string; description: string }) {
  const boite = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [lecture, setLecture] = useState(false);
  const auto = useRef(true);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    const calme = window.matchMedia("(prefers-reduced-motion: reduce)").matches || Boolean(nav.connection?.saveData);
    if (calme) auto.current = false;
    const el = boite.current;
    const v = video.current;
    if (!el || !v) return undefined;
    const obs = new IntersectionObserver(
      ([e]) => {
        const visible = e.isIntersecting && e.target.getBoundingClientRect().width > 0;
        if (!visible) {
          v.pause();
          return;
        }
        if (auto.current) void v.play().catch(() => undefined);
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const basculer = () => {
    const v = video.current;
    if (!v) return;
    if (v.paused) {
      auto.current = true;
      void v.play().catch(() => undefined);
    } else {
      auto.current = false;
      v.pause();
    }
  };

  return (
    <div ref={boite} className={cn("relative overflow-hidden rounded-lg border border-forest/60 bg-paper", classe)}>
      <video
        ref={video}
        className="size-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={source.poster}
        aria-label={description}
        onPlay={() => setLecture(true)}
        onPause={() => setLecture(false)}
      >
        <source src={source.webm} type="video/webm" />
        <source src={source.mp4} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={basculer}
        aria-label={lecture ? "Mettre le film en pause" : "Lire le film"}
        aria-pressed={lecture}
        className="absolute bottom-3 left-3 flex min-h-11 items-center gap-2 rounded-md bg-ink/85 px-3.5 text-sm font-semibold text-cream transition-[background-color,scale] duration-200 hover:bg-ink active:scale-[0.97]"
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
          {lecture ? <path d="M4 3h3v10H4zM9 3h3v10H9z" fill="currentColor" /> : <path d="M4 2.5l9 5.5-9 5.5z" fill="currentColor" />}
        </svg>
        {lecture ? "Pause" : "Lire"}
      </button>
    </div>
  );
}
