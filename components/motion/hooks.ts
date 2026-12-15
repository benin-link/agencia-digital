"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type RefObject } from "react";

const REDUIT = "(prefers-reduced-motion: reduce)";

function abonnementReduit(rappel: () => void) {
  const mq = window.matchMedia(REDUIT);
  mq.addEventListener("change", rappel);
  return () => mq.removeEventListener("change", rappel);
}

/**
 * Vrai seulement côté client, après hydratation, quand les animations d'entrée sont permises
 * (IntersectionObserver disponible et prefers-reduced-motion non demandé).
 * Faux sur le serveur et sans JavaScript : le contenu reste alors visible dans son état final.
 */
export function useAnimable(): boolean {
  return useSyncExternalStore(
    abonnementReduit,
    () => typeof IntersectionObserver !== "undefined" && !window.matchMedia(REDUIT).matches,
    () => false,
  );
}

/** Vrai si l'utilisateur demande de réduire les animations (faux sur le serveur). */
export function useMouvementReduit(): boolean {
  return useSyncExternalStore(
    abonnementReduit,
    () => window.matchMedia(REDUIT).matches,
    () => false,
  );
}

const sansAbonnement = () => () => {};

/** Vrai côté client après hydratation, faux sur le serveur et sans JavaScript. */
export function useMonte(): boolean {
  return useSyncExternalStore(
    sansAbonnement,
    () => true,
    () => false,
  );
}

/**
 * Options d'observation communes. Seuil 0 (et non 0.2) : un bloc plus haut que
 * cinq écrans (la grille des 8 modèles sur mobile) n'atteint jamais 20 % de
 * surface visible et resterait caché pour toujours. Marge basse de 10 % : la
 * révélation démarre quand le bloc est vraiment entré dans l'écran.
 */
const OPTIONS_OBSERVATION: IntersectionObserverInit = { threshold: 0, rootMargin: "0px 0px -10% 0px" };

/**
 * Révélation unique sans scintillement, pilotée par l'attribut data-revelation posé
 * directement sur l'élément (styles dans globals.css) :
 * - absent : état final visible (serveur, sans JavaScript, prefers-reduced-motion,
 *   ou élément déjà à l'écran ou au-dessus au montage) ;
 * - "cache" : posé avant la première peinture (useLayoutEffect), seulement pour un
 *   élément situé sous la ligne de flottaison, donc jamais vu en train de disparaître ;
 * - "revele" : à l'entrée dans le viewport, une seule fois, avec transition.
 * Aucune mise à jour d'état React : pas de second rendu après l'hydratation.
 */
export function useRevelation(ref: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia(REDUIT).matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    el.dataset.revelation = "cache";
    const observateur = new IntersectionObserver((entrees) => {
      if (entrees.some((e) => e.isIntersecting)) {
        el.dataset.revelation = "revele";
        observateur.disconnect();
      }
    }, OPTIONS_OBSERVATION);
    observateur.observe(el);
    return () => {
      observateur.disconnect();
      delete el.dataset.revelation;
    };
  }, [ref]);
}

/**
 * Passe à vrai une seule fois, quand l'élément entre dans le viewport
 * (seuil 0, marge basse -10 %, voir OPTIONS_OBSERVATION). Aucun rejeu.
 * Réservé à AvantApres, qui change de contenu (et pas seulement d'opacité) au dévoilement.
 */
export function useVuUneFois(ref: RefObject<Element | null>, actif: boolean): boolean {
  const [vu, setVu] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!actif || !el) return undefined;
    const observateur = new IntersectionObserver(
      (entrees) => {
        if (entrees.some((e) => e.isIntersecting)) {
          setVu(true);
          observateur.disconnect();
        }
      },
      OPTIONS_OBSERVATION,
    );
    observateur.observe(el);
    return () => observateur.disconnect();
  }, [ref, actif]);

  return vu;
}
