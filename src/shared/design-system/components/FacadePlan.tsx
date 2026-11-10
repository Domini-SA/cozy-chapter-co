import { motion, useInView, useReducedMotion } from 'motion/react';
import { useRef } from 'react';

import { plan } from '@/shared/content';
import { lightVariants } from '@/shared/motion/tokens';

import { cn } from '../cn';

// Janelas da planta (05, "Planta da fachada: o mapa da série"): 1 e 2 em cima, 3, 4 e 5 embaixo.
const WINDOWS = [
  { x: 48, y: 95 },
  { x: 162, y: 95 },
  { x: 48, y: 151 },
  { x: 105, y: 151 },
  { x: 162, y: 151 },
] as const;

/*
 * Planta da fachada em linha fina: o mapa da série. A janela acesa é onde o leitor está: `lit` = quantas, a partir da
 * 1, ou a lista dos volumes acesos. `scroll` acende as janelas em sequência quando a planta entra na tela.
 */
export function FacadePlan({
  lit = 1,
  scroll = false,
  label,
  className,
}: {
  lit?: number | readonly number[];
  scroll?: boolean;
  label?: string;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const isLit = (i: number) => (typeof lit === 'number' ? i < lit : lit.includes(i + 1));
  const litList = WINDOWS.map((_, i) => i + 1).filter((n) => isLit(n - 1));
  const on = !scroll || inView || !!reduce;

  return (
    <svg
      ref={ref}
      viewBox="0 0 254 208"
      role="img"
      aria-label={label ?? plan.label(litList)}
      className={cn('block h-auto w-full overflow-visible text-line', className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke">
        <path d="M2 78 127 2l125 76" vectorEffect="non-scaling-stroke" />
        <path d="M22 66v140h210V66" vectorEffect="non-scaling-stroke" />
        {WINDOWS.map((w, i) =>
          isLit(i) ? null : <rect key={i} x={w.x} y={w.y} width="44" height="40" vectorEffect="non-scaling-stroke" />,
        )}
      </g>
      {WINDOWS.map((w, i) =>
        isLit(i) ? (
          <motion.rect
            key={i}
            x={w.x}
            y={w.y}
            width="44"
            height="40"
            className="fill-primary"
            variants={lightVariants}
            custom={scroll ? 0.15 + i * 0.12 : 0}
            initial={scroll && !reduce ? 'off' : false}
            animate={on ? 'on' : 'off'}
          />
        ) : null,
      )}
    </svg>
  );
}
