import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config/marque";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.nom,
    short_name: SITE.nom,
    description: SITE.description,
    lang: "fr",
    start_url: "/",
    display: "standalone",
    background_color: "#F6F0E2",
    theme_color: "#0A2F21",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
