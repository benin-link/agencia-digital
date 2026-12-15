import { MessageCircle } from "lucide-react";
import { lienWhatsApp } from "@/content/contact";

/** Bouton WhatsApp discret, en bas à droite. Absent tant que le numéro officiel n'est pas renseigné. */
export function BoutonWhatsAppFlottant() {
  const href = lienWhatsApp();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-30 inline-flex size-12 items-center justify-center rounded-md bg-leaf text-ink shadow-2 transition-colors duration-[180ms] hover:bg-sprout md:h-12 md:w-auto md:gap-2 md:px-4"
    >
      <MessageCircle size={22} strokeWidth={1.75} aria-hidden="true" />
      <span className="sr-only md:not-sr-only md:font-semibold">Écrire sur WhatsApp</span>
    </a>
  );
}
