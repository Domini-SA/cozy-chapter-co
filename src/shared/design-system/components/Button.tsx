import { motion, useReducedMotion } from 'motion/react';
import type { ButtonHTMLAttributes, MouseEvent, ReactNode, Ref } from 'react';

import { Link } from '@/shared/router';

import { cn } from '../cn';

/*
 * Botões (05/06): Primary = âmbar chapado com tinta (o único botão cheio, "luz da janela") · Outline = traço branco
 * de 2 px sobre a hora azul. Cantos retos, Inclusive Sans 600, alvo ≥ 44 px. Troca de cor seca em 120 ms, sem
 * escala e sem brilho. Loading: rótulo "Processing payment…" com um quarto de volta girando.
 */
export type Variant = 'primary' | 'outline';
type Size = 'l' | 'm';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-none text-center font-sans font-semibold select-none transition-[background-color,color,border-color] duration-(--motion-duration-switch) ease-(--motion-ease-standard) aria-disabled:pointer-events-none disabled:pointer-events-none';

const sizes: Record<Size, string> = {
  l: 'min-h-[3.25rem] px-6 text-ui',
  m: 'min-h-11 px-5 text-ui',
};

const variants: Record<Variant, string> = {
  primary: 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed disabled:bg-disabled',
  outline:
    'border-2 border-text-on-bg text-text-on-bg hover:bg-bg-deep active:bg-bg-ink disabled:border-disabled disabled:text-disabled',
};

/** Giro de "processando": com "reduzir movimento" fica parado (o rótulo já diz o estado). */
export function Spinner({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={cn('size-4 shrink-0', className)}
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
    >
      <circle cx="12" cy="12" r="8" opacity="0.35" />
      <path d="M12 4a8 8 0 0 1 8 8" />
    </motion.svg>
  );
}

type Common = { variant?: Variant; size?: Size; className?: string; children: ReactNode };

export function Button({
  variant = 'primary',
  size = 'l',
  loading = false,
  className,
  children,
  ...rest
}: Common & { loading?: boolean; ref?: Ref<HTMLButtonElement> } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-busy={loading || undefined}
      aria-disabled={loading || undefined}
      className={cn(base, sizes[size], variants[variant], loading && 'cursor-progress', className)}
      {...rest}
    >
      {children}
      {loading && <Spinner />}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'l',
  className,
  href,
  children,
  ...rest
}: Common & {
  href: string;
  id?: string;
  download?: boolean | string;
  'aria-label'?: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link href={href} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </Link>
  );
}

/** Link de texto sublinhado (06: "or all five for US$25", "Book 1 · US$7"), área mínima de 44 px. */
export function TextLink({
  href,
  children,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  'aria-label'?: string;
  onClick?: () => void;
}) {
  return (
    <Link href={href} className={cn('inline-flex min-h-11 items-center font-semibold text-link', className)} {...rest}>
      {children}
    </Link>
  );
}
