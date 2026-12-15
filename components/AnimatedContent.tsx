'use client';

/*
 * AnimatedContent, adapté de React Bits (AnimatedContent-TS-TW).
 * Version réduite pour respecter DESIGN.md : fondu montant de 16 px par défaut,
 * déclenché une seule fois à l'entrée dans le viewport, sans scrub, sans flou,
 * sans rotation, sans inclinaison, sans disparition.
 * Avec prefers-reduced-motion : contenu affiché immédiatement.
 */

import { useEffect, useLayoutEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type AnimatedContentStaggerFrom = 'start' | 'end' | 'center' | 'edges' | 'random';

export interface AnimatedContentProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onAnimationStart'> {
  children?: ReactNode;
  /** Distance de translation en px (16 par défaut, 24 maximum pour le hero). */
  distance?: number;
  /** Durée en secondes (0.56 par défaut, plafond 0.9). */
  duration?: number;
  ease?: string;
  initialOpacity?: number;
  /** Part de l'élément visible avant le déclenchement (0 à 1). */
  threshold?: number;
  /** Retard en secondes. */
  delay?: number;
  /** Décalage entre enfants directs, en secondes (0.06 à 0.08, 6 éléments maximum). */
  stagger?: number;
  staggerFrom?: AnimatedContentStaggerFrom;
  trigger?: 'scroll' | 'mount';
  onStart?: () => void;
  onComplete?: () => void;
  className?: string;
  style?: CSSProperties;
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const AnimatedContent = ({
  children,
  distance = 16,
  duration = 0.56,
  ease = 'power4.out',
  initialOpacity = 0,
  threshold = 0.2,
  delay = 0,
  stagger = 0,
  staggerFrom = 'start',
  trigger = 'scroll',
  onStart,
  onComplete,
  className = '',
  style,
  ...props
}: AnimatedContentProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const callbacksRef = useRef({ onStart, onComplete });

  useEffect(() => {
    callbacksRef.current = { onStart, onComplete };
  });

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const ctx = gsap.context(() => {
      const targets: Element[] = stagger > 0 && el.children.length ? Array.from(el.children) : [el];

      gsap.set(el, { visibility: 'visible' });

      if (reduce) {
        callbacksRef.current.onComplete?.();
        return;
      }

      const to: gsap.TweenVars = { y: 0, opacity: 1, duration, ease };
      if (stagger > 0) to.stagger = { each: stagger, from: staggerFrom };

      const tl = gsap.timeline({
        paused: true,
        onStart: () => callbacksRef.current.onStart?.(),
        onComplete: () => {
          callbacksRef.current.onComplete?.();
          gsap.set(targets, { clearProps: 'transform' });
        },
      });
      tl.fromTo(targets, { y: distance, opacity: initialOpacity }, to, Math.max(delay, 0));

      if (trigger === 'mount') {
        tl.play();
        return;
      }

      ScrollTrigger.create({
        trigger: el,
        start: `top ${(1 - threshold) * 100}%`,
        once: true,
        onEnter: () => tl.play(),
      });
    }, el);

    return () => ctx.revert();
  }, [distance, duration, ease, initialOpacity, threshold, delay, stagger, staggerFrom, trigger]);

  return (
    <div ref={ref} className={['invisible', className].filter(Boolean).join(' ')} style={style} {...props}>
      {children}
    </div>
  );
};

export default AnimatedContent;
