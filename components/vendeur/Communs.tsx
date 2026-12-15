import Link from "next/link";
import type { ReactNode } from "react";
import { PauseGlobale } from "@/components/motion/PauseGlobale";
import { SITE } from "@/lib/config/marque";
import { MESSAGE_SERVICE_NON_CONFIGURE } from "@/lib/supabase/config";
import { CircleAlert } from "@/components/icones";
import { cn } from "@/lib/utils";

/** En-tête sobre des espaces vendeur, admin et connexion. */
export function EnTeteEspace({ titre, droite }: { titre: string; droite?: ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-ink bg-cream">
      <div className="container-page flex min-h-16 items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-display text-lg font-semibold text-ink sm:text-xl">
            {SITE.nom}
          </Link>
          <span className="surtitre border-l border-linen pl-3 text-ink-soft">{titre}</span>
        </div>
        <div className="flex items-center gap-4">
          <PauseGlobale libellePause="Pause des animations" libelleReprise="Reprendre" className="text-ink-soft hover:text-ink" />
          {droite}
        </div>
      </div>
    </header>
  );
}

/**
 * Page complète du mode dégradé (boutique publique, espace vendeur) : même composition que /connexion
 * (surtitre, titre, encadré), plus un lien de retour. Sans en-tête ici : l'appelant fournit le sien.
 */
export function PageServiceNonConfigure({ surtitre, titre }: { surtitre: string; titre: string }) {
  return (
    <div className="container-page relative isolate overflow-hidden py-10 md:py-14">
      <p className="surtitre flex items-center gap-3 text-ink-soft">
        <span aria-hidden="true" className="h-px w-8 bg-linen" />
        {surtitre}
      </p>
      <h1 className="mt-4 max-w-[22ch] text-h1">{titre}</h1>

      <div className="mt-6 max-w-xl">
        <ServiceNonConfigure />
      </div>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center font-semibold text-meadow underline underline-offset-[3px]">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}

/** Mode dégradé : affiché quand les variables Supabase ne sont pas renseignées. */
export function ServiceNonConfigure({ detail }: { detail?: string }) {
  return (
    <Encadre ton="alerte" titre="Service non configuré">
      <p>{MESSAGE_SERVICE_NON_CONFIGURE}</p>
      {detail ? <p className="mt-2 text-sm">{detail}</p> : null}
    </Encadre>
  );
}

const TONS = {
  alerte: "border-warning/40 bg-warning-bg text-warning",
  erreur: "border-danger/40 bg-danger-bg text-danger",
  succes: "border-success/40 bg-success-bg text-success",
  information: "border-info/40 bg-info-bg text-info",
  neutre: "border-linen bg-sand text-ink",
} as const;

export function Encadre({
  ton = "information",
  titre,
  children,
  className,
  role,
}: {
  ton?: keyof typeof TONS;
  titre?: string;
  children?: ReactNode;
  className?: string;
  role?: "alert" | "status";
}) {
  return (
    <div role={role} className={cn("rounded-md border p-4", TONS[ton], className)}>
      {titre ? (
        <p className="mb-1 flex items-center gap-2 font-semibold">
          {ton === "erreur" || ton === "alerte" ? (
            <CircleAlert size={18} strokeWidth={1.75} aria-hidden="true" />
          ) : null}
          {titre}
        </p>
      ) : null}
      <div className="text-ink">{children}</div>
    </div>
  );
}

export function Chargement() {
  return (
    <div className="container-page py-12" aria-busy="true">
      <p className="text-ink-soft">Un instant...</p>
    </div>
  );
}
