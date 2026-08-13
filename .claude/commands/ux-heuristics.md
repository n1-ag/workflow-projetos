---
description: Roda/refaz a Fase 04 (Avaliação Heurística) isolada, via o agente heuristic-reviewer.
---

Execute **apenas a Fase 04** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/04-heuristicas.contract.md`.
2. Dependências: `discovery/01-briefing.md` e `discovery/03-benchmark.md`. Se faltar, sugira a fase
   anterior e pare.
3. Invoque via **Task** o subagente `heuristic-reviewer` para produzir `discovery/04-heuristicas.md`.
4. Valide contra o contrato (10 heurísticas por concorrente, ranking, diretrizes do projeto).
   Reinvoque com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 04 concluida, versao+1, hoje). Se refez, marque 05–08
   como `desatualizada`.
6. Reporte o ranking e as 3 diretrizes mais importantes.
