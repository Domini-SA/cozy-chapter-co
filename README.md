# Cozy Chapter Co. — site (The Pennywick Mysteries)

Site de venda de **The Pennywick Mysteries** (cozychapterco.com): cinco mistérios aconchegantes em ebook (EPUB + PDF),
US$7 por volume ou US$25 pelos cinco. Direção visual **A — Janela Acesa** (aprovada em 2026-11-09 no 05/08): hora azul
chapada, uma fachada de chalé com a janela acesa em âmbar, uma lombada por volume em cor própria e a planta da fachada
em linha fina como mapa da série. Mesmo molde e stack do `ebook-studio-HQ` / `motor-page`. Fonte do design: `figma/`
(capa, 01–05, **06 Website Design**, 07 Development & Delivery, 08 Approval). O export não trouxe uma página 07 de
design system: os tokens vêm do 05 (direção A) e das telas do 06.

Copy do site em **en-US**, preço em USD, só cartão. Comentários de código em pt-BR.

## Rodar

```bash
npm install        # o .npmrc já liga legacy-peer-deps
npm run dev        # http://localhost:5218
npm run checkout   # endpoint de pagamento em :8787 (o Vite proxia /api/* para ele)
npm run build      # tsc + vite build → dist/  (npm run preview → :5219)
npm run lint && npm run typecheck && npm test
python scripts/make-sample.py   # regera a amostra de Book One em PDF e EPUB (precisa de fpdf2)
```

## Stack

React 19 · Vite 8 · TypeScript (strict) · Tailwind CSS v4 · **Framer Motion** (`motion/react`) · fontes self-hosted
(@fontsource: **Sansita Swashed** 800 nos títulos, **Literata** 400/600 e itálico no corpo e sinopses, **Inclusive
Sans** 400/600 na interface). Importar o CSS das fontes sem `.css` (`@fontsource/literata/latin-600`).

## Telas

| Rota                           | Tela do Figma (06)                    | Estados                                                                                                                                                                                                                                          |
| ------------------------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/`                            | Home desktop 1440 / mobile 390 / rolando | herói (maquete com a janela acesa, planta Lit=1) · Mill Lane (cinco casas, uma janela por volume) · primeira página de Book One sob a luz âmbar · para quem é (luz acesa / apagada) · preço (casa com os dois vidros) · FAQ (6). Mobile: fachada alta com janelas alternadas, barra fixa |
| `/series`                      | — (sitemap 04)                        | rua de Mill Lane como ordem de leitura + casa de preço em `#whole-set`                                                                                                                                                                           |
| `/books/<slug>` (5)            | — (sitemap 04, jornada 3)             | janela do volume acendendo, primeira linha, detalhes, compra, planta com a janela do volume e "next door"                                                                                                                                         |
| `/faq`                         | — (sitemap 04)                        | as seis perguntas da home                                                                                                                                                                                                                        |
| `/checkout`                    | Checkout 2thx — 7 estados             | inicial · processando · recusado (`?payment=declined`) · erro de rede ("Try again", "Already paid?") · sucesso = `/thanks`. `?product=<slug>` ou `?product=whole-set`                                                                            |
| `/thanks`                      | /thanks desktop e mobile              | `?ref=` → "The light’s on for you." + janela acesa + reenvio do e-mail · sem `ref` → "No order on this page."                                                                                                                                    |
| `/access`                      | /access + Biblioteca (preparando, pronta) | sem sessão (e-mail, link de 24 h) · link enviado · link expirado · biblioteca · preparando (`?files=preparing`, atualiza em 2 s) · download falhou (`?download=fail`) · vazia (`?token=empty`)                                               |
| `/refunds` `/privacy` `/terms` | sitemap 04                            | leitura longa na hora azul                                                                                                                                                                                                                       |
| qualquer outra                 | 404                                   | "This window is dark." com a janela 5 apagada, sugestão de endereço, `noindex`                                                                                                                                                                   |

URLs de demonstração: `/access?token=demo`, `?token=demo&product=whole-set`, `?files=preparing`, `?download=fail`,
`?token=expired`, `?token=empty`, `/thanks?ref=CC-DEMO`, `/checkout?product=whole-set&payment=declined`, `/sereis` (404
com sugestão).

## Onde mexer

- Texto: `src/shared/content.ts`. Volumes, sinopses, primeira linha e preços: `src/shared/catalog.ts`.
- Tokens: `src/styles.css` (`@theme` do 05; utilitários `display`, `title`, `label`, `text-link`).
- Assinaturas: `LitWindow` (janela de quatro vidros), `FacadePlan` (planta da fachada), `Cat`; maquete do herói em
  `src/features/home/sections/House.tsx` (vidros, lombadas, gato e xícara por cima da foto, nas coordenadas dela);
  rua em `MillLane.tsx`.

## Motion (05/06)

- Janela acende: troca seca de azul para âmbar em 120 ms com um tremor de luz de 2 frames, como interruptor, uma vez.
  No herói, logo depois do título; em Mill Lane, cada janela ao entrar na tela (no desktop em sequência, 220 ms entre
  casas); também a planta da fachada, os vidros-preço, a luz da amostra e o quadrado "luz acesa".
- Vapor da xícara: o 05 pede loop de 6 s. Pela regra do molde (nada em loop), o traço sobe uma vez e fica.
- Gato vira a cabeça uma vez quando o cursor (pointer fino) entra na janela e fica assim.
- Lombadas sobem 8 px no hover (200 ms); no herói cada lombada é um link para o volume.
- Entradas de seção sobem 16 px em 400 ms. A página da amostra assenta inclinada.
- Reduced-motion: todas as janelas já acesas, vapor desenhado, nenhum loop.

## Conteúdo fictício e provisório

- **Maquete da fachada PROVISÓRIA** (gerada por IA no Figma, 08): `public/img/house-provisional*.webp`, recortada da
  capa, com os vidros repintados de âmbar. Trocar por maquete fotografada ou material licenciado antes de publicar
  (as coordenadas da janela ficam em `House.tsx`).
- `FICTÍCIO` em `catalog.ts` / `content.ts`: sinopses longas, primeiras linhas, contagens de palavras, e-mail
  `hello@cozychapterco.com`, respostas do FAQ além da primeira e textos legais. Nome da série e da vila, títulos e
  sinopses curtas são propostas do 03 a confirmar (08).
- Amostra `public/samples/the-missing-spoon-sample.{pdf,epub}` gerada por script. Na biblioteca, os botões de download
  apontam para ela até o servidor entregar links assinados.
- Autoria fica fora do site até existir (08).

## Pagamento

Dominipay / Stripe Connect, copiado do gta-vi: `POST /api/checkout` com `{ product, ref }` (ref `CC-AAMM-NNNN`), preço
em `PRICES` de `server/checkout.mjs` (o teste `catalog.test.ts` confere com o catálogo). Testado contra API falsa
local: volume a US$7 com preço adulterado ignorado, série a US$25, `return_url` e `postback` certos, produto inválido
recusado, 503 sem credenciais.

## Diferenças conscientes em relação ao Figma

- O 07 fala em Astro e Cloudflare Pages; o site segue o molde React com nginx + endpoint Node.
- Checkout: os campos de cartão do 06 (estados 02 e 03) são da página hospedada da 2thx; aqui ficam o resumo e o Pay.
- Vapor da xícara sem loop (regra do molde).
- `/series`, `/books/<slug>` e `/faq` não têm tela no 06: usam os componentes da home.
- Nav não fixa (o 06 não desenha nav fixa); no mobile a barra de compra cumpre esse papel.
