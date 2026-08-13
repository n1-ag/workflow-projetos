# Contrato — `discovery/manifest.json`

Fonte única de estado do workflow. Lido e atualizado pelos comandos (orquestrador). Nenhum agente
de conteúdo escreve aqui diretamente — quem persiste o estado é o comando que orquestra a fase.

## Schema

```json
{
  "projeto": "string",
  "cliente": "string",
  "criado_em": "YYYY-MM-DD",
  "atualizado_em": "YYYY-MM-DD",
  "fase_atual": "NN",
  "fases": {
    "01-briefing":     { "status": "concluida",     "versao": 1, "atualizado_em": "YYYY-MM-DD", "artefato": "discovery/01-briefing.md" },
    "02-research":     { "status": "concluida",     "versao": 1, "atualizado_em": "YYYY-MM-DD", "artefato": "discovery/02-research.md" },
    "03-benchmark":    { "status": "pendente",      "versao": 0, "atualizado_em": null,          "artefato": "discovery/03-benchmark.md" },
    "04-heuristicas":  { "status": "pendente",      "versao": 0, "atualizado_em": null,          "artefato": "discovery/04-heuristicas.md" },
    "05-personas":     { "status": "pendente",      "versao": 0, "atualizado_em": null,          "artefato": "discovery/05-personas.md" },
    "06-arquitetura":  { "status": "pendente",      "versao": 0, "atualizado_em": null,          "artefato": "discovery/06-arquitetura.md" },
    "07-home":         { "status": "pendente",      "versao": 0, "atualizado_em": null,          "artefato": "discovery/07-home.md" },
    "08-wireframes":   { "status": "pendente",      "versao": 0, "atualizado_em": null,          "artefato": "discovery/08-wireframes.md" }
  },
  "portal": { "publicado_em": null, "paginas": [], "wireframes": [] },
  "rastreabilidade": [
    { "decisao": "string", "origem": "briefing §X | research | benchmark:<nome> | heuristica Hn | fonte:<URL>" }
  ]
}
```

## Valores de `status`
- `pendente` — ainda não executada.
- `concluida` — artefato gerado e validado contra o contrato.
- `desatualizada` — uma dependência foi refeita depois desta fase; precisa reprocessar.

## Regras de transição
- Ao concluir a fase N: `status=concluida`, `versao+1`, `atualizado_em=hoje`, `fase_atual=N+1`.
- Ao refazer a fase N: sobrescreve o artefato, `versao+1`, e marca **todas** as fases > N como
  `desatualizada`.
- `rastreabilidade` acumula as decisões-chave de cada fase (origem obrigatória).
