import { BOOKS, bookPath } from '@/shared/catalog';
import { BRAND, footer } from '@/shared/content';
import { container, FacadePlan } from '@/shared/design-system';
import { Link } from '@/shared/router';

/*
 * Rodapé (06): a rua apagada. Marca, "Every window is out on Mill Lane. Good night.", a planta da fachada sem
 * nenhuma janela acesa, a série e a ajuda.
 */
export function Footer() {
  return (
    <footer className="bg-bg-ink">
      <div className={`${container} pt-16 pb-8 md:pt-20`}>
        <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-20">
          <div>
            <p className="display text-logo">{BRAND}</p>
            <p className="mt-3 text-ui text-text-soft italic">{footer.tagline}</p>
            <FacadePlan lit={0} className="mt-6 w-36 md:w-44" />
          </div>
          <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-8 md:contents">
            <nav aria-labelledby="footer-series">
              <h2 id="footer-series" className="label text-text-soft">
                {footer.seriesTitle}
              </h2>
              <ul className="mt-2">
                {BOOKS.map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={bookPath(b)}
                      className="inline-flex min-h-11 items-center text-ui hover:underline md:min-h-[2.125rem]"
                    >
                      {b.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-labelledby="footer-help">
              <h2 id="footer-help" className="label text-text-soft">
                {footer.helpTitle}
              </h2>
              <ul className="mt-2">
                {footer.help.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-flex min-h-11 items-center text-ui hover:underline md:min-h-[2.125rem]"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="mt-2 flex flex-col gap-2 border-t border-rule pt-3 text-small text-text-soft md:flex-row md:justify-between">
          <p>{footer.bottom}</p>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
