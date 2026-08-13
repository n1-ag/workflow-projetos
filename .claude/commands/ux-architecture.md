---
description: Roda/refaz a Fase 06 (Arquitetura da Informação) isolada, via o agente information-architect.
---

Execute **apenas a Fase 06** do workflow de UX Discovery.

1. Leia `specs/steering/structure.md` e `specs/contracts/06-arquitetura.contract.md`.
2. Dependências: `discovery/01-briefing.md` a `discovery/05-personas.md` (todas). Se faltar, sugira
   a(s) fase(s) anterior(es) e pare.
3. Invoke via **Task** o subagente `information-architect` para produzir `discovery/06-arquitetura.md`.
4. Valide contra o contrato (Sitemap, Navegação, Fluxos, Estrutura de cada página, Lista de
   wireframes a gerar). Reinvoque com feedback se faltar.
5. Atualize `discovery/manifest.json` (fase 06 concluida, versao+1, hoje). Se refez, marque 07–08
   como `desatualizada`.
6. Reporte o sitemap resumido e a lista de wireframes a gerar.
