import { motion } from 'motion/react';

import { cn } from '../cn';

/*
 * Gato recortado (05, "gato em silhueta olhando para fora"). `turned` vira a cabeça uma vez e ela fica assim
 * (05: "o gato vira a cabeça uma vez quando o cursor entra na janela e fica parado depois").
 * `tail` pinta o rabo de outra cor (06, "Leave the light on": gato lavanda com rabo em tinta).
 */
export function Cat({
  turned = false,
  className,
  tailClass,
}: {
  turned?: boolean;
  className?: string;
  tailClass?: string;
}) {
  return (
    <svg aria-hidden viewBox="0 0 80 110" className={cn('block overflow-visible', className)}>
      <motion.g
        style={{ originX: '38px', originY: '46px' }}
        initial={false}
        animate={{ rotate: turned ? -16 : 0 }}
        transition={{ type: 'spring', stiffness: 160, damping: 14 }}
        fill="currentColor"
      >
        <circle cx="38" cy="34" r="14" />
        <path d="M25.5 29 27 8l11 14.5zM39 22.5 50 8l1.5 21z" />
      </motion.g>
      <path
        fill="currentColor"
        d="M38 44c-14 0-20.5 18-22.5 36-1.6 15 4.5 24 22.5 24s24.1-9 22.5-24C58.5 62 52 44 38 44Z"
      />
      <path
        d="M57 99c11 2.5 18-3.5 15-12"
        fill="none"
        strokeWidth="6.5"
        strokeLinecap="round"
        className={cn('stroke-current', tailClass)}
      />
    </svg>
  );
}
