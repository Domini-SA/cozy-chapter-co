import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/*
 * Roteador mínimo (History API). O site tem poucas telas — home, checkout, /thanks, /access, legais e 404 —,
 * então não vale trazer uma biblioteca de rotas como no internet banking.
 */
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('popstate', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('popstate', cb);
  };
}

const current = () => window.location.pathname + window.location.search;

export function navigate(to: string, { replace = false } = {}) {
  if (to === current()) return;
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to);
  const hash = to.split('#')[1];
  if (!hash) window.scrollTo({ top: 0 });
  listeners.forEach((l) => l());
  // Âncora na mesma página (/series#whole-set já em /series): rola agora. Em outra página, o App rola depois da troca.
  if (hash) requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView());
}

export function useLocation() {
  const href = useSyncExternalStore(subscribe, current);
  const url = new URL(href, window.location.origin);
  return { path: url.pathname.replace(/\/+$/, '') || '/', search: url.searchParams, href };
}

export const usePathname = () => useLocation().path;

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Link interno: navega sem recarregar; âncoras (#) e links externos seguem o navegador. */
export function Link({ href, onClick, children, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // Arquivos (download) e nova aba ficam com o navegador.
    if (!href.startsWith('/') || href.startsWith('/#') || rest.download !== undefined || rest.target) return;
    e.preventDefault();
    navigate(href);
  };
  return (
    <a href={href} onClick={handle} {...rest}>
      {children}
    </a>
  );
}
