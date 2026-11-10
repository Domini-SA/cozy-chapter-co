import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';

import { BOOK_ONE, BOOKS, type Book, bookPath, productBySlug } from '@/shared/catalog';
import { access, ctaLabel } from '@/shared/content';
import {
  AlertIcon,
  Button,
  ButtonLink,
  cn,
  container,
  DownloadIcon,
  Eyebrow,
  FacadePlan,
  Field,
  LitWindow,
  RetryIcon,
  SPINE,
  Spinner,
  TextLink,
} from '@/shared/design-system';
import { cascade, cascadeItem, easing } from '@/shared/motion/tokens';
import { navigate, useLocation } from '@/shared/router';

import { clearSession, readSession, type Session, writeSession } from './session';

/*
 * /access (06): quem volta encontra os livros só com o e-mail da compra, sem senha.
 *  - sem sessão: e-mail + "Send my link" (link de 24 h; mensagem igual para e-mail com e sem compra) e a janela
 *    apagada "que acende quando você entra";
 *  - link enviado · link expirado (?token=expired);
 *  - biblioteca (?token=demo, opcional &product=<slug|whole-set>): linha por volume com lombada na cor dele, EPUB e
 *    PDF; "preparando" (?files=preparing) atualiza sozinho em 2 s, com a janela apagada até ficar pronto;
 *    download que falha (?download=fail); biblioteca vazia (?token=empty) leva ao Book One;
 *  - a planta da fachada com as janelas compradas acesas e o volume seguinte como próxima janela.
 * FICTÍCIO: e-mail de demonstração. Os botões de download apontam para a amostra de Book One (scripts/make-sample.py)
 * até o servidor entregar links assinados.
 */
const DEMO_EMAIL = 'maya@example.com';
const FILES = { epub: '/samples/the-missing-spoon-sample.epub', pdf: '/samples/the-missing-spoon-sample.pdf' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type View = 'form' | 'sent';

export function AccessPage() {
  const { search } = useLocation();
  const token = search.get('token');
  const [session, setSession] = useState<Session | null>(() => {
    if (token === 'demo' || token === 'empty') {
      const p = productBySlug(search.get('product')) ?? productBySlug(BOOK_ONE.slug)!;
      const books = token === 'empty' ? [] : p.books.map((b) => b.slug);
      writeSession(DEMO_EMAIL, books);
      return readSession() ?? { email: DEMO_EMAIL, since: new Date().toISOString(), products: books };
    }
    return token === 'expired' ? null : readSession();
  });

  if (session) {
    return (
      <Library
        session={session}
        preparing={search.get('files') === 'preparing'}
        failDownload={search.get('download') === 'fail'}
        onSignOut={() => {
          clearSession();
          setSession(null);
          navigate('/access', { replace: true });
        }}
      />
    );
  }
  return <SignIn expired={token === 'expired'} />;
}

function SignIn({ expired }: { expired: boolean }) {
  const [view, setView] = useState<View>('form');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError(access.invalid);
      return;
    }
    setError(undefined);
    setView('sent');
  };

  return (
    <main id="content" className="min-h-[calc(100svh-5rem)] bg-bg">
      <div
        className={cn(
          container,
          'grid gap-12 pt-6 pb-16 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center md:gap-16 md:py-20',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={view} variants={cascade} initial="hidden" animate="shown" exit={{ opacity: 0 }}>
            <motion.div variants={cascadeItem}>
              <Eyebrow>{access.eyebrow}</Eyebrow>
            </motion.div>
            {view === 'sent' ? (
              <>
                <motion.h1 variants={cascadeItem} className="mt-3 display text-h2" tabIndex={-1}>
                  {access.sent.title}
                </motion.h1>
                <motion.p
                  variants={cascadeItem}
                  role="status"
                  className="mt-5 max-w-[30rem] font-serif text-body-l text-text-soft"
                >
                  {access.sent.body(email.trim())}
                </motion.p>
                <motion.div variants={cascadeItem} className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href="/access?token=demo">{access.sent.demo}</ButtonLink>
                  <Button variant="outline" onClick={() => setView('form')}>
                    {access.sent.again}
                  </Button>
                </motion.div>
              </>
            ) : (
              <>
                <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
                  {expired ? access.expired.title : access.title}
                </motion.h1>
                <motion.p variants={cascadeItem} className="mt-5 max-w-[30rem] font-serif text-body-l text-text-soft">
                  {expired ? access.expired.body : access.body}
                </motion.p>
                <motion.form variants={cascadeItem} noValidate onSubmit={submit} className="mt-7 max-w-[25rem]">
                  <Field
                    label={access.label}
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder={access.placeholder}
                    hint={access.hint}
                    error={error}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Button type="submit" className="mt-6 max-md:w-full">
                    {access.send}
                  </Button>
                </motion.form>
                <motion.div variants={cascadeItem} className="mt-4">
                  <TextLink href={bookPath(BOOK_ONE)} className="no-underline hover:underline">
                    {access.newHere}
                  </TextLink>
                </motion.div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <figure className="flex items-center gap-6 md:flex-col md:items-start md:gap-6">
          <LitWindow book={BOOK_ONE} light="off" className="w-24 shrink-0 md:w-64" />
          <figcaption className="text-ui text-text-soft italic">{access.windowCaption}</figcaption>
        </figure>
      </div>
    </main>
  );
}

function boughtOn(iso: string) {
  const d = iso ? new Date(iso) : new Date();
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function Library({
  session,
  preparing: startPreparing,
  failDownload,
  onSignOut,
}: {
  session: Session;
  preparing: boolean;
  failDownload: boolean;
  onSignOut: () => void;
}) {
  const [preparing, setPreparing] = useState(startPreparing);
  const [failed, setFailed] = useState(false);
  const owned = BOOKS.filter((b) => session.products.includes(b.slug));
  const nextUp = BOOKS.find((b) => !session.products.includes(b.slug));
  const date = boughtOn(session.since);

  // "Preparando" atualiza sozinho (06: no protótipo, 2 s).
  useEffect(() => {
    if (!preparing) return;
    const t = window.setTimeout(() => setPreparing(false), 2000);
    return () => window.clearTimeout(t);
  }, [preparing]);

  const onDownload = (e: MouseEvent) => {
    if (!failDownload) return;
    e.preventDefault();
    setFailed(true);
  };

  const main = owned[0];

  return (
    <main id="content" className="min-h-[calc(100svh-5rem)] bg-bg">
      <motion.div
        variants={cascade}
        initial="hidden"
        animate="shown"
        className={cn(
          container,
          'grid gap-10 pt-6 pb-16 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)] md:gap-16 md:pt-14 md:pb-24 xl:grid-cols-[minmax(0,46rem)_minmax(0,16rem)] xl:justify-between',
        )}
      >
        <div>
          <motion.div variants={cascadeItem}>
            <Eyebrow className="break-all">{access.shelf(session.email)}</Eyebrow>
          </motion.div>
          <motion.h1 variants={cascadeItem} className="mt-3 display text-h2">
            {access.shelfTitle}
          </motion.h1>

          <AnimatePresence initial={false}>
            {preparing && owned.length > 0 && (
              <motion.p
                role="status"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: easing.standard }}
              >
                <span className="mt-6 block bg-bg-deep px-4 py-3.5 text-small">{access.preparing}</span>
              </motion.p>
            )}
            {failed && (
              <motion.div
                role="alert"
                className="overflow-hidden"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.24, ease: easing.standard }}
              >
                <div className="mt-6 flex gap-3 border-2 border-error p-4">
                  <AlertIcon className="mt-1 text-error" />
                  <div>
                    <p className="title text-[1.25rem] text-error">{access.failed.title}</p>
                    <p className="mt-1 text-small">{access.failed.body}</p>
                    <Button
                      variant="outline"
                      size="m"
                      className="mt-3"
                      onClick={() => {
                        setFailed(false);
                        window.location.assign(FILES.pdf);
                      }}
                    >
                      <RetryIcon className="size-4" />
                      {access.failed.retry}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {owned.length === 0 ? (
            <motion.div variants={cascadeItem} className="mt-8 border-t border-rule pt-8">
              <h2 className="title text-[1.625rem]">{access.empty.title}</h2>
              <p className="mt-3 max-w-[30rem] font-serif text-body-m text-text-soft">{access.empty.body}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={`/checkout?product=${BOOK_ONE.slug}`}>{ctaLabel}</ButtonLink>
                <Button variant="outline" onClick={onSignOut}>
                  {access.empty.other}
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.ul variants={cascadeItem} className="mt-8 border-b border-rule">
              {owned.map((b) => (
                <BookRow key={b.slug} book={b} date={date} preparing={preparing} onDownload={onDownload} />
              ))}
            </motion.ul>
          )}

          {owned.length > 0 && (
            <motion.div variants={cascadeItem} className="mt-8 grid gap-6 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
              <FacadePlan lit={owned.map((b) => b.n)} className="w-28 sm:w-full" />
              <div>
                {nextUp ? (
                  <>
                    <h2 className="title text-[1.625rem]">{access.next.title(BOOKS.length - owned.length)}</h2>
                    <p className="mt-2 font-serif text-body-m text-text-soft">{access.next.body(nextUp)}</p>
                    <ButtonLink href={bookPath(nextUp)} variant="outline" size="m" className="mt-4">
                      {access.next.cta(nextUp)}
                    </ButtonLink>
                  </>
                ) : (
                  <>
                    <h2 className="title text-[1.625rem]">{access.allLit.title}</h2>
                    <p className="mt-2 font-serif text-body-m text-text-soft">{access.allLit.body}</p>
                  </>
                )}
              </div>
            </motion.div>
          )}

          <motion.p variants={cascadeItem} className="mt-8 text-small text-text-soft">
            {access.footnote}
          </motion.p>
          <motion.div variants={cascadeItem}>
            <button
              type="button"
              onClick={onSignOut}
              className="mt-2 inline-flex min-h-11 items-center text-small font-semibold text-link"
            >
              {access.signOut}
            </button>
          </motion.div>
        </div>

        {main && (
          <motion.div variants={cascadeItem} className="max-md:hidden">
            {/* A janela fica apagada enquanto os arquivos são preparados e acende quando ficam prontos (06). */}
            <LitWindow
              key={preparing ? 'off' : 'on'}
              book={main}
              light={preparing ? 'off' : 'scroll'}
              numberClass="text-[2.75rem]"
            />
          </motion.div>
        )}
      </motion.div>
    </main>
  );
}

function BookRow({
  book,
  date,
  preparing,
  onDownload,
}: {
  book: Book;
  date: string;
  preparing: boolean;
  onDownload: (e: MouseEvent) => void;
}) {
  return (
    <li className="grid gap-4 border-t border-rule py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div className="flex gap-5">
        <span aria-hidden className={cn('w-5 shrink-0 self-stretch', SPINE[book.n])} />
        <div>
          <p className="label text-text-soft">{`Book ${book.n}`}</p>
          <h2 className="mt-1 title text-[1.375rem] leading-tight">{book.title}</h2>
          <p className="mt-1 text-small text-text-soft">
            {preparing ? access.boughtPreparing(date) : access.bought(date)}
          </p>
        </div>
      </div>
      {preparing ? (
        <p className="flex items-center gap-2 text-small text-text-soft">
          <Spinner />
          {access.preparingRow}
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3 md:flex">
          {(['epub', 'pdf'] as const).map((f) => (
            <ButtonLink
              key={f}
              href={FILES[f]}
              download={`${book.slug}.${f}`}
              variant="outline"
              size="m"
              aria-label={access.fileLabel(f, book)}
              onClick={onDownload}
              className="px-3 whitespace-nowrap"
            >
              <DownloadIcon className="size-4 max-sm:hidden" />
              {f === 'epub' ? access.epub : access.pdf}
            </ButtonLink>
          ))}
        </div>
      )}
    </li>
  );
}
