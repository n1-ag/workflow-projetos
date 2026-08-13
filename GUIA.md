# GUIA — Como usar o Workflow de UX Discovery

Manual prático do time. Ensina o fluxo, os comandos e como resolver os casos do dia a dia.
Para a visão geral, veja o [README](README.md); para os contratos, veja [specs/](specs/README.md).

---

## 1. Conceito em 30 segundos

Você larga um **briefing** e o Claude Code roda 8 fases, cada uma por um **agente especializado**,
produzindo dois tipos de entregável:

- **Documento estruturado** (`discovery/0N-*.md`) — usado pelos próximos agentes.
- **Portal HTML** (`portal/`) — navegável, para o cliente validar (deploy em VPS).

Um **orquestrador** (`/ux-discovery`) coordena tudo, pausando para você aprovar cada fase. O que
garante que o resultado seja consistente em qualquer projeto são os **contratos** em `specs/` — não
os agentes em si.

---

## 2. Começando um projeto novo

```bash
# 1. Clone o boilerplate para a pasta do cliente
cp -r boilerplate-ux-discovery/ clientes/NovoCliente/
cd clientes/NovoCliente/

# 2. Crie o briefing a partir do modelo e preencha com as respostas do cliente
cp briefing/briefing.exemplo.md briefing/briefing.md
# edite briefing/briefing.md

# 3. Uma vez por máquina: o navegador que tira os prints do benchmark
npx playwright install chromium
```

Abra o Claude Code nessa pasta. Pronto para rodar.

> **Regra de ouro:** o único arquivo que você precisa preencher à mão é `briefing/briefing.md`.
> Quanto mais completo o briefing, melhor a Discovery. Campo sem resposta? Escreva "não informado" —
> o Agente 01 registra como lacuna, sem inventar.

---

## 3. Rodando o fluxo completo

```
/ux-discovery
```

O orquestrador vai:

1. Ler `briefing/briefing.md` e criar `discovery/manifest.json` (estado do projeto).
2. Rodar as fases **01 → 08** na ordem, cada uma com o agente certo.
3. **Pausar após cada fase** com um resumo, para você **aprovar** antes de seguir (gate).
4. Ao final, montar o **portal** (documentation-builder + portal-publisher) e checar os links.

### Variações úteis

| Comando | O que faz |
|---|---|
| `/ux-discovery` | Pipeline completo, com gate de aprovação entre fases. |
| `/ux-discovery --yes` | Roda tudo sem pausar (use quando confiar e quiser velocidade). |
| `/ux-discovery --from 03` | Retoma a partir da fase 03 (as anteriores já existem). |
| `/ux-discovery --from 03 --to 06` | Roda apenas o trecho 03→06. |

---

## 4. Rodando ou refazendo uma fase isolada

Cada fase tem seu próprio comando. Útil para **refazer** uma etapa depois de ajustar o briefing, ou
para rodar passo a passo.

| Comando | Fase | Agente | Saída |
|---|---|---|---|
| `/ux-briefing` | 01 Análise do Briefing | briefing-analyzer | `discovery/01-briefing.md` |
| `/ux-research` | 02 Research de Mercado | market-research | `discovery/02-research.md` |
| `/ux-benchmark` | 03 Benchmark (com prints) | benchmark-analyst | `discovery/03-benchmark.md` + `portal/assets/benchmark/` |
| `/ux-heuristics` | 04 Avaliação Heurística | heuristic-reviewer | `discovery/04-heuristicas.md` |
| `/ux-personas` | 05 Proto-Personas | persona-builder | `discovery/05-personas.md` |
| `/ux-architecture` | 06 Arquitetura da Informação | information-architect | `discovery/06-arquitetura.md` |
| `/ux-home` | 07 Estrutura da Home | homepage-planner | `discovery/07-home.md` |
| `/ux-wireframes` | 08 Wireframes HTML | wireframe-generator | `portal/wireframes/*.html` |
| `/ux-portal` | — | documentation-builder + portal-publisher | reconstrói `portal/` |

Cada comando por fase **valida as dependências**: se faltar um artefato anterior, ele avisa qual
comando rodar antes.

### Exemplos

- O cliente revisou o briefing → `/ux-briefing` e depois `/ux-discovery --from 02 --yes`.
- Quer só atualizar a apresentação após editar um `.md` à mão → `/ux-portal`.
- Achou os concorrentes fracos → `/ux-benchmark` (refaz só a fase 03; as fases 04–08 são marcadas
  como *desatualizadas* no manifest e devem ser reprocessadas).

---

## 4b. Os prints do benchmark (Fase 03)

A Fase 03 não descreve os concorrentes de memória: ela **abre cada página num Chromium real e
fotografa**. É o que dá ao relatório o formato "print + análise dobra a dobra" que o cliente valida.

**Como funciona.** O agente `benchmark-analyst` monta a lista de alvos em
`discovery/.alvos-benchmark.json`, roda o capturador, **olha cada imagem** e só então escreve o
documento. As imagens vão para `portal/assets/benchmark/<concorrente>/` e um relatório da captura
fica em `discovery/.prints-benchmark.json`.

| Item | Padrão |
|---|---|
| Viewports | desktop **1440×900** e mobile **390×844** |
| Por página | página inteira (desktop + mobile) + a **1ª dobra** isolada no desktop |
| Formato | JPEG qualidade 78 (o portal vai para VPS — PNG pesaria 5–10× mais) |
| Nome do arquivo | `<pagina>-<viewport>-<completo\|dobraN>.jpg` |

**Rodando na mão** (útil para recapturar depois de um site mudar):

```bash
node scripts/capturar-prints.mjs --alvos discovery/.alvos-benchmark.json
node scripts/capturar-prints.mjs --alvos discovery/.alvos-benchmark.json --dobras 3   # mais dobras
node scripts/capturar-prints.mjs --alvos discovery/.alvos-benchmark.json --filtro insider  # 1 site
```

O script trata sozinho banner de cookie/LGPD, lazy-load (rola a página inteira antes de fotografar)
e animações (congela para o print não sair borrado).

**Quando o site não deixa capturar.** Sites com WAF (Cloudflare/Akamai) devolvem *Access Denied*.
Isso **não é falha** — o script marca `bloqueado`, guarda o print da barreira e o agente registra
como **achado de mercado**, exatamente como faria um analista humano. O mesmo vale para URL que
responde 404: o documento declara que a URL testada deu erro e o que o print realmente mostra.

> **Regra que não se negocia:** sem print, a afirmação não entra no relatório. Se você ler uma
> descrição de dobra sem imagem correspondente, peça a correção — é invenção.

**No portal**, cada print vira uma figura com moldura rolável (a página inteira é comprida), legenda
com a URL e o viewport, e **clique para abrir em tamanho real** (lightbox).

---

## 5. Como ler o que foi gerado

```
discovery/               # os documentos técnicos (fonte para os agentes)
  01-briefing.md … 08-wireframes.md
  manifest.json          # estado: fase atual, versões, datas, rastreabilidade
portal/                  # o entregável do cliente
  index.html             # abra este no navegador
  <secao>/index.html     # uma página por fase
  wireframes/*.html      # wireframes monocromáticos navegáveis
  assets/                # css/js do portal (autocontido)
    benchmark/           # prints capturados na Fase 03, por concorrente
```

Para revisar localmente, abra `portal/index.html` no navegador (ou sirva a pasta:
`python3 -m http.server -d portal 8080`).

---

## 6. O portal (o que o cliente vê)

- **Sidebar** com o checklist das etapas (✓ concluídas, ◻ futuras: Design/Protótipos/Assets).
- **Header** com projeto, cliente, data, status e etapa atual.
- **Navegação:** breadcrumb, sumário automático + scroll spy, botões ←/→ entre páginas.
- **Tema claro/escuro** (botão no topo, lembra a preferência).
- **Área de wireframes** monocromáticos, cada um abrindo como página navegável.

Tudo compartilha **um único template** (`templates/portal/`). Para mudar a cara do portal em todos
os projetos, edite o CSS lá — não as páginas geradas.

---

## 7. Publicando na VPS

`portal/` é 100% estático e autocontido (sem CDN, sem build). Basta copiar:

```bash
scp -r portal/ usuario@vps:/var/www/<cliente>/
# ou rsync -av portal/ usuario@vps:/var/www/<cliente>/
```

Aponte o servidor web (Nginx/Apache) para essa pasta. Pronto para o cliente validar.

---

## 8. Princípios que todo agente respeita

Estão em [specs/steering/principles.md](specs/steering/principles.md). Os mais importantes para
você conferir na revisão:

- **Rastreabilidade:** toda decisão cita a origem (`briefing §X`, `benchmark`, `heurística Hn`,
  `fonte: URL`). Se você não consegue rastrear uma afirmação, peça a correção.
- **Nada de estética nesta fase:** sem cor, branding ou identidade. Wireframes são monocromáticos.
- **Não repetir pesquisa:** cada fase complementa a anterior, nunca duplica.
- **Consistência de nomes:** uma página chamada "Institucional" na arquitetura é "Institucional"
  em toda parte.

---

## 9. Customizando o boilerplate

| Quero… | Edite… |
|---|---|
| Mudar o que uma fase entrega | o contrato em `specs/contracts/0N-*.contract.md` |
| Mudar como um agente trabalha | `.claude/agents/<agente>.md` |
| Mudar a aparência do portal | `templates/portal/assets/portal.css` |
| Mudar viewports/qualidade dos prints | `scripts/capturar-prints.mjs` (ou as flags do script) |
| Mudar a base dos wireframes | `templates/portal/assets/wireframe.css` |
| Adicionar/remover uma fase | novo agente + novo contrato + ajustar `/ux-discovery` |
| Ajustar permissões do time | `.claude/settings.json` |

Como o contrato é a fonte da verdade, mudar o contrato muda o comportamento de forma replicável em
todos os projetos futuros — essa é a ideia do spec-driven.

---

## 10. Solução de problemas

| Sintoma | Causa provável | Ação |
|---|---|---|
| Comando reclama de dependência faltando | fase anterior não rodou | rode o comando da fase anterior indicado |
| Agente "inventou" um dado | briefing incompleto | complete o briefing e refaça a fase; cobre rastreabilidade |
| Links quebrados no portal | edição manual desalinhou | rode `/ux-portal` (o publisher recheca os links) |
| Fase marcada "desatualizada" | uma dependência foi refeita | reprocesse as fases seguintes (`/ux-discovery --from NN`) |
| Research/Benchmark sem fontes | falta de acesso à web | verifique WebSearch/WebFetch; sem web, marque `[inferência]` |
| "Playwright não encontrado" | navegador não instalado | `npm i -D playwright && npx playwright install chromium` |
| Benchmark sem prints | captura falhou e o agente seguiu | rode `/ux-benchmark` de novo; sem print, a análise não é válida |
| Concorrente com *Access Denied* | WAF bloqueia robôs | é esperado: vira achado de mercado, com o print da barreira |
| Prints não aparecem no portal | portal gerado antes da captura | rode `/ux-portal` |
| Portal muito pesado | muitas páginas × prints | reduza `--dobras` ou o nº de páginas por concorrente |
