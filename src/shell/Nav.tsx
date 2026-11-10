import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

import { BOOK_ONE } from '@/shared/catalog';
import { ctaLabel, nav } from '@/shared/content';
import { ButtonLink, CloseIcon, cn, container, MenuIcon } from '@/shared/design-system';
import { cascade, cascadeItem, duration, easing } from '@/shared/motion/tokens';
import { Link, usePathname } from '@/shared/router';

/*
 * Nav (04/06): marca em Sansita e os três itens (The series, Book One, The whole set) + "My books" sublinhado em
 * lavanda. Mobile: botão redondo de 44 px que abre o painel em tela cheia com os mesmos itens, o CTA e "My books".
 * Foco vai para o "fechar" ao abrir e volta ao menu ao fechar; Esc fecha.
 */
export function Nav() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const toggle = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const btn = toggle.current;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      btn?.focus();
    };
  }, [open]);

  const close = () => setOpenOn(null);
  const current = (href: string) => (href === path ? 'page' : undefined);

  return (
    <header className="relative z-30 bg-bg">
      <div className={cn(container, 'flex min-h-[4.75rem] items-center justify-between gap-6 md:min-h-[5.25rem]')}>
        <Link
          href="/"
          className="inline-flex min-h-11 items-center display text-logo"
          aria-label={`${nav.brand}, home`}
        >
          {nav.brand}
        </Link>
        <nav aria-label="Main" className="max-md:hidden">
          <ul className="flex items-center gap-8">
            {nav.links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={current(l.href)}
                  className="inline-flex min-h-11 items-center text-ui underline-offset-[6px] hover:underline aria-[current=page]:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={nav.myBooks.href}
                aria-current={current(nav.myBooks.href)}
                className="inline-flex min-h-11 items-center text-ui text-text-soft underline decoration-1 underline-offset-[6px] hover:decoration-2"
              >
                {nav.myBooks.label}
              </Link>
            </li>
          </ul>
        </nav>
        <button
          ref={toggle}
          type="button"
          className="-mr-1 inline-flex size-11 items-center justify-center rounded-pill border-2 border-text-on-bg md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={nav.menu}
          onClick={() => setOpenOn(path)}
        >
          <MenuIcon className="size-5" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Main"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg-ink px-6 pb-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : duration.fast, ease: easing.standard }}
          >
            <div className="flex min-h-[4.75rem] items-center justify-between">
              <span className="display text-logo">{nav.brand}</span>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                aria-label={nav.close}
                className="-mr-1 inline-flex size-11 items-center justify-center rounded-pill border-2 border-text-on-bg"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>
            <motion.ul className="mt-6 border-t border-rule" variants={cascade} initial="hidden" animate="shown">
              {[...nav.links, { ...nav.myBooks, sub: '' }].map((l) => (
                <motion.li key={l.href} variants={cascadeItem} className="border-b border-rule">
                  <Link href={l.href} onClick={close} aria-current={current(l.href)} className="block py-4">
                    <span className="block display text-[2rem] leading-tight">{l.label}</span>
                    {l.sub && <span className="mt-1 block text-small text-text-soft italic">{l.sub}</span>}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <ButtonLink href={`/checkout?product=${BOOK_ONE.slug}`} onClick={close} className="mt-8 w-full">
              {ctaLabel}
            </ButtonLink>
            <p className="mt-3 text-small text-text-soft">{nav.menuNote}</p>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
