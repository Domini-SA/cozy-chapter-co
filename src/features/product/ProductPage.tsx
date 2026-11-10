import { BOOKS, bookPath, type Book, SERIES } from '@/shared/catalog';
import { allFiveLabel, bookPage } from '@/shared/content';
import {
  ArrowIcon,
  BackIcon,
  ButtonLink,
  container,
  Eyebrow,
  FacadePlan,
  LitWindow,
  Reveal,
  TextLink,
} from '@/shared/design-system';
import { Link } from '@/shared/router';

/*
 * Página do volume (/books/<slug>; 04, jornada 3 "Voltar para o próximo"). O 06 não desenha esta tela: ela usa a
 * janela do volume acesa (acende na entrada), a planta da fachada com a janela dele marcada como mapa da série e o
 * caminho para o volume seguinte. Clique na janela de Mill Lane cai aqui.
 */
export function ProductPage({ book }: { book: Book }) {
  const next = BOOKS[book.n] as Book | undefined;
  const prev = BOOKS[book.n - 2] as Book | undefined;

  return (
    <main id="content">
      <section aria-labelledby="book-title" className="bg-bg">
        <div
          className={`${container} grid gap-10 pt-8 pb-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] md:gap-16 md:pt-14 md:pb-24 lg:gap-24`}
        >
          <Reveal as="div" className="md:pt-4">
            <div className="group mx-auto w-[min(100%,15rem)] md:w-[min(100%,26rem)]">
              <LitWindow book={book} light="scroll" delay={0.3} numberClass="text-[clamp(2.5rem,6vw,4.5rem)]" />
            </div>
            <figure className="mx-auto mt-10 flex w-fit items-center gap-5 max-md:hidden">
              <FacadePlan lit={[book.n]} className="w-28" label={bookPage.planCaption(book)} />
              <figcaption className="text-ui text-text-soft italic">{bookPage.planCaption(book)}</figcaption>
            </figure>
          </Reveal>

          <div>
            <Reveal as="div">
              <Eyebrow>{bookPage.eyebrow(book)}</Eyebrow>
              <h1 id="book-title" className="mt-3 display text-h2">
                {book.title}
              </h1>
              <p className="mt-6 max-w-[34rem] font-serif text-body-l">{book.long}</p>
            </Reveal>
            <Reveal as="div" i={1}>
              <figure className="mt-8 max-w-[34rem] border-l-4 border-primary pl-5">
                <figcaption className="label text-text-soft">{bookPage.firstLine}</figcaption>
                <blockquote className="mt-2 font-serif text-[1.375rem] leading-snug italic">
                  {book.firstLine}
                </blockquote>
              </figure>
              <ul className="mt-8 flex flex-wrap gap-x-3 gap-y-1 text-small text-text-soft">
                {bookPage.details(book).map((d, i) => (
                  <li key={d} className="flex gap-3">
                    {i > 0 && <span aria-hidden>·</span>}
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
                <ButtonLink href={`/checkout?product=${book.slug}`}>{bookPage.buy(book)}</ButtonLink>
                <TextLink href={`/checkout?product=${SERIES.slug}`} className="text-text-soft max-sm:justify-center">
                  {allFiveLabel}
                </TextLink>
              </div>
              {book.n === 1 && (
                <TextLink href="/#sample" className="mt-2 text-text-soft">
                  {bookPage.sample}
                </TextLink>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <nav aria-label="Series" className="bg-bg-deep">
        <div className={`${container} grid gap-6 py-10 md:grid-cols-2 md:py-14`}>
          <div>
            {prev && (
              <Link href={bookPath(prev)} className="group inline-flex min-h-11 flex-col justify-center">
                <span className="flex items-center gap-2 text-small text-text-soft">
                  <BackIcon className="size-4" />
                  {bookPage.prev(prev)}
                </span>
                <span className="title text-[1.375rem] group-hover:underline">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="md:text-right">
            {next ? (
              <Link href={bookPath(next)} className="group inline-flex min-h-11 flex-col justify-center md:items-end">
                <span className="flex items-center gap-2 text-small text-text-soft">
                  {bookPage.next(next)}
                  <ArrowIcon className="size-4" />
                </span>
                <span className="title text-[1.375rem] group-hover:underline">{next.title}</span>
              </Link>
            ) : (
              <p className="font-serif text-body-m text-text-soft">{bookPage.last}</p>
            )}
          </div>
          <TextLink href="/series" className="text-text-soft md:col-span-2">
            {bookPage.seriesLink}
          </TextLink>
        </div>
      </nav>
    </main>
  );
}
