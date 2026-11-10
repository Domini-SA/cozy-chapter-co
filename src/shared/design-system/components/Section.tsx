import type { ReactNode } from 'react';

import { cn } from '../cn';

// 06: 1440 com margem 64 e gutter 24 · 390 com margem 24 e gutter 16.
export const container = 'mx-auto w-full max-w-[90rem] px-6 md:px-10 xl:px-16';

/** Seção da home: faixa de cor de borda a borda, conteúdo no container. */
export function Section({
  id,
  className,
  labelledBy,
  children,
  inner,
}: {
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
  inner?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative', className)}>
      <div className={cn(container, 'py-16 md:py-24', inner)}>{children}</div>
    </section>
  );
}

/** Rótulo de seção (06: "THE SERIES", "PRICE"): Inclusive Sans 600 em caixa alta, âmbar. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('label text-primary', className)}>{children}</p>;
}

/** Título em linhas (o Figma quebra cada título de propósito); vira uma frase só para o leitor de tela. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l, i) => (
        <span key={l} className="block">
          {l}
          {i < lines.length - 1 && <span className="sr-only"> </span>}
        </span>
      ))}
    </>
  );
}
