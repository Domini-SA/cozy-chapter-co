import { motion } from 'motion/react';

import { BOOK_ONE, SERIES } from '@/shared/catalog';
import { allFiveLabel, ctaLabel, hero } from '@/shared/content';
import { ButtonLink, container, FacadePlan, TextLink } from '@/shared/design-system';
import { cascade, cascadeItem } from '@/shared/motion/tokens';

import { House } from './House';

/*
 * Herói (05/06): o título inteiro sobre o céu azul, a fachada logo abaixo (a cumeeira começa 26 px abaixo da linha
 * de base) com a janela acesa no centro óptico da dobra. Desktop: texto e CTA à esquerda, planta da fachada à
 * direita (Lit = 1). Mobile: título em duas linhas, maquete cortada nas laterais e CTA à vista no primeiro viewport.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-bg">
      <motion.div className={container} variants={cascade} initial="hidden" animate="shown">
        <motion.h1
          id="hero-title"
          variants={cascadeItem}
          className="pt-6 text-center display text-hero md:pt-8 md:whitespace-nowrap"
        >
          {hero.title.join(' ')} <span className="text-primary">{hero.accent}</span>
        </motion.h1>

        <div className="mt-[1.625rem] grid grid-cols-[minmax(0,1fr)] items-end md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-6">
          <House className="relative left-1/2 w-[min(135vw,calc((100svh-23.5rem)*1.198))] max-w-none -translate-x-1/2 md:left-0 md:col-start-2 md:row-start-1 md:w-[min(46rem,48vw,calc((100svh-16rem)*1.198))] md:translate-x-0" />

          <motion.div variants={cascadeItem} className="pt-5 pb-8 md:col-start-1 md:row-start-1 md:pt-0 md:pb-12">
            <p className="font-serif text-body-l max-md:hidden md:max-w-[16rem]">{hero.intro}</p>
            <p className="font-serif text-body-l md:hidden">{hero.introMobile}</p>
            <ButtonLink
              id="hero-cta"
              href={`/checkout?product=${BOOK_ONE.slug}`}
              className="mt-4 w-full md:mt-8 md:w-auto"
            >
              {ctaLabel}
            </ButtonLink>
            <TextLink
              href={`/checkout?product=${SERIES.slug}`}
              className="mt-2 flex justify-center text-text-soft md:mt-4 md:inline-flex"
            >
              {allFiveLabel}
            </TextLink>
          </motion.div>

          <motion.figure
            variants={cascadeItem}
            className="pb-12 max-md:hidden md:col-start-3 md:row-start-1 md:justify-self-end"
          >
            <FacadePlan lit={1} className="w-[clamp(10rem,17vw,15.75rem)]" />
            <figcaption className="mt-5 text-ui text-text-soft italic">{hero.planCaption}</figcaption>
          </motion.figure>
        </div>
      </motion.div>
    </section>
  );
}
