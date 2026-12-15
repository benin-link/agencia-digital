import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Dossier de build : .next par défaut ; NEXT_DIST_DIR permet un build parallèle sans toucher aux serveurs en cours. */
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
