import { readFileSync } from 'node:fs';

import { BOOKS, perBook, productBySlug, SERIES, seriesSaving } from './catalog';

describe('catálogo', () => {
  it('tem cinco volumes a US$7 e a série a US$25, US$5 por livro (01)', () => {
    expect(BOOKS.map((b) => b.n)).toEqual([1, 2, 3, 4, 5]);
    expect(BOOKS.every((b) => b.price === 7)).toBe(true);
    expect(perBook()).toBe(5);
    expect(seriesSaving()).toBe(10);
  });

  it('acha volume ou série pelo slug e recusa o resto', () => {
    expect(productBySlug('the-stopped-clock')?.price).toBe(7);
    expect(productBySlug(SERIES.slug)?.books).toHaveLength(5);
    expect(productBySlug('toString')).toBeUndefined();
    expect(productBySlug(null)).toBeUndefined();
  });

  it('tem os mesmos preços que o servidor de checkout (PRICES)', () => {
    const src = readFileSync(new URL('../../server/checkout.mjs', import.meta.url), 'utf8');
    const block = /const PRICES = \{([\s\S]*?)\};/.exec(src)?.[1] ?? '';
    const server = Object.fromEntries([...block.matchAll(/'?([a-z-]+)'?:\s*(\d+)/g)].map((m) => [m[1], Number(m[2])]));
    const site = Object.fromEntries([...BOOKS.map((b) => [b.slug, b.price]), [SERIES.slug, SERIES.price]]);
    expect(server).toEqual(site);
  });
});
