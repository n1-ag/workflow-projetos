---
description: Reconstrói apenas o Portal de Documentação a partir do discovery/ atual (documentation-builder + portal-publisher), sem reprocessar as fases de conteúdo.
---

Reconstrua **somente o portal** a partir dos artefatos já existentes em `discovery/`.

1. Leia `specs/steering/structure.md` e confira quais `discovery/0N-*.md` **e complementos**
   (`NNb-*.md`, ex.: `07b-mapa-origem.md`) existem.
2. Invoque via **Task** o subagente `documentation-builder` para (re)gerar `portal/<secao>/index.html`
   a partir de cada artefato (fases **e** complementos, ex.: `07b-mapa-origem` → `portal/mapa-home/`),
   aplicando o template compartilhado.
3. Invoque via **Task** o subagente `portal-publisher` para (re)gerar `portal/index.html`,
   normalizar sidebar/navegação e checar integridade de links.
4. Atualize o bloco `portal` do `discovery/manifest.json` (páginas, wireframes, publicado_em=hoje).
5. Reporte o relatório de integridade (0 links quebrados = ok) e o caminho `portal/` pronto p/ VPS.

Use quando quiser só atualizar a apresentação (ex.: após ajustar um artefato manualmente ou
regenerar wireframes), sem refazer research/benchmark.
