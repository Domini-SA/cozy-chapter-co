import { motion, useInView, useReducedMotion } from 'motion/react';
import { type ReactNode, useRef } from 'react';

import type { Book } from '@/shared/catalog';
import { lightVariants } from '@/shared/motion/tokens';

import { cn } from '../cn';

/** Cor da lombada de cada volume (05: céu, lima, coral, rosa, branco). */
export const SPINE: Record<Book['n'], string> = {
  1: 'bg-vol-1',
  2: 'bg-vol-2',
  3: 'bg-vol-3',
  4: 'bg-vol-4',
  5: 'bg-vol-5',
};

/*
 * Janela de quatro vidros (05/06, "Window"): moldura em tinta, número do volume pintado no primeiro vidro e uma
 * lombada na cor do volume em cada vidro de baixo. Apagada = vidro em azul-noite, número lavanda e lombada
 * desbotada. Acesa = âmbar chapado com número em tinta.
 *
 * `light`:
 *  - 'on' acesa desde o início · 'off' apagada (404, /access antes de entrar)
 *  - 'scroll' acende ao entrar na tela (troca seca de 120 ms com tremor de 2 frames, uma vez), depois de `delay` s.
 * A camada acesa fica no DOM desde o início; com reduced-motion já entra acesa.
 * Hover no grupo pai (`group`): as lombadas sobem 8 px em 200 ms.
 */
export function LitWindow({
  book,
  light = 'on',
  delay = 0,
  className,
  numberClass = 'text-[clamp(1.5rem,2.4vw,2.125rem)]',
}: {
  book: Pick<Book, 'n'>;
  light?: 'on' | 'off' | 'scroll';
  delay?: number;
  className?: string;
  numberClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const lit = light === 'on' || (light === 'scroll' && (inView || !!reduce));
  const animateFrom = light === 'scroll' && !reduce ? 'off' : false;

  const pane = (children: { off?: ReactNode; on?: ReactNode }, cls?: string) => (
    <div className={cn('relative overflow-hidden bg-bg-ink', cls)}>
      {children.off}
      {light !== 'off' && (
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-primary"
          variants={lightVariants}
          custom={delay}
          initial={animateFrom}
          animate={lit ? 'on' : 'off'}
        >
          {children.on}
        </motion.div>
      )}
    </div>
  );

  const number = (tone: string) => (
    <span className={cn('absolute top-[8%] left-[12%] display leading-none', numberClass, tone)}>{book.n}</span>
  );
  const spine = (tone: string) => (
    <span
      className={cn(
        'absolute bottom-0 left-1/2 h-[68%] w-[24%] -translate-x-1/2 transition-transform duration-(--motion-duration-spine) ease-(--motion-ease-standard) group-hover:-translate-y-2',
        tone,
      )}
    />
  );

  return (
    <div ref={ref} aria-hidden className={cn('aspect-[168/196] bg-ink p-[4.5%]', className)}>
      <div className="grid h-full grid-rows-[1fr_1fr] gap-[4.5%]">
        <div className="grid grid-cols-[1.32fr_1fr] gap-[4.5%]">
          {pane({ off: number('text-cat'), on: number('text-ink') })}
          {pane({})}
        </div>
        <div className="grid grid-cols-2 gap-[4.5%]">
          {pane({ off: spine('bg-spine-off'), on: spine(SPINE[book.n]) })}
          {pane({ off: spine('bg-spine-off'), on: spine(SPINE[book.n]) })}
        </div>
      </div>
    </div>
  );
}
