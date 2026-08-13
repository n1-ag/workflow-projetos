---
description: Roda/refaz a Fase 05 (Proto-Personas) isolada, via o agente persona-builder.
---

Execute **apenas a Fase 05** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/05-personas.contract.md`.
2. Dependências: `discovery/01-briefing.md`, `discovery/02-research.md`, `discovery/03-benchmark.md`.
   Se faltar, sugira a fase anterior e pare.
3. Invoque via **Task** o subagente `persona-builder` para produzir `discovery/05-personas.md`.
4. Valide contra o contrato (2–4 personas com todos os campos + Implicações de UX). Reinvoque com
   feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 05 concluida, versao+1, hoje). Se refez, marque 06–08
   como `desatualizada`.
6. Reporte os nomes/rótulos das personas e a implicação de UX mais forte de cada uma.
