import { MillLane } from '@/features/home/sections/MillLane';
import { PriceHouse } from '@/features/home/sections/Sections';
import { BOOK_ONE, SERIES } from '@/shared/catalog';
import { allFiveLabel, ctaLabel, lane, price, seriesPage } from '@/shared/content';
import { ButtonLink, container, Eyebrow, FacadePlan, Reveal, Section, TextLink } from '@/shared/design-system';

/*
 * /series (04: "A série inteira e a ordem de leitura"). O 06 não desenha esta tela: ela junta a rua de Mill Lane
 * (ordem de leitura) e a casa de preço com a série inteira (#whole-set), nos mesmos componentes da home.
 */
export function SeriesPage() {
  return (
    <main id="content">
      <section aria-labelledby="series-page-title" className="bg-bg">
        <div
          className={`${container} grid gap-10 pt-10 pb-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:pt-16 md:pb-20`}
        >
          <Reveal as="div">
            <Eyebrow>{seriesPage.eyebrow}</Eyebrow>
            <h1 id="series-page-title" className="mt-3 display text-hero leading-none">
              {seriesPage.title}
            </h1>
            <p className="mt-6 max-w-[38rem] font-serif text-body-l">{seriesPage.intro}</p>
            <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
              <ButtonLink href={`/checkout?product=${BOOK_ONE.slug}`}>{ctaLabel}</ButtonLink>
              <TextLink href="/series#whole-set" className="text-text-soft max-sm:justify-center">
                {allFiveLabel}
              </TextLink>
            </div>
          </Reveal>
          <Reveal as="div" i={1} className="max-md:hidden">
            <FacadePlan lit={5} scroll className="w-56" />
          </Reveal>
        </div>
      </section>

      <Section labelledBy="order-title" className="bg-bg-deep" inner="pb-10 md:pb-14">
        <div className="flex items-end justify-between gap-6">
          <h2 id="order-title" className="display text-h2">
            {seriesPage.orderTitle}
          </h2>
          <p className="text-ui text-text-soft italic max-lg:hidden">{lane.caption}</p>
        </div>
        <div className="mt-10">
          <MillLane />
        </div>
        <p className="mt-6 text-small text-text-soft">{lane.format}</p>
      </Section>

      <Section id="whole-set" labelledBy="set-title" className="bg-bg">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-20">
          <Reveal as="div">
            <Eyebrow>{seriesPage.setEyebrow}</Eyebrow>
            <h2 id="set-title" className="mt-3 display text-h2">
              {seriesPage.setTitle}
            </h2>
            <p className="mt-6 max-w-[28rem] font-serif text-body-l">{seriesPage.setBody}</p>
            <ButtonLink href={`/checkout?product=${SERIES.slug}`} className="mt-8 max-md:w-full">
              {price.all.cta}
            </ButtonLink>
          </Reveal>
          <Reveal as="div" i={1}>
            <PriceHouse />
          </Reveal>
        </div>
      </Section>
    </main>
  );
}
