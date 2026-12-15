import { useId, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "@/components/icones";

export interface ElementAccordeon {
  question: string;
  reponse: ReactNode;
}

export interface AccordeonProps {
  elements: ElementAccordeon[];
  className?: string;
}

/**
 * Accordéon construit sur <details name> : accessible au clavier (Entrée, Espace), fonctionne sans JavaScript,
 * un seul panneau ouvert à la fois. L'ouverture est animée en CSS (grid-template-rows 0fr vers 1fr, 320 ms),
 * le chevron pivote de 180 degrés. Avec prefers-reduced-motion : ouverture instantanée, chevron sans rotation animée.
 */
export function Accordeon({ elements, className }: AccordeonProps) {
  const nom = useId();
  return (
    <div className={cn("flex flex-col border-t border-ink", className)}>
      {elements.map((el) => (
        <details
          key={el.question}
          name={nom}
          className="group border-b border-linen"
        >
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-xs px-1 py-3 text-left text-lg font-semibold text-ink transition-colors duration-[180ms] hover:text-forest group-open:text-forest [&::-webkit-details-marker]:hidden">
            <span>{el.question}</span>
            <ChevronDown
              size={20}
              strokeWidth={1.75}
              aria-hidden="true"
              className="shrink-0 text-forest transition-transform duration-[180ms] ease-[var(--ease-standard)] group-open:rotate-180"
            />
          </summary>
          <div className="accordeon-panneau grid grid-rows-[1fr]">
            <div className="min-h-0 overflow-hidden">
              <div className="max-w-[62ch] px-1 pb-5 text-ink-soft">{el.reponse}</div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
