import { StickyBuyBar } from '@/shell/StickyBuyBar';

import { Hero } from './sections/Hero';
import { Faq, Price, Sample, Series, Who } from './sections/Sections';

// Ordem do 06: herói · Mill Lane · amostra · para quem é · preço · FAQ. Sem depoimentos, logos ou números inventados.
export function HomePage() {
  return (
    <>
      <main id="content" className="max-md:pb-[4.8125rem]">
        <Hero />
        <Series />
        <Sample />
        <Who />
        <Price />
        <Faq />
      </main>
      <StickyBuyBar />
    </>
  );
}
