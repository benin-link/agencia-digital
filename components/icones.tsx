/*
 * Icônes : lucide-react uniquement, trait 1.75 px (DESIGN.md, règles obligatoires).
 * Les contenus (content/*.ts) désignent une icône par son nom : ce registre fait le lien.
 */
import {
  ArrowRight,
  ArrowUpRight,
  Banknote,
  Camera,
  Check,
  ChevronDown,
  CircleAlert,
  ClipboardList,
  Globe,
  Image as ImageIcon,
  KeyRound,
  LayoutGrid,
  LifeBuoy,
  Link2,
  Loader2,
  Lock,
  Menu,
  MessageCircle,
  Receipt,
  ShieldCheck,
  Smartphone,
  Store,
  Truck,
  Wallet,
  X,
  type LucideIcon,
} from "lucide-react";

export const ICONES = {
  catalogue: LayoutGrid,
  whatsapp: MessageCircle,
  paiement: Wallet,
  suivi: ClipboardList,
  lien: Link2,
  telephone: Smartphone,
  domaine: Globe,
  assistance: LifeBuoy,
  especes: Banknote,
  livraison: Truck,
  boutique: Store,
  verifie: ShieldCheck,
  cle: KeyRound,
  prix: Receipt,
  photo: Camera,
  donnees: Lock,
} as const satisfies Record<string, LucideIcon>;

export type IconeNom = keyof typeof ICONES;

interface IconeProps {
  nom: IconeNom;
  taille?: number;
  className?: string;
}

/** Icône décorative (masquée aux lecteurs d'écran). Le sens doit venir du texte voisin. */
export function Icone({ nom, taille = 20, className }: IconeProps) {
  const Composant = ICONES[nom];
  return <Composant size={taille} strokeWidth={1.75} aria-hidden="true" className={className} />;
}

export {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CircleAlert,
  ImageIcon,
  Loader2,
  Menu,
  X,
};
