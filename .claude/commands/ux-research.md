---
description: Roda/refaz a Fase 02 (Research de Mercado) isolada, via o agente market-research.
---

Execute **apenas a Fase 02** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/02-research.contract.md`.
2. Dependência: `discovery/01-briefing.md` deve existir. Se não, sugira rodar `/ux-briefing` e pare.
3. Invoque via **Task** o subagente `market-research` para produzir `discovery/02-research.md`.
4. Valide contra o contrato (todas as seções + Fontes). Reinvoque com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 02 concluida, versao+1, hoje). Se refez, marque 03–08
   como `desatualizada`.
6. Reporte as principais oportunidades e o nº de fontes consultadas.
