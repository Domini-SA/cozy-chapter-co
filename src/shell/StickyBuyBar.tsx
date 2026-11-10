import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

import { BOOK_ONE } from '@/shared/catalog';
import { stickyBar } from '@/shared/content';
import { ButtonLink } from '@/shared/design-system';
import { duration, easing } from '@/shared/motion/tokens';

/*
 * Barra fixa de compra (06, "Home mobile, rolando"; só abaixo de 768): Book One e o preço à esquerda, "Start reading"
 * em âmbar à direita. Aparece quando o CTA do herói sai por cima da tela e some quando o bloco de preço (ou o rodapé)
 * entra. 77 px de altura: a home reserva esse espaço no fim para nada ficar coberto.
 */
export function StickyBuyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const cta = document.querySelector('#hero-cta');
    const hiders = [...document.querySelectorAll('#price, footer')];
    let passed = false;
    const covering = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === cta) passed = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) covering.add(e.target);
        else covering.delete(e.target);
      });
      setShow(passed && covering.size === 0);
    });
    [cta, ...hiders].forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 bg-ink md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: duration.fast, ease: easing.standard }}
        >
          <div className="flex min-h-[4.8125rem] items-center justify-between gap-3 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
            <p className="min-w-0">
              <span className="block truncate text-small text-text-soft">{stickyBar.label}</span>
              <span className="block text-[1.25rem] leading-tight font-semibold">{stickyBar.price}</span>
            </p>
            <ButtonLink href={`/checkout?product=${BOOK_ONE.slug}`} className="shrink-0 px-6">
              {stickyBar.cta}
            </ButtonLink>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
