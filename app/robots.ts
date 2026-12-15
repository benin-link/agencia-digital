import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config/marque";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/vendeur", "/admin", "/api", "/auth", "/connexion"] },
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
