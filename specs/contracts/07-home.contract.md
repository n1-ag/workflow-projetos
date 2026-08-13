# Contrato — Fase 07: Estrutura da Home

**Agente:** `homepage-planner` · **Saída:** `discovery/07-home.md` **e** `discovery/07b-mapa-origem.md`

## Entrada exigida
- `discovery/06-arquitetura.md` (estrutura da Home definida lá — detalhar, não contradizer)
- `discovery/01-briefing.md` e `discovery/05-personas.md`
- `discovery/03-benchmark.md` (exigido para o complemento 07b — o mapa de origem cita os
  concorrentes por nome)

## Objetivo
Detalhar completamente a Home, seção a seção, no nível que o gerador de wireframes precisa para
montar o HTML.

## Estrutura obrigatória — para CADA seção da Home
- **Nome** (canônico; ex.: Hero, Benefícios, Categorias…)
- **Objetivo**
- **Conteúdo** (texto/itens concretos, placeholders quando necessário)
- **CTA**
- **Componentes**
- **Prioridade** (Alta/Média/Baixa)
- **Hierarquia visual** (o que domina, o que é secundário — em termos de peso, não de cor)
- **Comportamento responsivo** (desktop → mobile)
- **Observações**

## Ordem das seções
Apresente as seções na ordem vertical da página (topo → rodapé), como um fluxo. Ex.:
Hero → Benefícios → Categorias → Produtos → Depoimentos → FAQ → CTA → Rodapé.

## Seção final obrigatória
- **Mapa de blocos para wireframe** — resumo ordenado (nome + tipo de bloco + prioridade) que a
  fase 08 converte diretamente em HTML.

## Complemento obrigatório — `discovery/07b-mapa-origem.md`
Mapa de origem de **cada** seção da Home (as mesmas do artefato principal, verbatim). Estrutura:
- Tabela `# | Seção | Origem | Por quê`, com a origem em 3 rótulos — **Benchmark** (padrão dos
  concorrentes da fase 03, citados por nome), **Indicação nossa** (persona/heurística/lacuna
  competitiva) e **Briefing/cliente** (`01 §X`). Rótulo dominante primeiro; pode haver mais de um.
- Tabela dos **elementos globais** (WhatsApp flutuante, Newsletter pop-up) com a mesma origem.
- **Leitura rápida** final: o que é puramente nosso, o que o benchmark validou, o que o cliente pediu.
- Não redefine a Home nem cria seções novas — só rastreia origem. Vira a página de portal `mapa-home`.

## Regras
- A ordem e as seções devem bater com a "Estrutura da Página: Home" da fase 06. Se divergir,
  justifique com origem (persona/heurística/benchmark).
- Sem cor/estética. Hierarquia é sobre peso/ordem/tamanho relativo, não sobre paleta.
- As seções listadas em `07b-mapa-origem.md` são **exatamente** as de `07-home.md` (sem sobra/falta).
