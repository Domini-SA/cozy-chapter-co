import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect } from 'react';

import { AccessPage } from '@/features/access/AccessPage';
import { CheckoutPage } from '@/features/checkout/CheckoutPage';
import { HomePage } from '@/features/home/HomePage';
import { LegalPage } from '@/features/legal/LegalPage';
import { NotFoundPage } from '@/features/not-found/NotFoundPage';
import { ProductPage } from '@/features/product/ProductPage';
import { FaqPage } from '@/features/series/FaqPage';
import { SeriesPage } from '@/features/series/SeriesPage';
import { ThanksPage } from '@/features/thanks/ThanksPage';
import { bookBySlug } from '@/shared/catalog';
import { BRAND, legal, nav, SERIES_NAME } from '@/shared/content';
import { pageVariants } from '@/shared/motion/tokens';
import { usePathname } from '@/shared/router';
import { Footer } from '@/shell/Footer';
import { Nav } from '@/shell/Nav';

const bookSlug = (path: string) => /^\/books\/([a-z-]+)$/.exec(path)?.[1];

function titleFor(path: string) {
  const fixed: Record<string, string> = {
    '/': `${SERIES_NAME} · ${BRAND}`,
    '/series': `The series · ${BRAND}`,
    '/faq': `Questions · ${BRAND}`,
    '/checkout': `Checkout · ${BRAND}`,
    '/thanks': `Thank you · ${BRAND}`,
    '/access': `My books · ${BRAND}`,
  };
  if (fixed[path]) return fixed[path];
  if (legal[path]) return `${legal[path].eyebrow} · ${BRAND}`;
  const b = bookBySlug(bookSlug(path));
  return b ? `${b.title} · ${SERIES_NAME}` : null;
}

function pageFor(path: string) {
  if (path === '/') return <HomePage />;
  if (path === '/series') return <SeriesPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/checkout') return <CheckoutPage />;
  if (path === '/thanks') return <ThanksPage />;
  if (path === '/access') return <AccessPage />;
  if (legal[path]) return <LegalPage path={path} />;
  const b = bookBySlug(bookSlug(path));
  if (b) return <ProductPage book={b} />;
  return <NotFoundPage />;
}

export function App() {
  const path = usePathname();
  // O checkout é a página hospedada da 2thx (06): sem nav nem rodapé.
  const focus = path === '/checkout';

  useEffect(() => {
    const title = titleFor(path);
    document.title = title ?? `This window is dark · ${BRAND}`;
    // O status HTTP 404 real fica no nginx; aqui só evita indexar a página.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!title) {
      robots ??= Object.assign(document.createElement('meta'), { name: 'robots' });
      robots.content = 'noindex';
      document.head.append(robots);
    } else robots?.remove();
    // Âncora vinda de outra página (/series#whole-set, /#sample): rola até a seção depois que a página entra.
    if (window.location.hash) {
      const t = window.setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 320);
      return () => window.clearTimeout(t);
    }
  }, [path]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:font-semibold focus:text-on-primary"
      >
        {nav.skip}
      </a>
      {!focus && <Nav />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={path} variants={pageVariants} initial="hidden" animate="shown" exit="exit">
          {pageFor(path)}
          {!focus && <Footer />}
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
