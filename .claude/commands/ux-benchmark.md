---
description: Roda/refaz a Fase 03 (Benchmark de Concorrentes, com prints reais) isolada, via o agente benchmark-analyst.
argument-hint: "[--dobras N] [--filtro <slug do concorrente>]"
---

Execute **apenas a Fase 03** do workflow de UX Discovery. Esta fase captura **prints reais** dos
concorrentes (desktop 1440px + mobile 390px) e os analisa dobra a dobra.

Argumentos recebidos: `$ARGUMENTS` (repassados ao script de captura quando fizerem sentido).

1. Leia `specs/steering/structure.md` e `specs/contracts/03-benchmark.contract.md`.
2. Verifique as dependências: `discovery/01-briefing.md` e `discovery/02-research.md` devem existir.
   Se faltar, oriente a rodar `/ux-briefing` e/ou `/ux-research` e pare.
3. Confira que o Playwright está disponível (`node -e "import('playwright')"` ou o próprio script
   avisa). Se não estiver, oriente: `npm i -D playwright && npx playwright install chromium`.
4. Invoque via **Task** o subagente `benchmark-analyst` para capturar os prints e produzir
   `discovery/03-benchmark.md`. Repasse `$ARGUMENTS` se o usuário pediu mais dobras ou um filtro.
5. Valide contra o contrato: seções obrigatórias presentes **e** toda imagem citada no Markdown
   existe em `portal/assets/benchmark/` (confira com Bash). Reinvoque com feedback se faltar.
6. Atualize `discovery/manifest.json` (fase 03 concluida, versao+1, data de hoje). Se refez uma fase
   já concluída, marque as fases 04–08 como `desatualizada`.
7. Rode `/ux-portal` ou avise o usuário para rodá-lo, para que os prints apareçam no portal.
8. Reporte um resumo de 3–5 linhas: concorrentes cobertos, prints capturados, alvos bloqueados e o
   padrão mais importante encontrado.
