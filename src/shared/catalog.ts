/*
 * The Pennywick Mysteries (01, 03): cinco volumes e a série inteira.
 * Títulos e sinopses curtas vêm do 03 (propostos). FICTÍCIO: primeira linha, sinopse longa, nota de chá e contagem
 * de palavras de cada livro (09: "títulos e sinopses propostos", "cerca de 45 mil palavras").
 * Preço: manter em sincronia com PRICES em server/checkout.mjs.
 */

export type Book = {
  n: 1 | 2 | 3 | 4 | 5;
  slug: string;
  title: string;
  /** Sinopse curta do 03 (Mill Lane, checkout). */
  short: string;
  /** Sinopse da página do volume. FICTÍCIO. */
  long: string;
  /** Primeira linha do livro, ficção original. FICTÍCIO. */
  firstLine: string;
  /** FICTÍCIO: cerca de 45 mil palavras por volume (01). */
  words: number;
  /** US$7 por volume (01, 09). */
  price: number;
};

export const BOOKS: Book[] = [
  {
    n: 1,
    slug: 'the-missing-spoon',
    title: 'The Missing Spoon',
    short: 'A silver spoon vanishes from the Pennywick tearoom, and everyone has a reason to want it.',
    long: 'Mrs. Hale has run the Pennywick tearoom since before the bypass, and she has never lost a spoon. Now the twelfth one, the silver one, is gone, and half the village had tea that afternoon. The vicar wants it for the fête, the antiques man wants it for a client, and the cat at Number Nine is not saying what it saw.',
    firstLine: 'The kettle was still warm when Mrs. Hale found the spoon drawer open.',
    words: 45_000,
    price: 7,
  },
  {
    n: 2,
    slug: 'cold-tea-at-number-nine',
    title: 'Cold Tea at Number Nine',
    short: 'The kettle was warm, the tea was cold, and nobody at Number Nine will say who left first.',
    long: 'Four guests, one pot of tea and a quarrel that ended before anyone admits it started. By morning the lodger at Number Nine has packed and gone, and the only clue is a cup nobody drank from. Mrs. Hale knows how long tea takes to go cold. She intends to use it.',
    firstLine: 'Nobody at Number Nine ever left a cup full, which was the first thing wrong.',
    words: 46_000,
    price: 7,
  },
  {
    n: 3,
    slug: 'the-cat-saw-everything',
    title: 'The Cat Saw Everything',
    short: 'The only witness to the break-in sleeps eighteen hours a day and won’t talk.',
    long: 'Someone got into the bookshop on Mill Lane without breaking a thing, and took nothing anyone can name. The only witness is Biscuit, who was asleep on the till at the time and has opinions about everyone. Mrs. Hale starts reading the cat the way she reads a tea leaf.',
    firstLine: 'Biscuit had slept through two weddings and a flood, and saw no reason to change.',
    words: 44_000,
    price: 7,
  },
  {
    n: 4,
    slug: 'the-stopped-clock',
    title: 'The Stopped Clock',
    short: 'The church clock stops at 4:10, and so does a very old alibi.',
    long: 'For forty years the church clock has been right twice a day and wrong the rest. When it stops dead at 4:10, a story the whole village agreed on in 1984 stops making sense. Somebody wound it last. Somebody would rather nobody asked who.',
    firstLine: 'The church clock in Pennywick had never been right, but it had never been quiet either.',
    words: 47_000,
    price: 7,
  },
  {
    n: 5,
    slug: 'the-unsigned-recipe',
    title: 'The Unsigned Recipe',
    short: 'A prize-winning recipe turns up with no name on it, and two families claim it.',
    long: 'The lemon cake that wins the Pennywick show comes in on a card with no name, in handwriting two families swear is their grandmother’s. The judges want a winner by Sunday. Mrs. Hale wants to know why anyone would bake that well and not sign it.',
    firstLine: 'Every year someone cried at the Pennywick show, but never before the judging.',
    words: 45_000,
    price: 7,
  },
];

export const BOOK_ONE = BOOKS[0]!;

/** A série inteira por US$25 (01, 09): US$5 por livro. */
export const SERIES = {
  slug: 'whole-set',
  title: 'The whole set',
  fullTitle: 'The Pennywick Mysteries, all five',
  price: 25,
} as const;

export const perBook = () => SERIES.price / BOOKS.length;
export const seriesSaving = () => BOOKS.reduce((s, b) => s + b.price, 0) - SERIES.price;

export const bookBySlug = (slug: string | null | undefined) => BOOKS.find((b) => b.slug === slug);
export const bookPath = (b: Book) => `/books/${b.slug}`;

/** Produto do checkout (?product=): um volume ou a série. */
export type Product = { slug: string; title: string; price: number; books: Book[] };

export function productBySlug(slug: string | null | undefined): Product | undefined {
  if (slug === SERIES.slug) return { slug: SERIES.slug, title: SERIES.fullTitle, price: SERIES.price, books: BOOKS };
  const b = bookBySlug(slug);
  return b && { slug: b.slug, title: b.title, price: b.price, books: [b] };
}

export const usd = (n: number) => `US$${n}`;
export const usdCents = (n: number) => `US$${n.toFixed(2)}`;
export const words = (n: number) => `about ${n.toLocaleString('en-US')} words`;
