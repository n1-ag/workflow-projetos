# Contrato — Fase 01: Análise do Briefing

**Agente:** `briefing-analyzer` · **Saída:** `discovery/01-briefing.md`

## Entrada exigida
- `briefing/briefing.md`
- (opcional) manual de marca ou anexos, usados apenas como **referência contextual**.

## Objetivo
Transformar o briefing bruto em um documento estruturado e interpretado, sem perder informação e
sem tomar decisões de fases futuras.

## Seções obrigatórias da saída
1. **Frontmatter** conforme `structure.md`.
2. **Resumo Executivo** — 1 a 3 parágrafos.
3. **Objetivos**
   - Objetivos de negócio
   - Objetivos do usuário
4. **Público-Alvo** — quem é, comportamento, contexto (mobile/desktop se houver dado).
5. **Funcionalidades** — indispensáveis vs. desejáveis.
6. **Restrições** — técnicas, prazo, integrações obrigatórias, regras comerciais.
7. **Diferenciais** — o que distingue o cliente.
8. **Problemas Atuais** — lista objetiva.
9. **Resultados Esperados** — KPIs qualitativos / definição de sucesso.
10. **Concorrentes** — Diretos / Indiretos (nomes + porquê da classificação).
11. **Referências** — Estéticas / Funcionais / Experiência (com links se houver).
12. **Lacunas & Suposições** — o que o briefing não respondeu e a suposição adotada.

## Regras
- Toda linha deve ser rastreável a uma resposta do briefing (cite a seção, ex.: `§3.2`).
- Não pesquisar mercado aqui (é a fase 02). Não criar personas (fase 05).
- Referências e concorrentes citados alimentam as fases seguintes — seja preciso nos nomes.
