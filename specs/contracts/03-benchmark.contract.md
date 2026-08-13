# Contrato — Fase 03: Benchmark de Concorrentes

**Agente:** `benchmark-analyst` · **Saída:** `discovery/03-benchmark.md` + prints em
`portal/assets/benchmark/`

## Entrada exigida
- `discovery/01-briefing.md` (lista de concorrentes diretos/indiretos)
- `discovery/02-research.md`

## Objetivo
Analisar concorrentes reais **página a página, dobra a dobra**, extraindo padrões de conteúdo e
componentes que informem a arquitetura e a home. O entregável é um **relatório com evidência
visual**: toda afirmação sobre um concorrente tem um print que a comprova.

## Evidência visual (obrigatória)

Prints são **captura real**, feita com o script do repositório — nunca descrição de memória, nunca
imagem de terceiros:

```bash
node scripts/capturar-prints.mjs --alvos discovery/.alvos-benchmark.json
```

- **Viewports:** desktop **1440×900** e mobile **390×844** (padrão do script). Toda página
  analisada tem os dois.
- **Por página:** 1 print de página inteira por viewport + a **1ª dobra** isolada no desktop
  (`--dobras N` captura N dobras quando a análise exigir mais).
- **Destino:** `portal/assets/benchmark/<slug-concorrente>/<slug-pagina>-<viewport>-<tipo>.jpg`.
- **Relatório da captura:** `discovery/.prints-benchmark.json` — é a fonte da verdade sobre o que
  foi capturado (HTTP, bloqueio, truncamento). O documento só cita imagens que existem nele.
- **Referência no Markdown:** caminho a partir da raiz do repositório —
  `![Insider — Categoria (desktop 1440px)](portal/assets/benchmark/insider/categoria-desktop-completo.jpg)`.
  O `documentation-builder` reescreve esse caminho para o portal.

### Honestidade da captura (princípio 10)
O relatório da captura marca `status`. Cada caso tem tratamento obrigatório no documento:

| Situação | `status` | O que fazer no documento |
|---|---|---|
| Capturou normalmente | `ok` | Análise dobra a dobra normal. |
| WAF/captcha barrou o acesso (403, "Access Denied") | `bloqueado` | Registrar como **achado de mercado**, com o print da barreira. Não analisar dobras — não há o que analisar. |
| URL respondeu 4xx/5xx | `ok` + `http` ≥ 400 | Declarar explicitamente que a URL testada retornou o erro e o que o print realmente mostra. |
| Página altíssima (truncada em 20000px) | `truncado: true` | Avisar na legenda que o print cobre só o topo da página. |

**Nunca** descreva uma dobra que você não viu no print. Sem print, a afirmação não entra.

## Escopo por concorrente
Selecione de 3 a 6 concorrentes (diretos priorizados). Para cada um, analise as páginas existentes:
- Home
- Categoria
- Produto
- Institucional
- Checkout (quando acessível)

> Se o briefing delimita um escopo menor (ex.: só header, categoria e autor de um blog), respeite-o:
> analise **as páginas que importam para o projeto**, não a lista inteira por obrigação.

## Seções obrigatórias da saída

1. **Frontmatter** conforme `structure.md`.
2. **Método** — como foi capturado (ferramenta), viewports, escopo analisado e quantas referências
   entraram (incluindo as que viraram achado por bloqueio). Vem logo após o título.
3. **Contexto** — por que este benchmark existe (ligado ao objetivo do briefing) + tabela das
   referências: `Referência | Tipo (concorrente direto / indireto / referência do cliente) | Por que entrou`.
4. **Uma seção por página de cada concorrente**, contendo:
   - Título `<Concorrente> — <Página>` + a URL analisada.
   - **Prints** — desktop e mobile lado a lado, com legenda contendo a URL e o viewport.
   - **Dobras** — 1ª, 2ª, 3ª… Para cada dobra: **Objetivo**, **Conteúdo**, **CTA**,
     **Componentes**, **Tipo de bloco** (Hero, Banner, Carrossel, Cards, FAQ, Produtos,
     Depoimentos, Texto, Imagem, Vídeo…).
   - **Veredito em 3 colunas:** *Pontos positivos* · *Pontos de atenção* · *Oportunidade para o
     cliente*. Quando houver, acrescente *Diferenciais* do concorrente.
5. **Síntese de Padrões** — tabela `Padrão recorrente | Onde aparece | Recomendação`, com a
   recomendação em **ADOTAR**, **ADOTAR E MELHORAR** ou **EVITAR**. Alimenta diretamente a fase 06
   (arquitetura) e 07 (home).
6. **Fontes** — URL de cada página analisada, com o status da captura (ok / HTTP 404 / bloqueado).

## Regras
- Prints **antes** da análise: capture, olhe a imagem, depois escreva. A ordem inversa produz
  invenção.
- Cite a URL de cada página analisada. Se um concorrente não tem presença online, isso é um achado.
- Não avaliar heurísticas de Nielsen aqui (é a fase 04). Foque em conteúdo/estrutura/componentes.
- Nada de estética (princípio 5): descreva estrutura e componentes, não gosto visual.
- Português do Brasil.
