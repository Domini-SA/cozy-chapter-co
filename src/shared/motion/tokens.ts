import type { Transition, Variants } from 'motion/react';

// Motion da direção A (05/06) em segundos.
export const duration = {
  switch: 0.12, // troca seca azul → âmbar
  spine: 0.2, // lombada sobe 8 px (Smart Animate de 200 ms no 06)
  enter: 0.4, // entrada de seção: sobe 16 px
  steam: 1.6, // vapor sobe uma vez e assenta (o 05 pede loop; o molde não permite loop)
  fast: 0.15,
} as const;

export const easing = {
  standard: [0.2, 0, 0, 1],
  exit: [0.4, 0, 1, 1],
  // Vapor: começa devagar e some no ar.
  steam: [0.33, 0, 0.2, 1],
} as const satisfies Record<string, Transition['ease']>;

/** Atraso entre janelas que entram juntas (desktop: as cinco casas de Mill Lane). */
export const LIGHT_STAGGER = 0.22;

/*
 * Janela acende (05): troca seca para âmbar em 120 ms com um tremor de luz de 2 frames, como interruptor. Sem brilho
 * difuso e uma vez só. `custom` = atraso em segundos. Com reduced-motion o componente usa initial={false}.
 */
export const lightVariants: Variants = {
  off: { opacity: 0 },
  on: (delay: number = 0) => ({
    opacity: [0, 1, 0.45, 1],
    transition: { duration: duration.switch + 0.034, times: [0, 0.55, 0.78, 1], ease: 'linear', delay },
  }),
};

// Entrada de seção (06): sobe 16 px em 400 ms, uma vez.
export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: duration.enter, ease: easing.standard, delay: i * 0.08 },
  }),
};

export const pageVariants: Variants = {
  hidden: { opacity: 0 },
  shown: { opacity: 1, transition: { duration: 0.24, ease: easing.standard } },
  exit: { opacity: 0, transition: { duration: duration.fast, ease: easing.exit } },
};

export const cascade: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};
export const cascadeItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: duration.enter, ease: easing.standard } },
};
