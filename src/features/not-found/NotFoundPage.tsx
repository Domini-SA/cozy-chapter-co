import { motion } from 'motion/react';

import { BOOK_ONE, BOOKS } from '@/shared/catalog';
import { KNOWN_PATHS, notFound } from '@/shared/content';
import { ButtonLink, cn, container, Eyebrow, LitWindow, TextLink } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';

import { nearest } from './nearest';

/*
 * 404 (06): "This window is dark.", janela apagada (a número 5), botão para a série e link para o Book One. Se o
 * endereço parece erro de digitação, sugere o mais próximo. Sem redirecionamento automático; o status HTTP 404 vem
 * do nginx e a página ganha noindex (App). Mobile: janela acima do texto.
 */
export function NotFoundPage() {
  const path = usePathname();
  const near = nearest(path, KNOWN_PATHS);

  return (
    <main id="content" className="min-h-[calc(100svh-5rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-10 pt-6 pb-20 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:items-center md:gap-20 md:py-24 lg:px-[8.5rem]',
        )}
      >
        <motion.div variants={cascadeItem}>
          <LitWindow
            book={BOOKS[4]!}
            light="off"
            className="w-28 md:w-full"
            numberClass="text-[clamp(1.75rem,3vw,2.75rem)]"
          />
        </motion.div>
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{notFound.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            {notFound.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-4 max-w-[30rem] font-serif text-body-l text-text-soft">
            {notFound.body}
          </motion.p>
          {near && near !== '/' && (
            <motion.p variants={cascadeItem} className="mt-3 text-ui">
              {notFound.suggest}{' '}
              <TextLink href={near} className="font-normal">
                {near}
              </TextLink>
              ?
            </motion.p>
          )}
          <motion.div variants={cascadeItem} className="mt-7">
            <ButtonLink href="/series" variant="outline" size="m">
              {notFound.cta}
            </ButtonLink>
          </motion.div>
          <motion.div variants={cascadeItem} className="mt-3">
            <TextLink
              href={`/checkout?product=${BOOK_ONE.slug}`}
              className="text-small text-text-soft no-underline hover:underline"
            >
              {notFound.alt}
            </TextLink>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}
