import { distance, nearest } from './nearest';

const KNOWN = ['/', '/series', '/access', '/checkout', '/refunds', '/books/the-stopped-clock'];

describe('endereço mais próximo do 404', () => {
  it('mede a distância de edição', () => {
    expect(distance('sereis', 'series')).toBe(2);
    expect(distance('', 'abc')).toBe(3);
  });

  it('sugere o endereço com erro de digitação', () => {
    expect(nearest('/books/the-stoped-clock', KNOWN)).toBe('/books/the-stopped-clock');
    expect(nearest('/sereis', KNOWN)).toBe('/series');
    expect(nearest('/Acess/', KNOWN)).toBe('/access');
  });

  it('não inventa sugestão para endereço sem parecido', () => {
    expect(nearest('/wp-admin/login.php', KNOWN)).toBeNull();
    expect(nearest('/xyz', KNOWN)).toBeNull();
  });
});
