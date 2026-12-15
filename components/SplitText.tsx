'use client';

/*
 * SplitText, adapté de React Bits (SplitText-TS-TW).
 * Version réduite pour respecter DESIGN.md : mode mots ou lignes seulement,
 * une seule révélation, aucune réaction au curseur, aucune boucle,
 * affichage immédiat si prefers-reduced-motion.
 */

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText as GSAPSplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);

export interface SplitTextProps {
  text: string;
  className?: string;
  /** Décalage entre deux mots, en millisecondes (60 à 80 recommandé). */
  delay?: number;
  /** Durée du mouvement de chaque mot, en secondes. */
  duration?: number;
  ease?: string;
  splitType?: 'words' | 'lines';
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  /** Part de l'élément visible avant le déclenchement (0 à 1). */
  threshold?: number;
  rootMargin?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  textAlign?: CSSProperties['textAlign'];
  trigger?: 'view' | 'load';
  onAnimationComplete?: () => void;
}

const fontsAreLoaded = (): boolean =>
  typeof document !== 'undefined' && (!document.fonts || document.fonts.status === 'loaded');

const SplitText = ({
  text,
  className = '',
  delay = 60,
  duration = 0.8,
  ease = 'power4.out',
  splitType = 'words',
  from = { opacity: 0, y: 24 },
  to = { opacity: 1, y: 0 },
  threshold = 0.2,
  rootMargin = '-10%',
  textAlign = 'left',
  tag = 'p',
  trigger = 'view',
  onAnimationComplete,
}: SplitTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const doneRef = useRef(false);
  const callbackRef = useRef(onAnimationComplete);
  const [fontsLoaded, setFontsLoaded] = useState(fontsAreLoaded);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    callbackRef.current = onAnimationComplete;
  });

  useEffect(() => {
    if (fontsLoaded) return undefined;
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setFontsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [fontsLoaded]);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !text || !fontsLoaded) return undefined;

      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        setReady(true);
        return undefined;
      }

      const startPct = (1 - threshold) * 100;
      const marginMatch = /^(-?\d+(?:\.\d+)?)(px|%)?$/.exec(rootMargin);
      const marginValue = marginMatch ? parseFloat(marginMatch[1]) : 0;
      const marginUnit = marginMatch ? marginMatch[2] || 'px' : 'px';
      const sign = marginValue === 0 ? '' : marginValue < 0 ? `-=${Math.abs(marginValue)}${marginUnit}` : `+=${marginValue}${marginUnit}`;
      const start = `top ${startPct}%${sign}`;

      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === 'lines',
        linesClass: 'split-line',
        wordsClass: 'split-word',
        onSplit: (self: GSAPSplitText) => {
          const pieces = splitType === 'lines' ? self.lines : self.words;
          if (doneRef.current) return undefined;
          return gsap.fromTo(
            pieces,
            { ...from, willChange: 'transform, opacity' },
            {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              clearProps: 'willChange',
              scrollTrigger:
                trigger === 'load'
                  ? undefined
                  : { trigger: el, start, once: true },
              onComplete: () => {
                doneRef.current = true;
                callbackRef.current?.();
              },
            }
          );
        },
      });
      setReady(true);

      return () => {
        ScrollTrigger.getAll().forEach((st) => {
          if (st.trigger === el) st.kill();
        });
        splitInstance.revert();
      };
    },
    {
      dependencies: [text, delay, duration, ease, splitType, JSON.stringify(from), JSON.stringify(to), threshold, rootMargin, trigger, fontsLoaded],
      scope: ref,
      revertOnUpdate: true,
    }
  );

  const Tag = (tag || 'p') as 'p';

  return (
    <Tag
      key={text}
      ref={ref as React.RefObject<HTMLParagraphElement>}
      className={`split-parent whitespace-normal ${className}`}
      style={{
        textAlign,
        wordWrap: 'break-word',
        // Masqué seulement jusqu'à la préparation des mots. Le bloc noscript du layout le rend visible sans JS.
        visibility: ready ? undefined : 'hidden',
      }}
    >
      {text}
    </Tag>
  );
};

export default SplitText;
