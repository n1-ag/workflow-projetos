---
description: Roda/refaz a Fase 07 (Estrutura da Home) isolada, via o agente homepage-planner.
---

Execute **apenas a Fase 07** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/07-home.contract.md`.
2. Dependências: `discovery/06-arquitetura.md` (+ `01-briefing.md`, `05-personas.md`,
   `03-benchmark.md` — este exigido para o mapa de origem). Se faltar, sugira a fase anterior e pare.
3. Invoque via **Task** o subagente `homepage-planner` para produzir `discovery/07-home.md` **e** o
   complemento `discovery/07b-mapa-origem.md`.
4. Valide contra o contrato (cada seção com todos os campos + Mapa de blocos para wireframe; e o 07b
   com tabela de origem cobrindo exatamente as mesmas seções). Reinvoque com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 07 e complemento `07b-mapa-origem` concluidos, versao+1,
   hoje). Se refez, marque 08 como `desatualizada`.
6. Reporte a lista ordenada de seções da Home e confirme os dois artefatos.
