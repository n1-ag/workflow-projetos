# Contrato — Fase 06: Arquitetura da Informação

**Agente:** `information-architect` · **Saída:** `discovery/06-arquitetura.md`

## Entrada exigida
- `discovery/01-briefing.md` a `discovery/05-personas.md` (todas as fases anteriores)

## Objetivo
Definir a arquitetura completa do projeto: o mapa de páginas, a navegação e a estrutura de cada
página — sem entrar no detalhe seção-a-seção da Home (isso é a fase 07).

## Seções obrigatórias da saída
1. **Frontmatter** conforme `structure.md`.
2. **Sitemap** — árvore de páginas (use lista indentada ou bloco de código). Nomes definidos aqui
   são **canônicos** para todo o resto do projeto.
3. **Navegação** — menu principal, menus secundários, footer, utilitários (busca, conta, carrinho).
4. **Fluxos principais** — ex.: descoberta→produto→carrinho→checkout; B2B compra em quantidade.
5. **Hierarquia** — prioridade relativa entre páginas/seções.
6. **CTAs globais** — principais chamadas e onde aparecem.
7. **Estrutura das Páginas** — para **cada página** do sitemap:
   - Objetivo
   - Mensagem principal
   - Ordem das seções (lista)
   - Componentes necessários
   - Objetivo de cada bloco
   - CTA
   - Prioridade (Alta/Média/Baixa)

## Seção final obrigatória
- **Lista de wireframes a gerar** — quais páginas viram wireframe na fase 08 (ex.: home, categoria,
  produto, institucional, contato). Define os arquivos de `portal/wireframes/`. Registre também o que
  **não** vira wireframe e por quê — ex.: **Checkout** (hospedado/padronizado pela Shopify) e páginas
  adiadas — para evitar retrabalho na fase 08.

## Regras
- Toda decisão de estrutura cita a origem (persona, benchmark, heurística, briefing).
- Respeite as Diretrizes Heurísticas (fase 04) e as Implicações de UX das personas (fase 05).
- Sem cor/estética. Estrutura e propósito apenas.
