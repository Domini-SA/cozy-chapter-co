import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';

import { BOOK_ONE, productBySlug, usdCents } from '@/shared/catalog';
import { BRAND, checkout } from '@/shared/content';
import {
  AlertIcon,
  BackIcon,
  Button,
  cn,
  FacadePlan,
  LitWindow,
  LockIcon,
  PlusIcon,
  Spinner,
} from '@/shared/design-system';
import { cascade, cascadeItem, easing } from '@/shared/motion/tokens';
import { Link, useLocation } from '@/shared/router';

import { newOrderRef, saveOrder, startCheckout } from './api';

type State = 'idle' | 'processing' | 'network' | 'declined';

/*
 * Checkout 2thx (06, 7 estados): resumo do pedido à esquerda (janela do volume, título, total em US$), pagamento à
 * direita. Os campos de cartão do 06 (estados 02 preenchendo e 03 erro de validação) ficam na página hospedada da 2thx
 * (Stripe Connect via Dominipay); aqui ficam: inicial · processando (botão em loading, sem clique duplo) · recusado (o
 * provedor volta com ?payment=declined) · erro de rede ("Try again", dados mantidos) · sucesso = /thanks?ref=…
 * Produto por ?product=<slug do volume> ou ?product=whole-set (padrão: Book One). Erros anunciados por role="alert".
 * Mobile: resumo recolhido no topo, pagamento embaixo.
 */
export function CheckoutPage() {
  const { search } = useLocation();
  const product = productBySlug(search.get('product')) ?? productBySlug(BOOK_ONE.slug)!;
  const set = product.books.length > 1;
  const first = product.books[0]!;
  const declined = ['declined', 'failed', 'canceled'].includes(search.get('payment') ?? '');
  const [state, setState] = useState<State>(declined ? 'declined' : 'idle');
  const [summaryOpen, setSummaryOpen] = useState(false);
  const ref = useMemo(() => newOrderRef(), []);
  const busy = state === 'processing';

  const pay = async () => {
    if (busy) return;
    setState('processing');
    saveOrder(ref, product.slug);
    try {
      window.location.assign(await startCheckout(product.slug, ref));
    } catch {
      setState('network');
    }
  };

  const alert = state === 'network' ? checkout.network : state === 'declined' ? checkout.declined : null;

  return (
    <main id="content" className="grid min-h-svh md:grid-cols-2">
      {/* Pedido */}
      <div className="bg-bg px-6 pt-5 pb-5 md:px-10 md:pt-16 md:pb-14 lg:pl-[max(6rem,calc(50vw-36rem))]">
        <div className="flex h-full max-w-[33rem] flex-col">
          <Link href="/" className="display text-logo">
            {BRAND}
          </Link>
          <p className="mt-2 text-small text-text-soft">{checkout.secure}</p>

          <button
            type="button"
            className="mt-5 flex min-h-12 w-full items-center justify-between gap-4 border-t border-rule pt-1 text-left text-ui font-semibold md:hidden"
            aria-expanded={summaryOpen}
            aria-controls="order-summary"
            onClick={() => setSummaryOpen((o) => !o)}
          >
            {checkout.summaryToggle(product.title, product.price)}
            <PlusIcon open={summaryOpen} />
          </button>

          <div id="order-summary" className={cn('flex-1 flex-col md:flex', summaryOpen ? 'flex' : 'hidden')}>
            <div className="mt-6 flex items-start gap-6 md:mt-20 md:gap-9">
              {set ? (
                <FacadePlan lit={5} className="w-28 shrink-0 md:w-40" />
              ) : (
                <LitWindow book={first} className="w-24 shrink-0 md:w-[10.5rem]" />
              )}
              <div className="min-w-0 pt-1">
                <p className="label text-text-soft">{checkout.kicker(product.books.length, first)}</p>
                <h1 className="mt-2 title text-[1.625rem] leading-tight md:text-[1.875rem]">{product.title}</h1>
                <p className="mt-2 text-small text-text-soft">{checkout.meta(product.books.length)}</p>
              </div>
            </div>

            <dl className="mt-10 text-ui md:mt-20">
              <div className="flex justify-between gap-4 py-1.5 text-text-soft">
                <dt>{checkout.line(product.books.length, first)}</dt>
                <dd>{usdCents(product.price)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-rule py-1.5 pb-3 text-text-soft">
                <dt>{checkout.tax}</dt>
                <dd>{checkout.included}</dd>
              </div>
              <div className="flex justify-between gap-4 pt-3 text-[1.25rem] font-semibold">
                <dt>{checkout.total}</dt>
                <dd>{usdCents(product.price)}</dd>
              </div>
            </dl>
            <p className="mt-8 text-small text-text-soft md:mt-auto md:pt-16">{checkout.footnote}</p>
          </div>
        </div>
      </div>

      {/* Pagamento */}
      <div className="flex flex-col bg-bg-deep px-6 pt-8 pb-8 md:px-12 md:pt-16 lg:px-24">
        <motion.div className="max-w-[33rem] flex-1" variants={cascade} initial="hidden" animate="shown">
          <motion.h2 variants={cascadeItem} className="title text-[1.875rem]">
            {checkout.title}
          </motion.h2>

          <AnimatePresence initial={false}>
            {alert && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: easing.standard }}
              >
                <div className="mt-5 flex gap-3 border-2 border-error p-4">
                  <AlertIcon className="mt-1 text-error" />
                  <div>
                    <p className="title text-[1.25rem] text-error">{alert.title}</p>
                    <p className="mt-1 text-small">{alert.body}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.p variants={cascadeItem} className="mt-5 font-serif text-body-m text-text-soft">
            {checkout.body}
          </motion.p>

          <motion.ol variants={cascadeItem} className="mt-6 border-t border-rule">
            {checkout.steps.map((s, i) => (
              <li key={s} className="flex gap-4 border-b border-rule py-3 text-ui">
                <span className="display text-primary">{i + 1}</span>
                {s}
              </li>
            ))}
          </motion.ol>

          <motion.div variants={cascadeItem}>
            <Button onClick={pay} loading={busy} className="mt-8 w-full">
              <span role={busy ? 'status' : undefined}>
                {busy
                  ? checkout.processing
                  : state === 'idle'
                    ? checkout.pay(product.price)
                    : checkout.retry(product.price)}
              </span>
            </Button>
          </motion.div>

          {busy ? (
            <p className="mt-4 flex items-center gap-2 text-small text-text-soft">
              <Spinner />
              {checkout.processingNote}
            </p>
          ) : (
            <p className="mt-4 text-small text-text-soft">{checkout.once}</p>
          )}
          {state === 'network' && (
            <Link href="/access" className="mt-2 flex min-h-11 w-fit items-center text-small font-semibold text-link">
              {checkout.checkLibrary}
            </Link>
          )}
          <Link
            href={set ? '/series#whole-set' : `/books/${first.slug}`}
            className="mt-6 flex min-h-11 w-fit items-center gap-2 text-small text-text-soft hover:underline"
          >
            <BackIcon className="size-4" />
            {checkout.back}
          </Link>
        </motion.div>
        <p className="mt-10 flex items-center gap-2 text-small text-text-soft">
          <LockIcon className="size-4" />
          {checkout.poweredBy}
        </p>
      </div>
    </main>
  );
}
