import { AnimatePresence, motion } from 'motion/react';
import { useId, useState } from 'react';

import { easing } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { PlusCircleIcon } from './Icons';

/*
 * FAQ (06, "Questions at the door."): pergunta em Literata 600, botão redondo + / − de 44 px à direita e linha fina
 * embaixo. Abre e fecha em 240 ms; com reduced motion, sem transição.
 */
export function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <div className="border-b border-rule">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex min-h-[5.5rem] w-full items-center justify-between gap-6 py-4 text-left title text-[1.25rem] leading-snug"
        >
          <span className="decoration-1 underline-offset-4 group-hover:underline">{q}</span>
          <PlusCircleIcon
            open={open}
            className="size-11 transition-colors duration-(--motion-duration-switch) group-hover:text-primary"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-a`}
            role="region"
            aria-labelledby={`${id}-q`}
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: easing.standard }}
          >
            <p className="max-w-[44rem] pb-6 font-serif text-body-m text-text-soft">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Lista de FAQ (06): um item aberto por vez, o primeiro já aberto. */
export function FaqList({ items, className }: { items: readonly { q: string; a: string }[]; className?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={cn(className)}>
      {items.map((it, i) => (
        <FaqItem key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
      ))}
    </div>
  );
}
