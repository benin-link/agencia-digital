import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Les tailles de texte de la charte (display, h1 à h3, lead) ne doivent pas être confondues avec des couleurs.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "lead"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Préchargement des liens internes. Les routes de l'espace vendeur, de connexion et
 * d'administration embarquent le client d'authentification et la validation des
 * formulaires (environ 135 ko compressés) : on ne les précharge pas depuis les pages
 * publiques, pour épargner les forfaits data limités (revue QA). Les autres liens
 * gardent le comportement par défaut de Next.
 */
export function prechargement(href: string): false | undefined {
  return /^\/(vendeur|connexion|admin)(\/|$|\?)/.test(href) ? false : undefined;
}
