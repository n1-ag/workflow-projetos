# specs/ — Especificação do Workflow (Spec-Driven)

Este diretório é o **contrato** do workflow de UX Discovery. Os agentes em `.claude/agents/` são
apenas executores: **o que torna o fluxo replicável e determinístico são os documentos aqui.**

## Como ler

```
specs/
├── steering/          # contexto persistente que TODO agente carrega antes de trabalhar
│   ├── product.md     #   o que produzimos, para quem, com que objetivo
│   ├── principles.md  #   regras inegociáveis (rastreabilidade, responsabilidade única…)
│   └── structure.md   #   convenções de pasta, nomes, versionamento e estado (manifest)
└── contracts/         # a INTERFACE de cada fase: entrada exigida + seções obrigatórias de saída
    ├── 01-briefing.contract.md
    ├── … até …
    ├── 08-wireframes.contract.md
    └── manifest.contract.md
```

## O ciclo spec-driven aqui

1. **Steering** define as regras do jogo — carregado por todos.
2. **Contrato** de cada fase define a saída aceitável — o agente *só conclui* se emitir tudo que o
   contrato exige.
3. O agente escreve o **artefato estruturado** em `discovery/0N-*.md`.
4. O orquestrador atualiza `discovery/manifest.json` (estado + rastreabilidade).
5. O próximo agente lê o(s) artefato(s) anterior(es) — nunca refaz trabalho já feito.
6. Ao final, `documentation-builder` + `portal-publisher` transformam `discovery/` no portal HTML.

## Regra de ouro da replicabilidade

> Se um agente precisa de uma informação, ela **tem** de estar num artefato anterior (rastreável
> ao briefing, à pesquisa, ao benchmark ou às heurísticas). Nada de invenção sem origem. É isso que
> permite trocar o briefing e obter um resultado consistente em qualquer projeto novo.

## Ao iniciar um projeto novo

1. Clone este boilerplate para a pasta do cliente.
2. Preencha `briefing/briefing.md` (use `briefing/briefing.exemplo.md` de modelo).
3. Rode `/ux-discovery` (pipeline completo com gates) ou os comandos por fase.
4. Publique `portal/` na VPS para validação do cliente.
