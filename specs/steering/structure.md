# Steering — Estrutura, Nomes e Estado

> Convenções de onde cada coisa mora, como se chama e como o estado é versionado.

## Diretórios por projeto (runtime)

```
briefing/briefing.md        # INPUT — preenchido pelo time (modelo em briefing.exemplo.md)
discovery/                  # OUTPUT interno estruturado (consumido pelos agentes)
  01-briefing.md            # Agente briefing-analyzer
  02-research.md            # Agente market-research
  03-benchmark.md           # Agente benchmark-analyst
  04-heuristicas.md         # Agente heuristic-reviewer
  05-personas.md            # Agente persona-builder
  06-arquitetura.md         # Agente information-architect
  07-home.md                # Agente homepage-planner
  07b-mapa-origem.md        # Agente homepage-planner (complemento: origem das seções da Home)
  08-wireframes.md          # Agente wireframe-generator (spec dos wireframes)
  manifest.json             # ESTADO do workflow (ver manifest.contract.md)
  .alvos-benchmark.json     # INPUT da captura de prints (escrito pelo benchmark-analyst)
  .prints-benchmark.json    # relatório da captura (escrito por scripts/capturar-prints.mjs)
portal/                     # OUTPUT cliente (deployável em VPS)
  index.html                # Portal Publisher
  assets/                   # copiado de templates/portal/assets
    benchmark/<concorrente>/  # prints da Fase 03 (NUNCA apagar ao recopiar os assets)
  briefing/ research/ benchmark/ heuristicas/ personas/ arquitetura/ home/
                            #   cada um com index.html (Documentation Builder)
  mapa-home/index.html      # Documentation Builder (complemento de 07b-mapa-origem.md)
  wireframes/*.html         # Wireframe Generator (HTML monocromático navegável)
```

## Complementos (artefatos não numerados)

Além das 8 fases numeradas, o workflow pode gerar **complementos** — artefatos de apoio ligados a
uma fase, com sufixo de letra (`NNb-slug.md`). Seguem o mesmo frontmatter e viram páginas do portal
no grupo **"Complementos"** (fora da trilha 01→08, mas listadas na sidebar após ela). Complemento
vigente:

| Artefato discovery | Fase-mãe | Slug do portal | Agente | O que é |
|--------------------|:--------:|----------------|--------|---------|
| `07b-mapa-origem.md` | 07 | `mapa-home` | homepage-planner | Mapa de origem (Benchmark / Indicação nossa / Briefing) de cada seção da Home. |

## Ferramentas do repositório (versionadas)

```
scripts/capturar-prints.mjs   # captura os prints do benchmark (Playwright + Chromium)
templates/portal/             # template + assets do portal (fonte da aparência)
specs/                        # steering + contratos (fonte da verdade do comportamento)
```

## Prints do benchmark

- Arquivo: `portal/assets/benchmark/<slug-concorrente>/<slug-pagina>-<viewport>-<tipo>.jpg`
  (`<viewport>` = `desktop|mobile`; `<tipo>` = `completo|dobra1|dobra2…`).
- No Markdown de `discovery/`, referencie a partir da **raiz do repositório**
  (`portal/assets/benchmark/…`); o `documentation-builder` reescreve `portal/` → `../` ao gerar a
  página do portal.
- O `<slug-concorrente>` definido aqui é o mesmo nome usado nas fases seguintes (princípio 8).

## Regras de nomes

- Artefatos de `discovery/` seguem `NN-slug.md` com o `NN` fixo da tabela acima. **Não renomeie.**
- Slugs de páginas do portal em minúsculas, sem acento (`heuristicas`, `arquitetura`).
- Nomes de páginas/seções/personas/concorrentes são definidos **uma vez** (na fase que os cria) e
  reusados verbatim por todos os agentes seguintes.

## Estado e versionamento (`discovery/manifest.json`)

- Fonte única de verdade sobre o progresso. O orquestrador (comandos) lê e atualiza.
- Cada fase registra: `status` (`pendente|concluida|desatualizada`), `versao`, `atualizado_em`,
  `artefato`, e `origem_rastreabilidade` (lista de decisões→fonte).
- **Idempotência:** refazer a fase N sobrescreve `discovery/0N-*.md`, incrementa a versão e marca
  as fases dependentes como `desatualizada` (precisam ser reprocessadas).
- Datas em ISO `YYYY-MM-DD`. Nunca invente data — use a data corrente informada pelo ambiente.

## Metadados do projeto (cabeçalho de todo artefato)

Todo `discovery/0N-*.md` começa com um bloco de frontmatter:

```yaml
---
projeto: <nome>
cliente: <nome>
fase: <NN — Nome da Fase>
versao: 1
atualizado_em: YYYY-MM-DD
entradas: [briefing/briefing.md, discovery/0X-....md, ...]
---
```

O `documentation-builder` usa esse frontmatter para preencher header, status e etapa no portal.
