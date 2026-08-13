---
description: Roda/refaz a Fase 08 (Wireframes HTML) isolada, via o agente wireframe-generator.
---

Execute **apenas a Fase 08** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/08-wireframes.contract.md`.
2. Dependências: `discovery/07-home.md` e `discovery/06-arquitetura.md`. Se faltar, sugira a fase
   anterior e pare.
3. Invoque via **Task** o subagente `wireframe-generator` para gerar `portal/wireframes/*.html` e
   `discovery/08-wireframes.md`.
4. Valide contra o contrato (um HTML por página da lista, monocromático, navegável, sem cor/branding).
   Reinvoque com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 08 concluida, versao+1, hoje; registre os wireframes).
6. Sugira rodar `/ux-portal` para reconstruir o portal com os wireframes. Reporte os wireframes gerados.
