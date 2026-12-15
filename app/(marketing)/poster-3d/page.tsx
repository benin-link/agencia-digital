import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import HeroScene from "@/components/three/HeroScene";

export const metadata: Metadata = { title: "Poster 3D", robots: { index: false } };

async function Poster({ searchParams }: { searchParams: PageProps<"/poster-3d">["searchParams"] }) {
  await connection();
  if (process.env.ENABLE_POSTER !== "1") notFound();
  const sp = await searchParams;
  const t = Number(Array.isArray(sp.t) ? sp.t[0] : (sp.t ?? "9"));
  const num = (v: string | string[] | undefined, d: number) => { const n = Number(Array.isArray(v) ? v[0] : v); return Number.isFinite(n) && n > 100 && n < 4000 ? n : d; };
  const w = num(sp.w, 1200);
  const h = num(sp.h, 1000);
  return (
    <>
      <style>{"header,footer,nav,.bandeau-cookies,[data-pause-globale]{display:none!important} body{overflow:hidden;background:#F6F0E2} #poster{position:fixed;left:0;top:0;z-index:99999}"}</style>
      <div id="poster" style={{ width: w, height: h, background: "#F6F0E2" }}>
      <HeroScene fixedT={Number.isFinite(t) ? t : 9} />
    </div>
    </>
  );
}

/** Outil interne : rend la scène du hero à un instant précis pour en tirer l'image fixe. Désactivé hors ENABLE_POSTER=1. */
export default function PagePoster(props: PageProps<"/poster-3d">) {
  return (
    <Suspense fallback={null}>
      <Poster searchParams={props.searchParams} />
    </Suspense>
  );
}
