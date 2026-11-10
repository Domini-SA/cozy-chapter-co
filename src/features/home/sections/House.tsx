import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

import { BOOKS } from '@/shared/catalog';
import { house } from '@/shared/content';
import { Cat, cn, SPINE } from '@/shared/design-system';
import { useMediaQuery } from '@/shared/motion/useMediaQuery';
import { duration, easing, lightVariants } from '@/shared/motion/tokens';
import { Link } from '@/shared/router';

/*
 * Maquete da fachada (05/06). A foto é PROVISÓRIA (09): maquete gerada por IA no Figma, recortada da capa, com os
 * quatro vidros repintados de âmbar. Tudo o que está dentro da janela é HTML/SVG por cima, nas coordenadas da foto
 * (1060 × 995): vidros que acendem, cinco lombadas (links para os volumes), gato e xícara com vapor.
 */
const IMG = { w: 1060, h: 995 };
// Caixa dos quatro vidros na foto, em px.
const WIN = { x: 368, y: 478, w: 298, h: 325 };
// Vidros em px dentro da caixa.
const PANES = [
  { x: 0, y: 0, w: 139, h: 152 },
  { x: 160, y: 0, w: 138, h: 152 },
  { x: 0, y: 172, w: 139, h: 153 },
  { x: 160, y: 172, w: 138, h: 153 },
];
// Lombadas: três no vidro de baixo à esquerda, duas à direita (a xícara fica no canto).
const SPINE_X = [5, 50, 95, 166, 208];
const SPINE_W = 34;
const SPINE_TOP = 200;

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
/** Corte da foto logo abaixo do peitoril (06: a fachada continua para fora da dobra). */
export const HOUSE_CROP = 885;

/** Hora do clique da luz no herói: depois de o título assentar. */
const LIGHT_AT = 0.45;

export function House({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const [turned, setTurned] = useState(false);

  return (
    <div className={cn('relative overflow-hidden', className)} style={{ aspectRatio: `${IMG.w} / ${HOUSE_CROP}` }}>
      <img
        src="/img/house-provisional.webp"
        srcSet="/img/house-provisional-640.webp 640w, /img/house-provisional.webp 1060w"
        sizes="(min-width: 48rem) 46rem, 135vw"
        width={IMG.w}
        height={IMG.h}
        alt={house.alt}
        fetchPriority="high"
        className="absolute inset-x-0 top-0 h-auto w-full"
      />
      {/* Janela: a área de hover que vira a cabeça do gato. */}
      <div
        className="absolute"
        style={{ left: pct(WIN.x, IMG.w), top: pct(WIN.y, HOUSE_CROP), width: pct(WIN.w, IMG.w) }}
        onPointerEnter={() => finePointer && setTurned(true)}
      >
        <div className="relative" style={{ aspectRatio: `${WIN.w} / ${WIN.h}` }}>
          {PANES.map((p, i) => (
            <div
              key={i}
              aria-hidden
              className="absolute bg-bg-ink"
              style={{ left: pct(p.x, WIN.w), top: pct(p.y, WIN.h), width: pct(p.w, WIN.w), height: pct(p.h, WIN.h) }}
            >
              <motion.div
                className="absolute inset-0 bg-primary"
                variants={lightVariants}
                custom={LIGHT_AT}
                initial={reduce ? false : 'off'}
                animate="on"
              />
            </div>
          ))}

          {/* Gato no vidro de cima à direita, olhando para fora. */}
          <div className="absolute" style={{ left: pct(204, WIN.w), top: pct(30, WIN.h), width: pct(78, WIN.w) }}>
            <Cat turned={turned} className="w-full text-ink" />
          </div>

          {BOOKS.map((b, i) => (
            <Link
              key={b.slug}
              href={`/books/${b.slug}`}
              aria-label={house.spine(b)}
              className={cn(
                'absolute transition-transform duration-(--motion-duration-spine) ease-(--motion-ease-standard) hover:-translate-y-2 focus-visible:-translate-y-2',
                SPINE[b.n],
              )}
              style={{
                left: pct(SPINE_X[i]!, WIN.w),
                top: pct(SPINE_TOP, WIN.h),
                width: pct(SPINE_W, WIN.w),
                height: pct(WIN.h - SPINE_TOP, WIN.h),
              }}
            />
          ))}

          <Cup reduce={!!reduce} />
        </div>
      </div>
    </div>
  );
}

/*
 * Xícara branca no peitoril com vapor em traço (05). O 05 pede vapor em loop de 6 s; o molde não deixa nada em
 * loop, então o vapor sobe uma vez (traço se desenhando de baixo para cima) e fica.
 */
function Cup({ reduce }: { reduce: boolean }) {
  const steam = [
    'M8 44c-5-6 5-10 0-16s5-10 0-16',
    'M18 44c-5-6 5-10 0-16s5-10 0-16-5-10 0-14',
    'M28 44c-5-6 5-10 0-16s5-10 0-16',
  ];
  return (
    <svg
      aria-hidden
      viewBox="0 0 52 90"
      className="absolute overflow-visible"
      style={{ left: pct(246, WIN.w), top: pct(236, WIN.h), width: pct(58, WIN.w) }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-ink">
        {steam.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            initial={reduce ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: duration.steam, ease: easing.steam, delay: LIGHT_AT + 0.5 + i * 0.25 }}
          />
        ))}
      </g>
      <path className="fill-surface" d="M2 52h34v6c0 11-7.5 18-17 18S2 69 2 58z" />
      <path className="stroke-surface" fill="none" strokeWidth="4" d="M35 57c9-1 11 9 2 11" />
      <path className="fill-surface" d="M-4 76h46c0 3-4 5-8 5H4c-4 0-8-2-8-5z" />
    </svg>
  );
}
