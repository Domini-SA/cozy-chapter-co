import { motion } from 'motion/react';
import type { ReactNode } from 'react';

import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { cn } from '../cn';
import { container } from './Section';

/** Página curta (legais, estados, 404): entra em cascata. Fundo hora azul, como todo o 06. */
export function ShortPage({
  children,
  className,
  stateKey,
}: {
  children: ReactNode;
  className?: string;
  stateKey?: string;
}) {
  return (
    <main id="content" className="min-h-[calc(100svh-5rem)] bg-bg">
      <motion.div
        key={stateKey}
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(container, 'pt-12 pb-20 md:pt-20 md:pb-28', className)}
      >
        {children}
      </motion.div>
    </main>
  );
}

const items = { div: motion.div, p: motion.p, h1: motion.h1, ol: motion.ol, ul: motion.ul } as const;

ShortPage.Item = function Item({
  as = 'div',
  className,
  children,
}: {
  as?: keyof typeof items;
  className?: string;
  children: ReactNode;
}) {
  const Tag = items[as];
  return (
    <Tag variants={cascadeItem} className={className}>
      {children}
    </Tag>
  );
};
