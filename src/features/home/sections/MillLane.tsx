import { BOOKS, bookPath, type Book } from '@/shared/catalog';
import { bookLink, lane } from '@/shared/content';
import { cn, LitWindow, Reveal } from '@/shared/design-system';
import { LIGHT_STAGGER } from '@/shared/motion/tokens';
import { useMediaQuery } from '@/shared/motion/useMediaQuery';
import { Link } from '@/shared/router';

/*
 * Mill Lane (05/06, assinatura): a série como uma rua em traço com cinco casas, uma janela acesa por volume. A rolagem
 * acende as janelas uma a uma; hover sobe as lombadas 8 px; clique abre a página do volume. Sem cards numerados: o
 * número fica pintado no próprio vidro. Desktop (≥ 1024): cinco casas lado a lado, telhados em alturas diferentes.
 * Abaixo disso: uma fachada alta, janelas alternando esquerda e direita com a legenda do lado oposto.
 * Os títulos e links já são texto, na ordem de leitura (04): o leitor de tela ouve a lista sem o desenho.
 */

// Alturas em px a partir do topo da chaminé (06, frame de 1440): cumeeira, beiral, chaminé, porta.
const HOUSES = [
  { peak: 100, chimney: false, door: false },
  { peak: 30, chimney: true, door: false },
  { peak: 130, chimney: false, door: false },
  { peak: 70, chimney: false, door: true },
  { peak: 110, chimney: false, door: false },
] as const;
const ROOF = 80;
const CHIMNEY = 30;

const px = (n: number) => `${n / 16}rem`;

function Roof({ chimney }: { chimney: boolean }) {
  const top = chimney ? CHIMNEY : 0;
  return (
    <svg
      aria-hidden
      viewBox={`0 ${-top} 100 ${ROOF + top}`}
      preserveAspectRatio="none"
      className="block w-full overflow-visible text-line"
      style={{ height: px(ROOF + top) }}
    >
      <path
        d={`M0 ${ROOF} 50 0 100 ${ROOF}${chimney ? ` M69 ${ROOF * 0.38} V${-top} H82 V${ROOF * 0.64}` : ''}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function BookText({ book, align = 'left', className }: { book: Book; align?: 'left' | 'right'; className?: string }) {
  return (
    <div className={cn(align === 'right' && 'text-right', className)}>
      <h3 className="title text-[1.375rem] leading-tight">{book.title}</h3>
      <p className="mt-2 text-small text-text-soft">{book.short}</p>
      <Link
        href={bookPath(book)}
        className="mt-2 inline-flex min-h-11 items-center text-small font-semibold text-text-soft text-link"
      >
        {bookLink(book)}
      </Link>
    </div>
  );
}

function WindowLink({ book, delay, className }: { book: Book; delay: number; className?: string }) {
  return (
    <Link href={bookPath(book)} aria-label={lane.windowLabel(book)} className={cn('group block', className)}>
      <LitWindow book={book} light="scroll" delay={delay} />
    </Link>
  );
}

export function MillLane() {
  const wide = useMediaQuery('(min-width: 64rem)');

  return (
    <div>
      {/* Desktop: cinco casas. */}
      <div className="max-lg:hidden">
        <div className="grid grid-cols-5">
          {BOOKS.map((b, i) => {
            const h = HOUSES[i]!;
            return (
              <div key={b.slug} className={cn('flex flex-col', i > 0 && '-ml-px')}>
                <div style={{ marginTop: px(h.peak - (h.chimney ? CHIMNEY : 0)) }}>
                  <Roof chimney={h.chimney} />
                </div>
                <div className="relative flex-1 border-x border-line px-[8.5%] pt-[3.75rem] pb-14">
                  <WindowLink book={b} delay={wide ? 0.1 + i * LIGHT_STAGGER : 0} className="ml-[9%] w-[64%]" />
                  <BookText book={b} className="mt-7" />
                  {h.door && (
                    <span
                      aria-hidden
                      className="absolute bottom-0 left-[39%] h-20 w-[21%] border-x border-t border-line"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div aria-hidden className="-mx-6 border-t border-line" />
      </div>

      {/* Mobile e tablet: uma fachada alta. */}
      <div className="lg:hidden">
        <Roof chimney />
        <ul className="relative border-x border-line px-5 pt-5 pb-28">
          {BOOKS.map((b, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal
                as="li"
                key={b.slug}
                className={cn(
                  'grid items-start gap-4 py-4 sm:gap-6',
                  flip
                    ? 'grid-cols-[minmax(0,1fr)_6.5rem] sm:grid-cols-[minmax(0,1fr)_8rem]'
                    : 'grid-cols-[6.5rem_minmax(0,1fr)] sm:grid-cols-[8rem_minmax(0,1fr)]',
                )}
              >
                <WindowLink book={b} delay={0} className={cn(flip && 'col-start-2 row-start-1')} />
                <BookText book={b} align={flip ? 'right' : 'left'} className={cn(flip && 'col-start-1 row-start-1')} />
              </Reveal>
            );
          })}
          <span
            aria-hidden
            className="absolute bottom-0 left-1/2 h-20 w-14 -translate-x-1/2 border-x border-t border-line"
          />
        </ul>
        <div aria-hidden className="-mx-6 border-t border-line" />
      </div>
    </div>
  );
}
