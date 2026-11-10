import { faq } from '@/shared/content';
import { FaqList, ShortPage } from '@/shared/design-system';

/** /faq (04: formatos, leitura, reembolso): as mesmas perguntas da home, numa página própria. */
export function FaqPage() {
  return (
    <ShortPage className="grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-20">
      <ShortPage.Item>
        <h1 className="display text-h2">{faq.title}</h1>
        <p className="mt-8 max-w-[24rem] font-serif text-body-m text-text-soft">{faq.aside}</p>
      </ShortPage.Item>
      <ShortPage.Item>
        <FaqList items={faq.items} />
      </ShortPage.Item>
    </ShortPage>
  );
}
