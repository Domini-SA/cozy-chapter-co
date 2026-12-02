import { motion, useReducedMotion } from 'motion/react';

import { BOOK_ONE, SERIES } from '@/shared/catalog';
import catPhoto from '@/assets/photos/cat-on-windowsill.jpg';
import teaPhoto from '@/assets/photos/hand-with-tea-at-dusk.jpg';
import trayPhoto from '@/assets/photos/tea-tray-in-bed.jpg';
import teacupPhoto from '@/assets/photos/teacup-and-old-books.jpg';
import { ctaLabel, faq, lane, photos, price, sample, who } from '@/shared/content';
import { ButtonLink, Cat, cn, Eyebrow, FacadePlan, FaqList, Lines, Reveal, Section } from '@/shared/design-system';
import { duration, easing, lightVariants } from '@/shared/motion/tokens';

import { MillLane } from './MillLane';

const buyOne = `/checkout?product=${BOOK_ONE.slug}`;
const buyAll = `/checkout?product=${SERIES.slug}`;

/** Rua de Mill Lane na home (06, seção 2). */
export function Series() {
  return (
    <Section id="series" labelledBy="series-title" className="bg-bg-deep" inner="pb-10 md:pb-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[46rem]">
          <Reveal as="div">
            <Eyebrow className="lg:hidden">{lane.eyebrow}</Eyebrow>
            <h2 id="series-title" className="mt-3 display text-h2 lg:mt-0">
              {lane.title}
            </h2>
          </Reveal>
          <Reveal as="p" i={1} className="mt-4 max-w-[36rem] font-serif text-body-l max-lg:hidden">
            {lane.intro}
          </Reveal>
          <Reveal as="p" i={1} className="mt-4 font-serif text-body-l lg:hidden">
            {lane.introMobile}
          </Reveal>
        </div>
        <p className="pb-10 text-ui text-text-soft italic max-lg:hidden">{lane.caption}</p>
      </div>
      <div className="mt-10 lg:mt-12">
        <MillLane />
      </div>
      <p className="mt-6 text-small text-text-soft">
        <span className="max-lg:hidden">{lane.format}</span>
        <span className="lg:hidden">{lane.formatMobile}</span>
      </p>
    </Section>
  );
}

/*
 * Amostra (06, seção 3): a primeira página de Book One sob a luz âmbar, num bloco torto como luz que cai de uma
 * janela. O âmbar acende ao entrar na tela e a página assenta inclinada.
 */
export function Sample() {
  const reduce = useReducedMotion();
  return (
    <Section id="sample" labelledBy="sample-title" className="overflow-hidden bg-bg">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
        <Reveal as="div" className="lg:col-start-2 lg:row-start-1 lg:self-end">
          <Eyebrow>{sample.eyebrow}</Eyebrow>
          <h2 id="sample-title" className="mt-3 display text-h2">
            <Lines lines={sample.title} />
          </h2>
          <p className="mt-6 max-w-[27rem] font-serif text-body-l text-text-soft max-md:hidden">{sample.body}</p>
        </Reveal>

        <figure className="relative -mx-6 px-6 py-10 md:mx-0 md:px-[8%] md:py-[8%] lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-primary [clip-path:polygon(0_9%,100%_0,100%_92%,0_100%)] md:[clip-path:polygon(5%_7%,92%_0,100%_88%,0_100%)]"
            variants={lightVariants}
            custom={0.1}
            initial={reduce ? false : 'off'}
            whileInView="on"
            viewport={{ once: true, amount: 0.4 }}
          />
          <motion.article
            aria-labelledby="sample-page-title"
            className="relative bg-surface px-6 py-8 text-ink md:px-12 md:py-14"
            initial={reduce ? false : { y: 16, rotate: 0, opacity: 0 }}
            whileInView={{ y: 0, rotate: -1.5, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: duration.enter, ease: easing.standard, delay: 0.3 }}
            style={reduce ? { rotate: -1.5 } : undefined}
          >
            <p className="label">{sample.page.kicker}</p>
            <h3 id="sample-page-title" className="mt-3 title text-[1.625rem] leading-tight">
              {sample.page.title}
            </h3>
            {sample.page.paras.map((p) => (
              <p key={p.slice(0, 16)} className="mt-5 font-serif text-[1.125rem] leading-[1.8] md:text-[1.1875rem]">
                {p}
              </p>
            ))}
            <p className="mt-6 text-label">{sample.page.folio}</p>
          </motion.article>
        </figure>

        <Reveal as="div" i={1} className="lg:col-start-2 lg:row-start-2">
          <ButtonLink href={buyOne} className="max-md:w-full">
            {ctaLabel}
          </ButtonLink>
          <p className="mt-6 max-w-[27rem] text-small text-text-soft italic max-md:hidden">{sample.note}</p>
          <p className="mt-4 text-small text-text-soft md:hidden">{sample.bodyMobile}</p>
          <img
            src={catPhoto}
            alt={photos.cat}
            width={1024}
            height={683}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[3/2] w-full max-w-[27rem] object-cover object-[60%_50%]"
          />
        </Reveal>
      </div>
    </Section>
  );
}

/*
 * Para quem é (06, seção 4): luz acesa / luz apagada, sem caixas. O quadrado âmbar acende ao entrar na tela.
 */
export function Who() {
  const reduce = useReducedMotion();
  return (
    <Section id="who" labelledBy="who-title" className="bg-bg-ink" inner="md:py-28">
      <Reveal as="div" className="flex flex-col items-center text-center">
        <Cat className="w-12 text-cat md:w-16" tailClass="text-ink" />
        <h2 id="who-title" className="mt-10 display text-h2">
          {who.title}
        </h2>
      </Reveal>
      <Reveal as="figure" i={1} className="mx-auto mt-12 max-w-[60rem] md:mt-16">
        <img
          src={trayPhoto}
          alt={photos.tray}
          width={1024}
          height={805}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full object-cover object-[55%_60%] md:aspect-[21/9]"
        />
      </Reveal>
      <div className="mx-auto mt-12 grid max-w-[60rem] gap-12 md:mt-16 md:grid-cols-2 md:gap-20">
        <Reveal as="div" i={1}>
          <span aria-hidden className="block size-7 bg-bg-deep">
            <motion.span
              className="block size-full bg-primary"
              variants={lightVariants}
              custom={0.35}
              initial={reduce ? false : 'off'}
              whileInView="on"
              viewport={{ once: true }}
            />
          </span>
          <h3 className="mt-4 title text-[1.3125rem]">{who.yes.title}</h3>
          <p className="mt-3 font-serif text-body-m max-md:hidden">{who.yes.body}</p>
          <p className="mt-3 font-serif text-body-m md:hidden">{who.yes.bodyMobile}</p>
        </Reveal>
        <Reveal as="div" i={2} className="md:mt-10">
          <span aria-hidden className="block size-7 border-2 border-line" />
          <h3 className="mt-4 title text-[1.3125rem]">{who.no.title}</h3>
          <p className="mt-3 font-serif text-body-m text-text-soft max-md:hidden">{who.no.body}</p>
          <p className="mt-3 font-serif text-body-m text-text-soft md:hidden">{who.no.bodyMobile}</p>
        </Reveal>
      </div>
    </Section>
  );
}

/** Vidro-preço (06): moldura em tinta, vidro âmbar (Book One) ou céu (os cinco), preço em Sansita. */
function PriceGlass({
  amount,
  label,
  tone,
  delay,
  className,
}: {
  amount: string;
  label: string;
  tone: 'amber' | 'sky';
  delay: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className={cn('relative bg-ink p-2.5', className)}>
      <div className="relative bg-bg-ink">
        <motion.div
          aria-hidden
          className={cn('absolute inset-0', tone === 'amber' ? 'bg-primary' : 'bg-vol-1')}
          variants={lightVariants}
          custom={delay}
          initial={reduce ? false : 'off'}
          whileInView="on"
          viewport={{ once: true, amount: 0.6 }}
        />
        <p className="relative px-5 py-5 text-ink md:px-7 md:py-7">
          <span className="block display text-price">{amount}</span>
          <span className="mt-2 block label tracking-[0.12em] whitespace-nowrap">{label}</span>
        </p>
      </div>
    </div>
  );
}

/*
 * Preço (06, seção 5): uma casa em traço com os dois vidros-preço. Book One em âmbar, os cinco em céu, com a planta
 * da fachada toda acesa. Mobile: um vidro sob o outro, em tamanhos e cores diferentes.
 */
export function PriceHouse({ id }: { id?: string }) {
  return (
    <div id={id} className="relative">
      <svg
        aria-hidden
        viewBox="0 0 100 20"
        preserveAspectRatio="none"
        className="-mx-4 block h-14 w-[calc(100%+2rem)] overflow-visible text-line md:-mx-7 md:h-24 md:w-[calc(100%+3.5rem)]"
      >
        <path
          d="M0 20 50 0l50 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="-mt-px border-x border-b border-line px-5 pt-6 pb-8 md:px-14 md:pt-8 md:pb-10">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div className="md:pt-12">
            <PriceGlass amount={price.one.amount} label={price.one.label} tone="amber" delay={0.15} className="w-fit" />
            <p className="mt-6 max-w-[16rem] text-small text-text-soft">{price.one.body}</p>
            <ButtonLink href={buyOne} className="mt-5 max-md:w-full">
              {ctaLabel}
            </ButtonLink>
          </div>
          <div>
            <PriceGlass amount={price.all.amount} label={price.all.label} tone="sky" delay={0.4} className="w-fit" />
            <div className="mt-6 flex items-center gap-5">
              <FacadePlan lit={5} scroll className="w-24 shrink-0 md:w-28" />
              <p className="text-small text-text-soft">{price.all.body}</p>
            </div>
            <ButtonLink href={buyAll} variant="outline" className="mt-5 max-md:w-full">
              {price.all.cta}
            </ButtonLink>
          </div>
        </div>
        <p className="mt-10 text-small text-text-soft max-md:hidden">{price.note}</p>
      </div>
    </div>
  );
}

export function Price() {
  return (
    <Section id="price" labelledBy="price-title" className="bg-bg">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-20">
        <div className="flex flex-col">
          <Reveal as="div">
            <Eyebrow>{price.eyebrow}</Eyebrow>
            <h2 id="price-title" className="mt-3 display text-h2">
              {price.title}
            </h2>
            <p className="mt-6 max-w-[28rem] font-serif text-body-l max-md:hidden">{price.body}</p>
            <p className="mt-5 font-serif text-body-l md:hidden">{price.bodyMobile}</p>
            <img
              src={teaPhoto}
              alt={photos.tea}
              width={1024}
              height={683}
              loading="lazy"
              decoding="async"
              className="mt-10 aspect-[3/2] w-full max-w-[28rem] object-cover object-[35%_50%] max-lg:hidden"
            />
          </Reveal>
          <Reveal as="div" i={1} className="mt-12 max-lg:order-last lg:mt-16">
            <h3 className="title text-[1.625rem]">{price.refundTitle}</h3>
            <p className="mt-3 max-w-[28rem] font-serif text-body-m text-text-soft max-md:hidden">{price.refundBody}</p>
            <p className="mt-3 font-serif text-body-m text-text-soft md:hidden">{price.refundBodyMobile}</p>
            <p className="mt-3 text-small text-text-soft md:hidden">{price.noteMobile}</p>
          </Reveal>
        </div>
        <Reveal as="div" i={1}>
          <PriceHouse />
        </Reveal>
      </div>
    </Section>
  );
}

/** FAQ (06, seção 6): seis perguntas, a primeira aberta. */
export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-title" className="bg-bg-deep">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal as="div">
          <h2 id="faq-title" className="display text-h2">
            {faq.title}
          </h2>
          <p className="mt-10 max-w-[24rem] font-serif text-body-m text-text-soft max-lg:hidden">{faq.aside}</p>
          <img
            src={teacupPhoto}
            alt={photos.teacup}
            width={1024}
            height={656}
            loading="lazy"
            decoding="async"
            className="mt-10 aspect-[4/3] w-full max-w-[24rem] object-cover object-[40%_50%] max-lg:hidden"
          />
        </Reveal>
        <Reveal as="div" i={1}>
          <FaqList items={faq.items} />
          <p className="mt-8 text-small text-text-soft lg:hidden">{faq.asideShort}</p>
        </Reveal>
      </div>
    </Section>
  );
}
