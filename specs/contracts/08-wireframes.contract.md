# Contrato — Fase 08: Wireframes HTML

**Agente:** `wireframe-generator`
**Saídas:** `discovery/08-wireframes.md` (spec) + `portal/wireframes/*.html` (artefatos)

## Entrada exigida
- `discovery/07-home.md` (mapa de blocos da Home)
- `discovery/06-arquitetura.md` (lista de wireframes a gerar + estrutura das demais páginas)

## Objetivo
Transformar a documentação em wireframes HTML navegáveis, monocromáticos de **alta fidelidade**
("cara de site real"), que representem toda a hierarquia da página — sem qualquer decisão estética
de marca.

## Nível de fidelidade (importante)
Não são rascunhos de caixa tracejada. São **mockups monocromáticos de média/alta fidelidade**, no
estilo de um kit de wireframe profissional (tipo Relume/Framer em preto e branco):
- **Conteúdo real representativo** (títulos, textos, rótulos de botão, perguntas de FAQ escritos),
  não barras cinza genéricas. Onde o dado do cliente ainda não existe, use placeholder textual
  claro (ex.: "R$ 000,00", "Faixa a definir").
- Componentes com aparência de site: header/nav, hero com headline grande, grade de features com
  ícones, cards de produto (imagem, preço, estrelas, botão), depoimentos com estrelas + avatar,
  FAQ em acordeão com "+", footer multi-coluna, placeholders de imagem com ícone (não texto "IMG").
- Tipografia com hierarquia real (H1/H2/H3), espaçamento generoso, seções bem separadas.
- Continua **monocromático**: preto/branco/tons de cinza apenas. É fidelidade de *estrutura*, não
  de identidade visual.

## Saída 1 — `discovery/08-wireframes.md`
- Lista de wireframes gerados (arquivo → página → status).
- Para cada wireframe: resumo dos blocos representados e a origem (fase 07/06).

## Saída 2 — arquivos `portal/wireframes/<pagina>.html`
Um HTML por página listada em "Lista de wireframes a gerar" (fase 06). No mínimo: `home.html`.
Cada arquivo:
- Referencia `../assets/wireframe.css` (design system monocromático compartilhado).
- Usa as classes do kit de alta fidelidade: `.wf-toolbar` (nav entre wireframes),
  `.wf-section`/`.wf-container`, `.wf-nav`/`.wf-logo`, `.wf-h1/2/3`/`.wf-eyebrow`/`.wf-lead`,
  `.wf-btn`/`.wf-btn--outline`, `.wf-split`, `.wf-features`/`.wf-feature`/`.wf-icon`,
  `.wf-cards--2/3/4`/`.wf-card`, `.wf-product`/`.wf-ribbon`/`.wf-stars`,
  `.wf-quote`/`.wf-person`/`.wf-avatar`, `.wf-accordion`/`.wf-acc` (com
  `<details><summary class="wf-acc__q">`), `.wf-img` (placeholder com ícone), `.wf-table`,
  `.wf-stats`, `.wf-footer`, `.wf-fab`. Anote o tipo de bloco com um `.wf-tag` discreto.
- Prefira **conteúdo textual real representativo** a barras cinza. Placeholders só onde o dado do
  cliente ainda não existe (ex.: "R$ 000,00", "Faixa a definir").
- Tem `.wf-toolbar` no topo (voltar ao portal + link para cada wireframe; `aria-current` no atual).
- É responsivo (o CSS já colapsa grids/splits em mobile).

## Regras (proibições)
- **Proibido:** paleta de cores de marca, branding, identidade visual, fotos/imagens reais, ícones e
  logotipos de marca (use `.wf-logo` textual).
- **Permitido:** preto/branco/tons de cinza, tipografia do sistema, componentes de alta fidelidade
  do kit, placeholders com ícone, conteúdo textual real representativo.
- O wireframe representa **estrutura, hierarquia e comportamento** com fidelidade de mockup — não a
  identidade visual final (que virá na fase de UI, fora deste workflow).
