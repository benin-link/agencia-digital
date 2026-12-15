import type { ReactNode } from "react";
import type { Palette } from "./Telephone";

/*
 * Illustrations des huit modèles, dessinées à la main en SVG (aucune image, aucune génération).
 * Même grammaire pour toutes : fond `teinte`, une ligne de sol fine, des formes pleines dans la couleur
 * du métier (`fond`), un seul accent (`accent`), le crème pour les surfaces claires, traits de 2 px.
 * Composition décalée vers la droite et le bas : le badge « Exemple » occupe le coin haut gauche.
 */

const CREME = "#FCF9F1";

type Dessin = (p: Palette) => ReactNode;

/** Mode : portant avec trois cintres, une robe en tissu à motifs, une chemise, une jupe rayée. */
const mode: Dessin = ({ fond, accent }) => (
  <g>
    <path d="M40 24H140M44 24V96M136 24V96M36 96H52M128 96H144" stroke={fond} strokeWidth="2" fill="none" />
    {[66, 92, 118].map((x) => (
      <path key={x} d="M0 0c0-3 4-3 4-6s-4-3-4-1M-11 8 0 1l11 7" transform={`translate(${x} 26)`} stroke={fond} strokeWidth="1.6" fill="none" />
    ))}
    {/* robe à motifs (losanges, comme un tissu imprimé) */}
    <path d="M58 35h16l4 10-3 3 9 34H48l9-34-3-3Z" fill={fond} />
    {[[66, 56], [60, 68], [72, 68], [66, 80]].map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x} ${y - 4}l4 4-4 4-4-4Z`} fill={accent} />
    ))}
    {/* chemise */}
    <path d="M84 35h16l6 6-4 6-3-2v26H85V45l-3 2-4-6Z" fill={accent} />
    <path d="M92 35v36" stroke={fond} strokeWidth="1" />
    {/* jupe rayée */}
    <path d="M112 35h12l6 32h-24Z" fill={CREME} stroke={fond} strokeWidth="1.6" />
    <path d="M110 46h16M108 56h20" stroke={fond} strokeWidth="1.6" />
  </g>
);

/** Restauration : assiette vue de dessus, fourchette et couteau, un bol de sauce. */
const restauration: Dessin = ({ fond, accent }) => (
  <g>
    <circle cx="92" cy="62" r="30" fill={CREME} stroke={fond} strokeWidth="2" />
    <circle cx="92" cy="62" r="21" fill="none" stroke={fond} strokeWidth="1" />
    <ellipse cx="84" cy="64" rx="11" ry="9" fill={accent} />
    {[52, 62, 72].map((y) => (
      <circle key={y} cx="103" cy={y} r="4" fill={fond} />
    ))}
    <path d="M52 36v14a4 4 0 0 0 8 0V36M56 36v14M56 54v38" stroke={fond} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M132 36c-7 6-7 18-2 24v32" stroke={fond} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M132 36v24" stroke={fond} strokeWidth="2" />
    <circle cx="140" cy="92" r="7" fill={fond} />
    <circle cx="140" cy="92" r="4" fill={accent} />
  </g>
);

/** Beauté : miroir ovale sur pied et trois flacons. */
const beaute: Dessin = ({ fond, accent }) => (
  <g>
    <ellipse cx="72" cy="52" rx="20" ry="26" fill={CREME} stroke={fond} strokeWidth="2.4" />
    <path d="M62 40c4-6 10-8 14-7" stroke={fond} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <path d="M72 78v12M60 94h24" stroke={fond} strokeWidth="2.4" strokeLinecap="round" />
    {/* flacons */}
    <rect x="102" y="62" width="14" height="32" rx="2" fill={fond} />
    <rect x="105" y="54" width="8" height="8" fill={accent} />
    <rect x="120" y="70" width="18" height="24" rx="3" fill={CREME} stroke={fond} strokeWidth="1.8" />
    <rect x="125" y="63" width="8" height="7" fill={fond} />
    <path d="M124 80h10" stroke={accent} strokeWidth="2" />
    <rect x="142" y="76" width="9" height="18" rx="1.5" fill={accent} />
    <rect x="144" y="70" width="5" height="6" fill={fond} />
  </g>
);

/** Lunettes : grande monture ronde, branches repliées, étui. */
const lunettes: Dessin = ({ fond, accent }) => (
  <g>
    <circle cx="76" cy="52" r="17" fill={CREME} stroke={fond} strokeWidth="4" />
    <circle cx="120" cy="52" r="17" fill={CREME} stroke={fond} strokeWidth="4" />
    <path d="M93 50c3-4 7-4 10 0" stroke={fond} strokeWidth="3.4" fill="none" />
    <path d="M59 48h-10l-3 6M137 48h10l3 6" stroke={fond} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M68 46c3-4 7-5 10-4M112 46c3-4 7-5 10-4" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* étui */}
    <rect x="66" y="80" width="64" height="14" rx="7" fill={fond} />
    <path d="M72 87h52" stroke={accent} strokeWidth="1.6" />
  </g>
);

/** Électronique : écran de téléphone et pistes de circuit imprimé. */
const electronique: Dessin = ({ fond, accent }) => (
  <g>
    <path d="M44 40h18v-10M44 62h20M44 84h14v-8M150 38h-18v12M150 70h-20M150 90h-12v-10" stroke={fond} strokeWidth="1.6" fill="none" />
    {[[44, 40], [44, 62], [44, 84], [150, 38], [150, 70], [150, 90]].map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill={CREME} stroke={fond} strokeWidth="1.6" />
    ))}
    <rect x="72" y="24" width="52" height="72" rx="6" fill={fond} />
    <rect x="77" y="31" width="42" height="56" rx="2" fill={CREME} />
    <path d="M84 42h28M84 50h20" stroke={fond} strokeWidth="2" />
    <rect x="84" y="60" width="28" height="18" fill={accent} />
    <path d="M94 91h8" stroke={CREME} strokeWidth="2" strokeLinecap="round" />
  </g>
);

/** Artisanat : tapis tissé à franges (bandes qui passent dessus puis dessous, en damier). */
const artisanat: Dessin = ({ fond, accent }) => {
  const n = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      {[60, 66, 72, 78, 84, 90, 96, 102, 108, 114, 120, 126, 132].map((x) => (
        <path key={x} d={`M${x} 22v6M${x} 90v6`} stroke={fond} strokeWidth="1.4" />
      ))}
      {n.map((j) => (
        <rect key={`h${j}`} x="58" y={28 + j * 10.4} width="78" height="10.4" fill={j % 3 === 1 ? accent : fond} />
      ))}
      {n.map((i) =>
        n
          .filter((j) => (i + j) % 2 === 0)
          .map((j) => <rect key={`v${i}-${j}`} x={58 + i * 13} y={28 + j * 10.4} width="13" height="10.4" fill={CREME} />),
      )}
      <rect x="58" y="28" width="78" height="62.4" fill="none" stroke={fond} strokeWidth="2" />
    </g>
  );
};

/** Services : calendrier à anneaux, un jour retenu. */
const services: Dessin = ({ fond, accent }) => (
  <g>
    <rect x="58" y="28" width="82" height="66" rx="3" fill={CREME} stroke={fond} strokeWidth="2" />
    <path d="M58 44h82" stroke={fond} strokeWidth="2" />
    <rect x="58" y="28" width="82" height="16" rx="3" fill={fond} />
    <path d="M74 22v12M124 22v12" stroke={fond} strokeWidth="3" strokeLinecap="round" />
    {[0, 1, 2, 3].map((r) =>
      [0, 1, 2, 3, 4].map((c) => {
        const x = 64 + c * 15;
        const y = 50 + r * 11;
        const choisi = r === 1 && c === 3;
        return choisi ? (
          <g key={`${r}-${c}`}>
            <rect x={x - 1} y={y - 1} width="13" height="10" fill={accent} />
            <path d={`M${x + 2} ${y + 4}l3 3 5-6`} stroke={fond} strokeWidth="1.6" fill="none" />
          </g>
        ) : (
          <rect key={`${r}-${c}`} x={x} y={y} width="11" height="8" fill="none" stroke={fond} strokeWidth="1" opacity={r === 3 && c > 2 ? 0.35 : 1} />
        );
      }),
    )}
  </g>
);

/** Boutique générale : trois étiquettes de prix, avec œillet et ficelle. */
const general: Dessin = ({ fond, accent }) => (
  <g>
    <path d="M56 26c10 6 22 8 34 12M56 26c18 0 40 12 58 20" stroke={fond} strokeWidth="1.2" fill="none" />
    <g transform="rotate(-10 92 60)">
      <path d="M78 38h36v46H78L70 61Z" fill={fond} />
      <circle cx="80" cy="61" r="3" fill={CREME} />
      <path d="M88 52h18M88 60h14" stroke={CREME} strokeWidth="2" />
      <path d="M88 70h18" stroke={accent} strokeWidth="3" />
    </g>
    <g transform="rotate(12 128 70)">
      <path d="M114 52h28v36h-28l-7-18Z" fill={CREME} stroke={fond} strokeWidth="2" />
      <circle cx="117" cy="70" r="2.6" fill={fond} />
      <path d="M124 64h12M124 72h8" stroke={fond} strokeWidth="2" />
    </g>
    <g transform="rotate(-4 64 84)">
      <path d="M58 76h22v18H58l-6-9Z" fill={accent} />
      <circle cx="59" cy="85" r="2" fill={CREME} />
    </g>
  </g>
);

const DESSINS: Record<string, Dessin> = { mode, restauration, beaute, lunettes, electronique, artisanat, services, general };

/** Illustration d'un métier, à poser dans un cadre 16/11 (viewBox 160 x 110). */
export function IllustrationMetier({ metier, palette }: { metier: string; palette: Palette }) {
  const dessin = DESSINS[metier] ?? general;
  return (
    <svg viewBox="0 0 160 110" aria-hidden="true" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
      <path d="M20 100H150" stroke={palette.fond} strokeWidth="1" opacity="0.35" />
      {dessin(palette)}
    </svg>
  );
}
