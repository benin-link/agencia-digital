import type { CSSProperties, ReactNode } from "react";
import { Check, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { IllustrationMetier } from "./IllustrationsMetier";

/*
 * Maquettes dessinées en HTML et CSS (aucune image, aucune photo générée).
 * Toutes les données affichées sont des données de démonstration évidentes :
 * « Boutique d'exemple », « Client d'exemple », prix « X XXX FCFA ». Jamais de faux chiffre.
 */

export interface Palette {
  /** Couleur de marque de la boutique d'exemple (en-tête, bouton). Texte crème dessus : contraste AA vérifié. */
  fond: string;
  /** Teinte claire (fonds des vignettes produit). */
  teinte: string;
  /** Accent (motifs des vignettes). */
  accent: string;
}

/** Une palette par métier (contraste du crème #FCF9F1 sur `fond` : 5,9 à 16,9, voir DESIGN.md 1.5). */
export const PALETTES: Record<string, Palette> = {
  mode: { fond: "#9C3D1E", teinte: "#F3DDD2", accent: "#E9A23B" },
  restauration: { fond: "#7C4A03", teinte: "#F6E7C8", accent: "#B3261E" },
  beaute: { fond: "#9E4458", teinte: "#F4DDE1", accent: "#E9A23B" },
  lunettes: { fond: "#1F3B5B", teinte: "#DCE5EE", accent: "#E9A23B" },
  electronique: { fond: "#1E5560", teinte: "#D8E9EA", accent: "#1DB954" },
  artisanat: { fond: "#5A5A1E", teinte: "#ECEBD2", accent: "#9A5B00" },
  services: { fond: "#0E4430", teinte: "#DDEBDF", accent: "#1DB954" },
  general: { fond: "#15190F", teinte: "#E9E4D6", accent: "#1DB954" },
};

export const PALETTE_DEFAUT = PALETTES.mode;

/** Produits d'exemple par métier (noms génériques, sans marque ni prix réel). */
export const PRODUITS_EXEMPLE: Record<string, string[]> = {
  mode: ["Robe en wax", "Sac tissé", "Sandales", "Foulard"],
  restauration: ["Plat du jour", "Jus de bissap", "Beignets", "Sauce maison"],
  beaute: ["Tresses", "Pose d'ongles", "Maquillage", "Soin visage"],
  lunettes: ["Monture ronde", "Lunettes soleil", "Étui", "Monture fine"],
  electronique: ["Écouteurs", "Chargeur", "Coque", "Réparation écran"],
  artisanat: ["Bracelet perlé", "Panier tressé", "Sac en cuir", "Statuette"],
  services: ["Séance photo", "Retouche", "Formation", "Devis"],
  general: ["Article 1", "Article 2", "Article 3", "Article 4"],
};

export const PRIX_EXEMPLE = "X XXX FCFA";

/** Deux catégories d'exemple par métier (les boutiques réelles regroupent les produits par catégorie). */
const CATEGORIES_EXEMPLE: Record<string, [string, string]> = {
  mode: ["Robes", "Sacs"],
  restauration: ["Plats", "Boissons"],
  beaute: ["Coiffure", "Ongles"],
  lunettes: ["Vue", "Soleil"],
  electronique: ["Accessoires", "Réparation"],
  artisanat: ["Bijoux", "Déco"],
  services: ["Photo", "Formation"],
  general: ["Catégorie 1", "Catégorie 2"],
};

/** Petit motif de vignette produit, quatre variantes géométriques (tissu, vannerie). */
export function MotifProduit({ i, palette, className }: { i: number; palette: Palette; className?: string }) {
  const c = palette.fond;
  const a = palette.accent;
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={cn("size-full", className)} preserveAspectRatio="xMidYMid slice">
      <rect width="40" height="40" fill={palette.teinte} />
      {i % 4 === 0 ? (
        <g fill="none" stroke={c} strokeWidth="1.6">
          <path d="M20 6 34 20 20 34 6 20Z" />
          <path d="M20 13 27 20 20 27 13 20Z" fill={a} stroke="none" />
        </g>
      ) : i % 4 === 1 ? (
        <g>
          <path d="M8 34V22a12 12 0 0 1 24 0v12Z" fill={c} />
          <path d="M14 34V23a6 6 0 0 1 12 0v11Z" fill={palette.teinte} />
        </g>
      ) : i % 4 === 2 ? (
        <g fill={c}>
          <path d="M6 32 14 18 22 32Z" />
          <path d="M18 32 26 14 34 32Z" fill={a} />
        </g>
      ) : (
        <g stroke={c} strokeWidth="3">
          <path d="M4 12H36M4 20H36M4 28H36" />
          <circle cx="20" cy="20" r="5" fill={a} stroke="none" />
        </g>
      )}
    </svg>
  );
}

/** Cadre de téléphone (illustration). Le contenu est décoratif : la description passe par `description`. */
export function Telephone({
  children,
  description,
  className,
  style,
}: {
  children: ReactNode;
  description: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div role="img" aria-label={description} style={style} className={cn("relative w-[16.5rem] shrink-0", className)}>
      <div className="rounded-lg bg-ink p-[7px] shadow-3">
        <div className="@container relative aspect-[9/18.5] overflow-hidden rounded-md bg-cream" aria-hidden="true">
          <div className="absolute left-1/2 top-1.5 z-10 h-1.5 w-14 -translate-x-1/2 rounded-xs bg-ink" />
          {children}
        </div>
      </div>
    </div>
  );
}

function EnTeteBoutiqueExemple({ palette, nom = "Boutique d'exemple" }: { palette: Palette; nom?: string }) {
  return (
    <div className="px-3 pb-3 pt-6 text-cream" style={{ backgroundColor: palette.fond }}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-xs bg-cream/15 font-display text-[11px] font-semibold">B</span>
          <span className="font-display text-[13px] font-semibold leading-tight">{nom}</span>
        </div>
        <span className="shrink-0 rounded-xs bg-cream px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">Exemple</span>
      </div>
      <p className="mt-2 max-w-none text-[10.5px] leading-snug opacity-95">Commandez en un message, payez par mobile money.</p>
    </div>
  );
}

/** Écran : boutique d'exemple avec quatre produits et le bouton de commande WhatsApp. */
export function EcranBoutique({ metier = "mode", panier = true }: { metier?: string; panier?: boolean }) {
  const palette = PALETTES[metier] ?? PALETTE_DEFAUT;
  const produits = PRODUITS_EXEMPLE[metier] ?? PRODUITS_EXEMPLE.general;
  return (
    <div className="flex h-full flex-col">
      <EnTeteBoutiqueExemple palette={palette} />
      <div className="flex gap-1.5 px-3 pt-2.5 text-[9.5px] font-semibold">
        <span className="rounded-xs bg-ink px-1.5 py-0.5 text-cream">Tout</span>
        {(CATEGORIES_EXEMPLE[metier] ?? CATEGORIES_EXEMPLE.general).map((c) => (
          <span key={c} className="rounded-xs border border-linen px-1.5 py-0.5 text-ink-soft">{c}</span>
        ))}
      </div>
      {/* La grille cède la place (rognée) : le bouton de commande reste toujours visible en bas de l'écran. */}
      <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-2 overflow-hidden p-3">
        {produits.map((p, i) => (
          <div key={p} className="overflow-hidden rounded-sm border border-linen bg-cream">
            <div className="relative aspect-[5/4]">
              <MotifProduit i={i} palette={palette} />
              {panier && i === 0 ? (
                <span className="absolute right-1 top-1 grid size-4 place-items-center rounded-xs bg-leaf text-ink">
                  <Check size={10} strokeWidth={2.5} />
                </span>
              ) : null}
            </div>
            <div className="px-1.5 py-1">
              <p className="max-w-none truncate text-[10px] font-semibold leading-tight text-ink">{p}</p>
              <p className="max-w-none text-[9.5px] leading-tight text-ink-soft">{PRIX_EXEMPLE}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="shrink-0 border-t border-linen bg-cream p-2.5">
        <div className="flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-sm bg-leaf text-[10px] font-semibold text-ink @[12rem]:text-[11px]">
          <MessageCircle size={13} strokeWidth={2} className="hidden @[12rem]:block" />
          Commander sur WhatsApp
        </div>
      </div>
    </div>
  );
}

/** Bulle du message WhatsApp prérempli (texte de COPY.md 3.7, données d'exemple). */
export function BulleWhatsApp({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <div
      role="img"
      aria-label="Exemple de message WhatsApp prérempli : Bonjour, je voudrais commander une robe en wax. Total : X XXX FCFA. Nom : client d'exemple. Livraison."
      style={style}
      className={cn("w-[15.5rem] rounded-lg border border-linen bg-cream p-3 shadow-3", className)}
    >
      <div aria-hidden="true">
        <div className="flex items-center justify-between gap-2">
          <p className="surtitre flex max-w-none items-center gap-1.5 !text-[10px] !tracking-[0.1em] text-ink-soft">
            <MessageCircle size={13} strokeWidth={2} className="text-meadow" />
            Message prêt à envoyer
          </p>
          <span className="rounded-xs border border-linen bg-sand px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-ink">Exemple</span>
        </div>
        <div className="mt-2.5 rounded-md rounded-tr-xs bg-success-bg p-2.5 text-[10.5px] leading-snug text-ink sm:text-[11.5px]">
          <p className="max-w-none">Bonjour, je voudrais commander :</p>
          <p className="max-w-none">1 x Robe en wax</p>
          <p className="max-w-none">Total : {PRIX_EXEMPLE}</p>
          <p className="max-w-none">Nom : Client d&apos;exemple</p>
          <p className="max-w-none">Livraison ou retrait : Livraison</p>
        </div>
        <div className="mt-2 hidden justify-end sm:flex">
          <span className="inline-flex h-7 items-center rounded-sm bg-forest px-2.5 text-[10.5px] font-semibold text-cream">Envoyer</span>
        </div>
      </div>
    </div>
  );
}

/* ---- Écrans des quatre étapes (« Comment ça marche ») ---- */

function BarreApp({ titre, etape }: { titre: string; etape: string }) {
  return (
    <div className="border-b border-linen px-3 pb-2.5 pt-6">
      <p className="surtitre max-w-none !text-[9px] text-meadow">{etape}</p>
      <p className="mt-0.5 max-w-none font-display text-[15px] font-semibold leading-tight text-ink">{titre}</p>
    </div>
  );
}

/** Pied d'écran : progression en quatre segments et bouton Continuer. */
function PiedEtape({ n }: { n: number }) {
  return (
    <div className="mt-auto shrink-0 border-t border-linen p-3">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((k) => (
          <span key={k} className={cn("h-1 flex-1 rounded-[1px]", k <= n ? "bg-forest" : "bg-linen")} />
        ))}
      </div>
      <div className="mt-2.5 flex h-8 items-center justify-center rounded-sm bg-ink text-[11px] font-semibold text-cream">
        {n < 4 ? "Continuer" : "Voir ma boutique"}
      </div>
    </div>
  );
}

export function EcranModele() {
  const choix = ["mode", "restauration", "beaute", "electronique"] as const;
  const noms: Record<string, string> = { mode: "Mode", restauration: "Restauration", beaute: "Beauté", electronique: "Électronique" };
  return (
    <div className="flex h-full flex-col">
      <BarreApp etape="Étape 1 sur 4" titre="Choisissez un modèle" />
      <div className="grid min-h-0 flex-1 grid-cols-2 content-start gap-2 overflow-hidden p-3">
        {choix.map((m, i) => {
          const pal = PALETTES[m];
          return (
            <div key={m} className={cn("overflow-hidden rounded-sm border bg-cream", i === 0 ? "border-2 border-forest" : "border-linen")}>
              <div className="h-3" style={{ backgroundColor: pal.fond }} />
              <div className="grid grid-cols-2 gap-1 p-1.5">
                {[0, 1, 2, 3].map((k) => (
                  <div key={k} className="aspect-square overflow-hidden rounded-[2px]">
                    <MotifProduit i={k} palette={pal} />
                  </div>
                ))}
              </div>
              <p className="flex max-w-none items-center justify-between px-1.5 pb-1.5 text-[10px] font-semibold text-ink">
                {noms[m]}
                {i === 0 ? <Check size={11} strokeWidth={2.5} className="text-meadow" /> : null}
              </p>
            </div>
          );
        })}
      </div>
      <PiedEtape n={1} />
    </div>
  );
}

function Champ({ libelle, valeur }: { libelle: string; valeur: string }) {
  return (
    <div>
      <p className="max-w-none text-[9.5px] font-semibold text-ink">{libelle}</p>
      <div className="mt-1 flex h-7 items-center rounded-sm border border-stem bg-cream px-2 text-[10.5px] text-ink">{valeur}</div>
    </div>
  );
}

export function EcranProduit() {
  return (
    <div className="flex h-full flex-col">
      <BarreApp etape="Étape 2 sur 4" titre="Ajoutez vos produits" />
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-3">
        <div className="grid min-h-0 flex-1 place-items-center overflow-hidden rounded-sm border border-dashed border-stem bg-sand">
          <div className="aspect-square h-[70%] max-h-24">
            <MotifProduit i={0} palette={PALETTE_DEFAUT} className="rounded-xs" />
          </div>
        </div>
        <Champ libelle="Nom du produit" valeur="Robe en wax" />
        <Champ libelle="Prix" valeur={PRIX_EXEMPLE} />
        <div className="mt-1 flex h-8 items-center justify-center rounded-sm bg-leaf text-[11px] font-semibold text-ink">Ajouter le produit</div>
      </div>
      <PiedEtape n={2} />
    </div>
  );
}

function Interrupteur({ libelle, actif }: { libelle: string; actif: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-linen py-2 text-[10.5px] text-ink">
      <span>{libelle}</span>
      <span className={cn("flex h-4 w-7 items-center rounded-xs p-0.5", actif ? "justify-end bg-forest" : "justify-start bg-linen")}>
        <span className="size-3 rounded-[2px] bg-cream" />
      </span>
    </div>
  );
}

export function EcranReglages() {
  return (
    <div className="flex h-full flex-col">
      <BarreApp etape="Étape 3 sur 4" titre="WhatsApp et paiement" />
      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-3">
        <Champ libelle="Numéro WhatsApp" valeur="+229 XX XX XX XX" />
        <div>
          <p className="max-w-none text-[9.5px] font-semibold text-ink">Paiements acceptés</p>
          <div className="mt-1">
            <Interrupteur libelle="Mobile money" actif />
            <Interrupteur libelle="À la livraison" actif />
            <Interrupteur libelle="Espèces en boutique" actif={false} />
          </div>
        </div>
      </div>
      <PiedEtape n={3} />
    </div>
  );
}

export function EcranPartage() {
  const palette = PALETTE_DEFAUT;
  return (
    <div className="flex h-full flex-col">
      <BarreApp etape="Étape 4 sur 4" titre="Partagez votre lien" />
      <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-hidden p-3">
        <div className="rounded-sm border border-linen bg-sand p-2.5">
          <p className="max-w-none text-[9.5px] font-semibold text-ink-soft">Votre lien</p>
          <p className="mt-0.5 max-w-none font-mono text-[11px] text-ink">…/b/votre-boutique</p>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="flex h-8 items-center justify-center rounded-sm bg-forest text-[10.5px] font-semibold text-cream">Copier le lien</div>
          <div className="flex h-8 items-center justify-center gap-1 rounded-sm border border-forest text-[10.5px] font-semibold text-forest">
            <MessageCircle size={11} strokeWidth={2} />
            WhatsApp
          </div>
        </div>
        {/* Aperçu de ce que voient vos contacts quand vous collez le lien (statut, bio, message). */}
        <p className="mt-1 max-w-none text-[9.5px] font-semibold text-ink">Ce que voient vos contacts</p>
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-md bg-success-bg p-2">
          <div className="overflow-hidden rounded-sm border border-linen bg-cream">
            <div className="flex items-center gap-1.5 px-2 py-1.5 text-cream" style={{ backgroundColor: palette.fond }}>
              <span className="grid size-4 place-items-center rounded-[2px] bg-cream/15 font-display text-[8px] font-semibold">B</span>
              <span className="font-display text-[10px] font-semibold">Boutique d&apos;exemple</span>
            </div>
            <div className="grid grid-cols-3 gap-1 p-1.5">
              {[0, 1, 2].map((k) => (
                <div key={k} className="aspect-square overflow-hidden rounded-[2px]">
                  <MotifProduit i={k} palette={palette} />
                </div>
              ))}
            </div>
            <p className="max-w-none truncate px-2 pb-1.5 font-mono text-[9px] text-ink-soft">…/b/votre-boutique</p>
          </div>
          <p className="mt-1.5 max-w-none text-[10px] leading-snug text-ink">Ma boutique est en ligne, commandez ici.</p>
        </div>
      </div>
      <PiedEtape n={4} />
    </div>
  );
}

/**
 * Aperçu d'un modèle (cartes modèles) : une composition propre au métier (portant, assiette, miroir,
 * monture, écran, tissage, calendrier, étiquettes), dessinée en SVG aux couleurs du métier.
 */
export function ApercuBoutique({ metier, className }: { metier: string; className?: string }) {
  const palette = PALETTES[metier] ?? PALETTE_DEFAUT;
  return (
    <div aria-hidden="true" className={cn("relative aspect-[16/11] overflow-hidden rounded-md", className)} style={{ backgroundColor: palette.teinte }}>
      <IllustrationMetier metier={metier} palette={palette} />
    </div>
  );
}
