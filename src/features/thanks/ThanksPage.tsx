import { motion } from 'motion/react';
import { useState } from 'react';

import { readOrder } from '@/features/checkout/api';
import { BOOK_ONE, BOOKS, type Book, productBySlug } from '@/shared/catalog';
import { bookPage, thanks } from '@/shared/content';
import { Button, ButtonLink, cn, container, Eyebrow, FacadePlan, LitWindow } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';
import { useLocation } from '@/shared/router';

/*
 * /thanks (06): "The light’s on for you.", o volume na prateleira, botão para a biblioteca, reenvio do e-mail com
 * confirmação na hora, a janela do volume acesa e a planta com uma janela acesa. Sugestão discreta do volume
 * seguinte. Abre só com pedido (?ref=); sem ref não confirma nada e não cria pedido ao recarregar.
 */
export function ThanksPage() {
  const { search } = useLocation();
  const ref = search.get('ref')?.slice(0, 40);
  const order = readOrder();
  const mine = order && order.id === ref ? order : null;
  const product = productBySlug(mine?.product) ?? productBySlug(BOOK_ONE.slug)!;
  const set = product.books.length > 1;
  const book = product.books[0]!;
  const next = set ? null : (BOOKS[book.n] as Book | undefined);
  const [resent, setResent] = useState(false);

  if (!ref) {
    return (
      <main id="content" className="min-h-[calc(100svh-5rem)] bg-bg">
        <motion.div variants={cascade} initial="hidden" animate="shown" className={cn(container, 'py-16 md:py-28')}>
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.none.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            {thanks.none.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[34rem] font-serif text-body-l text-text-soft">
            {thanks.none.body}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/series">{thanks.none.cta}</ButtonLink>
            <ButtonLink href="/access" variant="outline">
              {thanks.none.alt}
            </ButtonLink>
          </motion.div>
        </motion.div>
      </main>
    );
  }

  return (
    <main id="content" className="min-h-[calc(100svh-5rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-8 pt-4 pb-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-16 md:py-20',
        )}
      >
        <motion.div variants={cascadeItem} className="flex flex-col items-center md:order-2 md:items-start">
          {set ? (
            <FacadePlan lit={5} scroll className="w-48 md:w-72" />
          ) : (
            <LitWindow
              book={book}
              light="scroll"
              delay={0.3}
              className="w-32 md:w-64"
              numberClass="text-[clamp(1.75rem,4vw,3.25rem)]"
            />
          )}
          {!set && (
            <figure className="mt-10 flex items-end gap-4 max-md:hidden">
              <FacadePlan lit={[book.n]} className="w-36" label={thanks.planCaption(book)} />
              <figcaption className="text-ui text-text-soft italic">{thanks.planCaption(book)}</figcaption>
            </figure>
          )}
        </motion.div>

        <div className="md:order-1">
          <motion.div variants={cascadeItem}>
            <Eyebrow>{thanks.eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            {thanks.title}
          </motion.h1>
          <motion.p variants={cascadeItem} className="mt-5 max-w-[33rem] font-serif text-body-l">
            {thanks.body(product.title)}
          </motion.p>
          <motion.p variants={cascadeItem} className="mt-3 text-small text-text-soft">
            {thanks.ref(ref)}
          </motion.p>
          <motion.div variants={cascadeItem} className="mt-7">
            <ButtonLink href={`/access?token=demo&files=preparing&product=${product.slug}`} className="max-md:w-full">
              {thanks.cta}
            </ButtonLink>
          </motion.div>
          <motion.div variants={cascadeItem} className="mt-4">
            {resent ? (
              <p role="status" className="flex min-h-11 items-center text-small font-semibold">
                {thanks.resent}
              </p>
            ) : (
              <Button
                variant="outline"
                size="m"
                className="border-0 px-0 hover:bg-transparent hover:underline"
                onClick={() => setResent(true)}
              >
                {thanks.resend}
              </Button>
            )}
          </motion.div>
          <motion.p variants={cascadeItem} className="mt-6 max-w-[33rem] text-small text-text-soft italic">
            {set ? thanks.nextAll : next ? thanks.next(next) : bookPage.last}
          </motion.p>
        </div>
      </motion.div>
    </main>
  );
}
