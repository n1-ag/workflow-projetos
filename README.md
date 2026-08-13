# Boilerplate — Workflow de UX Discovery (Claude Code)

Transforma um **briefing** em documentação completa de UX (Discovery, Research, Benchmark,
Heurísticas, Personas, Arquitetura da Informação, Home e Wireframes) + um **Portal de Documentação
HTML estático**, navegável e pronto para publicar em VPS para validação do cliente.

Baseado em **agentes especializados de responsabilidade única** coordenados por um **orquestrador**
(slash command), seguindo **spec-driven development**: contratos e steering docs em `specs/` é que
tornam o fluxo replicável em qualquer projeto novo.

> 📖 **Como usar em detalhe:** [GUIA.md](GUIA.md). Este README é a visão geral e o quick start.

## Início rápido (projeto novo)

```
1. Clone esta pasta para o diretório do cliente.
2. cp briefing/briefing.exemplo.md briefing/briefing.md   # preencha com o briefing real
3. npx playwright install chromium                        # 1x por máquina (prints do benchmark)
4. Abra o Claude Code na pasta e rode:  /ux-discovery
5. Aprove cada fase no gate. Ao final, publique portal/ na VPS.
```

## O que tem aqui

| Pasta | O quê |
|---|---|
| `.claude/agents/` | 10 subagentes de responsabilidade única (uma fase cada) |
| `.claude/commands/` | Orquestrador `/ux-discovery` + comandos por fase + `/ux-portal` |
| `.claude/settings.json` | Permissões do time (WebSearch, escrita, Bash utilitário) |
| `specs/steering/` | Contexto persistente: produto, princípios, estrutura |
| `specs/contracts/` | Contrato de entrada/saída de cada fase (a interface determinística) |
| `templates/portal/` | Template único do portal (CSS/JS/HTML, dark+light) + base de wireframe |
| `scripts/` | `capturar-prints.mjs` — captura os prints do benchmark (Playwright + Chromium) |
| `briefing/` | `briefing.exemplo.md` (modelo) → você cria `briefing.md` |
| `README.md` / `GUIA.md` | Visão geral / manual de uso |

Gerado por execução (runtime, não versionado — ver `.gitignore`):

| Pasta | O quê |
|---|---|
| `discovery/` | Artefatos estruturados `01…08` + `manifest.json` (estado do workflow) |
| `portal/` | Portal HTML final (deployável) |

## O pipeline

```
briefing/briefing.md
  → 01 Análise do Briefing      (briefing-analyzer)
  → 02 Research de Mercado       (market-research)
  → 03 Benchmark                 (benchmark-analyst)
  → 04 Avaliação Heurística      (heuristic-reviewer)
  → 05 Proto-Personas            (persona-builder)
  → 06 Arquitetura da Informação (information-architect)
  → 07 Estrutura da Home         (homepage-planner)
  → 08 Wireframes HTML           (wireframe-generator)
  → Portal                       (documentation-builder + portal-publisher)
  → Validação do cliente (Portal na VPS)
```

## Comandos

Digite no Claude Code (aberto na pasta do projeto). Detalhes e exemplos em [GUIA.md](GUIA.md).

| Comando | O que faz |
|---|---|
| `/ux-discovery` | **Orquestrador.** Roda o pipeline completo (fases 01→08 + portal), pausando para você aprovar cada fase. Aceita `--from NN`, `--to NN` e `--yes` (sem pausas). |
| `/ux-briefing` | Fase 01 — Análise do Briefing → `discovery/01-briefing.md` (agente `briefing-analyzer`). |
| `/ux-research` | Fase 02 — Research de Mercado (web) → `discovery/02-research.md` (`market-research`). |
| `/ux-benchmark` | Fase 03 — Benchmark de concorrentes **com prints reais** (desktop 1440 + mobile 390), página a página/dobra a dobra → `discovery/03-benchmark.md` + `portal/assets/benchmark/` (`benchmark-analyst`). |
| `/ux-heuristics` | Fase 04 — Avaliação Heurística (10 heurísticas de Nielsen) → `discovery/04-heuristicas.md` (`heuristic-reviewer`). |
| `/ux-personas` | Fase 05 — Proto-Personas → `discovery/05-personas.md` (`persona-builder`). |
| `/ux-architecture` | Fase 06 — Arquitetura da Informação (sitemap, navegação, páginas) → `discovery/06-arquitetura.md` (`information-architect`). |
| `/ux-home` | Fase 07 — Estrutura da Home, seção a seção → `discovery/07-home.md` (`homepage-planner`). |
| `/ux-wireframes` | Fase 08 — Wireframes HTML monocromáticos → `portal/wireframes/*.html` (`wireframe-generator`). |
| `/ux-portal` | Reconstrói só o portal a partir de `discovery/` (`documentation-builder` + `portal-publisher`), sem reprocessar as fases de conteúdo. |

> Os comandos por fase (`/ux-briefing` … `/ux-wireframes`) rodam ou **refazem** uma etapa isolada e
> validam as dependências: se faltar um artefato anterior, avisam qual comando rodar antes. Refazer
> uma fase marca as seguintes como *desatualizadas* no `manifest.json`.

## Princípios (resumo)

Responsabilidade única por agente · não repetir pesquisa · usar sempre os artefatos anteriores ·
**rastreabilidade obrigatória** (toda decisão tem origem) · **nada de estética nesta fase** ·
dois entregáveis por fase (estruturado + HTML) · consistência de nomes · pronto para o cliente.
Detalhe em [specs/steering/principles.md](specs/steering/principles.md).

## Publicar na VPS

`portal/` é autocontido (assets locais, sem dependência externa). Basta copiar:

```
scp -r portal/ usuario@vps:/var/www/<cliente>/
```
