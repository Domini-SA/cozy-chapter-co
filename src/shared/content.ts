/*
 * Todo o texto do site (en-US). Componentes não têm string solta.
 * Copy do 03/05/06; o que o Figma marca como proposta ou deixa em aberto (09) recebe valor final de trabalho
 * marcado FICTÍCIO.
 */
import { BOOK_ONE, BOOKS, type Book, perBook, SERIES, usd, usdCents, words } from './catalog';

export const BRAND = 'Cozy Chapter Co.';
export const DOMAIN = 'cozychapterco.com';
export const SERIES_NAME = 'The Pennywick Mysteries';
/** FICTÍCIO: e-mail de atendimento (06 usa este endereço; a caixa ainda não existe, 09). */
export const CONTACT = 'hello@cozychapterco.com';
/** Reembolso de 14 dias (01, 09). */
export const REFUND_DAYS = 14;
/** FICTÍCIO: validade do link de acesso (06, /access). */
export const LINK_HOURS = 24;

const ord = ['One', 'Two', 'Three', 'Four', 'Five'] as const;
export const bookWord = (n: number) => ord[n - 1] ?? String(n);

export const ctaLabel = `Start with Book One · ${usd(BOOK_ONE.price)}`;
export const allFiveLabel = `or all five for ${usd(SERIES.price)}`;
export const bookLink = (b: Book) => `Book ${b.n} · ${usd(b.price)}`;

export const nav = {
  brand: BRAND,
  skip: 'Skip to content',
  links: [
    { label: 'The series', href: '/series', sub: 'Five windows on Mill Lane' },
    { label: 'Book One', href: `/books/${BOOK_ONE.slug}`, sub: `${BOOK_ONE.title} · ${usd(BOOK_ONE.price)}` },
    { label: 'The whole set', href: '/series#whole-set', sub: `All five for ${usd(SERIES.price)}` },
  ],
  myBooks: { label: 'My books', href: '/access' },
  menu: 'Menu',
  close: 'Close menu',
  menuNote: `Card only, in US dollars · ${REFUND_DAYS}-day refund`,
};

export const house = {
  // PROVISÓRIA (09): maquete gerada por IA no Figma.
  alt: 'A small dark-wood chalet at night. Its one window is lit amber, with five book spines on the sill, a cat in silhouette and a cup of tea.',
  spine: (b: Book) => `Book ${b.n}: ${b.title}`,
};

/** Fotos reais (Openverse, CC0/domínio público; créditos em src/assets/photos/CREDITS.md). */
export const photos = {
  cat: 'A ginger cat asleep on a wooden windowsill, a candle glowing behind the glass.',
  tray: 'A breakfast tray on an unmade bed: a flowered cup of tea, a sprig of hydrangea and a green clothbound book.',
  tea: 'A hand around a steaming glass of tea on a wooden table, lit amber by the evening sun.',
  teacup: 'A blue-and-white teacup beside an open book of poems and an old red hardback.',
};

export const plan = {
  /** Planta da fachada: janelas 1–5 (as de baixo são 3, 4, 5). */
  label: (lit: readonly number[]) =>
    lit.length === 0
      ? 'Plan of the house: every window is dark.'
      : lit.length >= BOOKS.length
        ? 'Plan of the house: all five windows are lit.'
        : `Plan of the house: ${lit.length === 1 ? 'window' : 'windows'} ${lit.join(', ')} of ${BOOKS.length} lit.`,
};

export const hero = {
  title: ['Someone’s', 'still'],
  accent: 'up.',
  intro:
    'Five cozy mysteries from the village of Pennywick. One lit window, one cat who saw everything, and a question that won’t go to bed.',
  introMobile: 'Five cozy mysteries, one lit window.',
  planCaption: 'Book One is lit. Four windows to go.',
};

export const lane = {
  eyebrow: 'The series',
  title: 'Five windows on Mill Lane.',
  intro: `Each book in ${SERIES_NAME} is a lit window on the same street. Read them in order and the lane lights up one house at a time. Start with Book One; the kettle’s on.`,
  introMobile:
    'Each book is a lit window on the same street. Read in order and the lane lights up one floor at a time.',
  caption: 'Five lit windows. Start at number one.',
  windowLabel: (b: Book) => `Book ${b.n}, ${b.title}: open the book page`,
  format: 'Every book: EPUB + PDF · about 45,000 words · no gore, no swearing · each mystery closes in its own book.',
  formatMobile: 'Every book: EPUB + PDF · about 45,000 words · no gore, no swearing.',
  listTitle: 'The five books, in reading order',
};

export const sample = {
  eyebrow: 'Book One · First page',
  title: ['Read the first page', 'by the window.'],
  body: `No sign-up, no email. This is how ${BOOK_ONE.title} begins. The whole book runs to ${words(BOOK_ONE.words)}, a good week of evenings.`,
  bodyMobile: `No sign-up. The whole book runs to ${words(BOOK_ONE.words)}.`,
  note: 'The cat at Number Nine knows something. So will you, by chapter three.',
  page: {
    kicker: 'Book One · Chapter One',
    title: 'The Spoon Drawer',
    // Ficção original escrita para o projeto (09).
    paras: [
      'The kettle was still warm when Mrs. Hale found the spoon drawer open. Not wide open — she would have noticed wide open at once — but open by the width of a finger, which at the Pennywick tearoom amounted to a confession.',
      'She counted the spoons twice. Eleven. There had been twelve since the tearoom opened in 1961, and the twelfth was the silver one.',
      'Across the lane, at Number Nine, one window was still lit, and in it sat a cat who looked like someone who had seen everything and intended to say nothing.',
    ],
    folio: '1',
  },
};

export const who = {
  title: 'Leave the light on if you…',
  yes: {
    title: '…like a mystery with real clues',
    body: 'A village that gossips, a pot of tea within reach and a puzzle you can solve before the last page. You read in bed, on a phone or an e-reader, and want to know exactly where to start.',
    bodyMobile: 'A village that gossips, tea within reach and a puzzle you can solve before the last page.',
  },
  no: {
    title: 'Maybe not your street if…',
    body: 'You want gore, swearing or a twist on every page. The worst thing in Pennywick is a suspicious scone, and the detective is a tearoom owner, not a profiler.',
    bodyMobile: 'You want gore, swearing or a twist on every page. The worst thing in Pennywick is a suspicious scone.',
  },
};

export const price = {
  eyebrow: 'Price',
  title: 'Pick a window.',
  body: 'Pay once by card, through 2thx. Keep the files: EPUB and PDF for every book you buy, on any device. No subscription and no app to install.',
  bodyMobile: 'Pay once by card, through 2thx. Keep the files: EPUB and PDF on any device.',
  refundTitle: `${REFUND_DAYS}-day refund`,
  refundBody: `If Pennywick isn’t your cup of tea, email us within ${REFUND_DAYS} days of buying and we refund the full price to your card. No forms, no questions about the scone.`,
  refundBodyMobile: `If Pennywick isn’t your cup of tea, email us within ${REFUND_DAYS} days and we refund the full price to your card. No forms.`,
  one: {
    amount: usd(BOOK_ONE.price),
    label: 'Book One · EPUB + PDF',
    body: `${BOOK_ONE.title}. One book, one evening’s worth of trouble, ${words(BOOK_ONE.words)}.`,
  },
  all: {
    amount: usd(SERIES.price),
    label: 'All five · EPUB + PDF',
    body: `The whole street lit: all five Pennywick Mysteries, ${usd(perBook())} a book.`,
    cta: `Get all five · ${usd(SERIES.price)}`,
  },
  note: 'Prices in US dollars. Card only. Your bank may show the charge as 2thx.',
  noteMobile: 'Prices in US dollars. Card only.',
};

export const faq = {
  title: 'Questions at the door.',
  aside: `Something else? Write to ${CONTACT} and a person will answer.`,
  asideShort: `Something else? ${CONTACT}`,
  items: [
    {
      q: 'Do I need a special app to read them?',
      a: 'No. EPUB opens in Apple Books, Google Play Books, Kobo and most reader apps; the PDF opens anywhere. Kindle users can send the EPUB with Send to Kindle.',
    },
    {
      // FICTÍCIO: respostas abaixo da primeira (o 06 só mostra a primeira aberta).
      q: 'What do I get after paying?',
      a: `A receipt and a download link by email, and the same files on your shelf at /access: EPUB and PDF for every book you bought. Downloads don’t run out.`,
    },
    {
      q: 'Do I have to read them in order?',
      a: 'Each mystery closes in its own book, so any one works alone. The village moves on between books, though, and the cat remembers. Book One is the best door in.',
    },
    {
      q: 'How does the refund work?',
      a: `Email ${CONTACT} within ${REFUND_DAYS} days of buying, from the address on your receipt. We refund the full price to the same card; your bank usually shows it in 5 to 10 days.`,
    },
    {
      q: 'How do I pay?',
      a: 'By card only (Visa, Mastercard or American Express), on a secure page hosted by 2thx, in US dollars. One payment, no subscription. Your card details never touch this site.',
    },
    {
      q: 'Is there anything upsetting in them?',
      a: 'There is a mystery in each book, so something goes missing or someone tells a lie. There is no graphic violence, no swearing and nothing worse than a suspicious scone.',
    },
  ],
};

export const footer = {
  tagline: 'Every window is out on Mill Lane. Good night.',
  seriesTitle: 'The series',
  helpTitle: 'Help',
  help: [
    { label: 'FAQ', href: '/faq' },
    { label: 'My books', href: '/access' },
    { label: 'Refunds', href: '/refunds' },
    { label: 'Terms', href: '/terms' },
    { label: 'Privacy', href: '/privacy' },
  ],
  bottom: `Payments by 2thx · card only, in US dollars · ${REFUND_DAYS}-day refund`,
  copyright: `© 2026 ${BRAND}`,
};

export const stickyBar = {
  label: `Book One · ${BOOK_ONE.title}`,
  price: usd(BOOK_ONE.price),
  cta: 'Start reading',
};

export const seriesPage = {
  eyebrow: SERIES_NAME,
  title: 'The whole of Mill Lane.',
  intro:
    'Five cozy mysteries in the village of Pennywick, one per house on the same lane. Read them in order and the street lights up; read one alone and it still closes on its last page.',
  orderTitle: 'Reading order',
  setEyebrow: 'The whole set',
  setTitle: 'All five, one order.',
  setBody: `Every Pennywick Mystery in EPUB and PDF for ${usd(SERIES.price)}, ${usd(perBook())} a book. Already bought Book One? Write to us and we’ll take its price off the set.`,
  setOne: 'Or just Book One',
};

export const bookPage = {
  eyebrow: (b: Book) => `${SERIES_NAME} · Book ${bookWord(b.n)}`,
  firstLine: 'First line',
  details: (b: Book) => [`Book ${b.n} of ${BOOKS.length}`, 'EPUB + PDF', words(b.words), 'No gore, no swearing'],
  buy: (b: Book) => `Buy Book ${bookWord(b.n)} · ${usd(b.price)}`,
  sample: 'Read the first page',
  planCaption: (b: Book) => `You’re at window ${b.n}.`,
  next: (b: Book) => `Book ${bookWord(b.n)} is next door`,
  prev: (b: Book) => `Back to Book ${bookWord(b.n)}`,
  last: 'That’s the end of the lane, for now.',
  seriesLink: 'See all five on Mill Lane',
};

export const checkout = {
  back: 'Back to Mill Lane',
  secure: 'Secure checkout · hosted by 2thx',
  kicker: (books: number, first: Book) => (books > 1 ? 'All five' : `Book ${bookWord(first.n)}`),
  meta: (books: number) =>
    books > 1 ? `${SERIES_NAME} · 5 books · EPUB + PDF` : `${SERIES_NAME} · EPUB + PDF · ${words(45_000)}`,
  line: (books: number, first: Book) =>
    books > 1 ? `All five · ${SERIES_NAME}` : `Book ${bookWord(first.n)} · ${first.title}`,
  tax: 'Tax',
  included: 'Included',
  total: 'Total',
  summaryToggle: (title: string, p: number) => `${title} · ${usdCents(p)}`,
  footnote: `${REFUND_DAYS}-day refund. Card only, charged in US dollars.`,
  title: 'Pay with card',
  body: 'You’ll type your card on the secure 2thx page, then come straight back here. The receipt and your download link go to the email you give there.',
  steps: ['Card details on the 2thx page', 'Receipt and download link by email', 'Your books open at My books'],
  pay: (p: number) => `Pay ${usdCents(p)}`,
  processing: 'Processing payment…',
  processingNote: 'Don’t close this page. This usually takes a few seconds.',
  once: 'You are only charged once, even if you press pay twice.',
  retry: (p: number) => `Try again · ${usdCents(p)}`,
  declined: {
    title: 'Your card was declined.',
    body: 'You have not been charged. Try another card, or ask your bank why the payment was stopped.',
  },
  network: {
    title: 'We couldn’t reach the payment server.',
    body: 'Nothing was charged. Check your connection and try again; your order is still here.',
  },
  checkLibrary: 'Already paid? Check My books first',
  poweredBy: `Payments processed by 2thx · ${DOMAIN}`,
};

export const thanks = {
  eyebrow: 'Order complete',
  title: 'The light’s on for you.',
  body: (title: string) =>
    `Thank you. ${title} is on your shelf, and the link is in your inbox at the address you gave 2thx, so you can come back any time.`,
  ref: (r: string) => `Order ${r}`,
  cta: 'Open my books',
  resend: 'Didn’t get the email? Send it again',
  resent: 'Sent again. It can take a minute; have a look in spam too.',
  next: (b: Book) => `When you finish, Book ${bookWord(b.n)} is next door: ${b.title}.`,
  nextAll: 'All five are yours. Start at number one; the kettle’s on.',
  planCaption: (b: Book | null) =>
    b ? `Book ${bookWord(b.n)} is lit. ${bookWord(BOOKS.length - 1)} windows to go.` : 'The whole street is lit.',
  none: {
    eyebrow: 'No order',
    title: 'No order on this page.',
    body: 'This page opens after a payment. If you paid, your receipt has the link to your books.',
    cta: 'Back to the series',
    alt: 'Open my books',
  },
};

export const access = {
  eyebrow: 'My books',
  title: 'Find your books.',
  body: `Enter the email you used at checkout. We’ll send a sign-in link that works for ${LINK_HOURS} hours. No password to remember.`,
  label: 'Email used at checkout',
  placeholder: 'you@example.com',
  hint: 'Same email as your receipt from 2thx.',
  invalid: 'That email looks incomplete. Check the @ and the dot.',
  send: 'Send my link',
  newHere: `New here? ${ctaLabel}`,
  windowCaption: 'Your window lights up when you sign in.',
  sent: {
    title: 'Check your inbox.',
    body: (email: string) =>
      `If ${email} bought from us, a sign-in link is on its way. It works for ${LINK_HOURS} hours; have a look in spam too.`,
    again: 'Use a different email',
    demo: 'Open the demo shelf',
  },
  expired: {
    title: 'That link has gone dark.',
    body: `Sign-in links work for ${LINK_HOURS} hours. Enter your email and we’ll send a fresh one.`,
  },
  shelf: (email: string) => `Your shelf · ${email}`,
  shelfTitle: 'Your books.',
  preparing: 'We’re preparing your files. This page updates by itself, usually in under a minute.',
  preparingRow: 'Preparing your files…',
  bought: (date: string) => `EPUB + PDF · bought ${date}`,
  boughtPreparing: (date: string) => `Bought ${date} · EPUB + PDF on the way`,
  epub: 'Download EPUB',
  pdf: 'Download PDF',
  fileLabel: (fmt: string, b: Book) => `${fmt === 'epub' ? 'Download EPUB' : 'Download PDF'} of ${b.title}`,
  failed: {
    title: 'That download didn’t start.',
    body: 'The file is fine and your link still works. Try again; if it keeps failing, write to us and we’ll send it by email.',
    retry: 'Try the download again',
  },
  next: {
    title: (left: number) => `${bookWord(left)} windows to go.`,
    body: (b: Book) =>
      `Book ${bookWord(b.n)}, ${b.title}, is next door. ${usd(b.price)}, or the rest come with the whole set.`,
    cta: (b: Book) => `See Book ${bookWord(b.n)} · ${usd(b.price)}`,
  },
  allLit: {
    title: 'The whole street is lit.',
    body: 'All five Pennywick Mysteries are on your shelf. Start at number one, or wherever the kettle is.',
  },
  empty: {
    title: 'No books on this shelf yet.',
    body: 'This email hasn’t bought anything from us. If you paid with another address, sign in with that one.',
    cta: ctaLabel,
    other: 'Use another email',
  },
  footnote: `Downloads don’t run out. Lost a file? Come back here, or write to ${CONTACT}.`,
  signOut: 'Sign out',
};

export const notFound = {
  eyebrow: 'Page not found',
  title: 'This window is dark.',
  body: 'The page you were looking for isn’t on Mill Lane. The lit windows are this way.',
  suggest: 'Did you mean',
  cta: 'Back to the series',
  alt: `Or ${ctaLabel.charAt(0).toLowerCase()}${ctaLabel.slice(1)}`,
};

/* FICTÍCIO: textos legais de trabalho, a revisar com o jurídico do cliente antes de publicar (09). */
type Legal = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string }[] };

export const legal: Record<string, Legal> = {
  '/refunds': {
    eyebrow: 'Refunds',
    title: 'Not your cup of tea?',
    updated: 'Last updated November 9, 2026',
    sections: [
      {
        h: `${REFUND_DAYS} days, full price`,
        p: `Email ${CONTACT} within ${REFUND_DAYS} days of buying, from the address on your receipt, and we refund the full price to the card you paid with. No form and no reason needed.`,
      },
      {
        h: 'Single books and the whole set',
        p: 'You can refund one book or the whole set. If you bought the set, the refund covers all five books and their files leave your shelf.',
      },
      {
        h: 'When the money arrives',
        p: 'We send the refund the same working day. Your bank usually shows it in 5 to 10 days, as a credit from 2thx.',
      },
    ],
  },
  '/privacy': {
    eyebrow: 'Privacy',
    title: 'What we keep, and why.',
    updated: 'Last updated November 9, 2026',
    sections: [
      {
        h: 'What we keep',
        p: 'Your email, what you bought and when. We need them to send your receipt, keep your shelf at My books and answer refund requests.',
      },
      {
        h: 'Card details',
        p: 'Never on this site. You type your card on the page hosted by 2thx, our payment provider, which handles it under its own policy.',
      },
      {
        h: 'Cookies',
        p: 'Only the essential ones: the sign-in to your shelf. No advertising cookies and no tracking across other sites.',
      },
      {
        h: 'Your choices',
        p: `Write to ${CONTACT} to see, correct or delete what we hold about you. Deleting it also removes your shelf, so download your files first.`,
      },
    ],
  },
  '/terms': {
    eyebrow: 'Terms',
    title: 'The house rules.',
    updated: 'Last updated November 9, 2026',
    sections: [
      {
        h: 'What you buy',
        p: `A personal licence to read ${SERIES_NAME} you bought, in EPUB and PDF, on your own devices. The files are yours to keep.`,
      },
      {
        h: 'What you can’t do',
        p: 'Share the files publicly, resell them or upload them anywhere others can download them. Lending a book to someone at home is fine.',
      },
      {
        h: 'Payment',
        p: `Prices are in US dollars and include any tax. Payment is by card only, through 2thx, in a single charge. Refunds follow the ${REFUND_DAYS}-day policy.`,
      },
      {
        h: 'Who we are',
        p: `${BRAND} is a small publisher of cozy fiction. Questions about these terms go to ${CONTACT}.`,
      },
    ],
  },
};

/** Endereços conhecidos (sugestão do 404). */
export const KNOWN_PATHS = [
  '/',
  '/series',
  '/faq',
  '/checkout',
  '/thanks',
  '/access',
  ...Object.keys(legal),
  ...BOOKS.map((b) => `/books/${b.slug}`),
];
