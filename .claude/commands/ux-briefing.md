---
description: Roda/refaz a Fase 01 (Análise do Briefing) isolada, via o agente briefing-analyzer.
---

Execute **apenas a Fase 01** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/01-briefing.contract.md`.
2. Verifique a dependência: `briefing/briefing.md` deve existir (não pode ser o exemplo). Se não,
   oriente o usuário e pare.
3. Invoque via **Task** o subagente `briefing-analyzer` para produzir `discovery/01-briefing.md`.
4. Valide contra o contrato (todas as seções obrigatórias presentes). Reinvoque com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 01 concluida, versao+1, data de hoje). Se refez uma fase
   já concluída, marque as fases 02–08 como `desatualizada`.
6. Reporte um resumo de 3–5 linhas e as lacunas encontradas.
