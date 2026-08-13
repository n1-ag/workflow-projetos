---
description: Roda/refaz a Fase 03 (Benchmark de Concorrentes) isolada, via o agente benchmark-analyst.
---

Execute **apenas a Fase 03** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/03-benchmark.contract.md`.
2. Dependências: `discovery/01-briefing.md` e `discovery/02-research.md`. Se faltar, sugira a fase
   anterior e pare.
3. Invoque via **Task** o subagente `benchmark-analyst` para produzir `discovery/03-benchmark.md`.
4. Valide contra o contrato (páginas × dobras, prós/contras, Síntese de Padrões, Fontes). Reinvoque
   com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 03 concluida, versao+1, hoje). Se refez, marque 04–08
   como `desatualizada`.
6. Reporte os concorrentes cobertos e o padrão mais importante.
