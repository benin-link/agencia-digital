import type { MetadataRoute } from "next";
import { MODELES } from "@/content/modeles";
import { SITE } from "@/lib/config/marque";

/** Pages publiques. Les boutiques /b/[slug] et l'espace vendeur n'y figurent pas. */
const PAGES = [
  "",
  "/a-propos",
  "/offres",
  "/libre-service",
  "/accompagnement",
  "/modeles",
  "/services",
  "/etudes-de-cas",
  "/engagements",
  "/faq",
  "/liste-attente",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
  "/conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const chemins = [...PAGES, ...MODELES.map((m) => `/modeles/${m.slug}`)];
  return chemins.map((chemin) => ({
    url: `${SITE.url}${chemin}`,
    changeFrequency: chemin === "" ? "weekly" : "monthly",
    priority: chemin === "" ? 1 : 0.6,
  }));
}
