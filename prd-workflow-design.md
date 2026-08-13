# PRD — Workflow de UX Discovery, Arquitetura e Documentação para Projetos Web

## Visão Geral

### Objetivo

Construir um workflow utilizando agentes do Claude Code capaz de transformar um briefing de um projeto (site institucional, landing page ou e-commerce) em uma documentação completa de UX, pesquisa, arquitetura da informação e wireframes navegáveis.

O objetivo deste workflow **não é criar o design visual**, mas sim realizar todo o trabalho de estratégia e arquitetura que antecede a criação da interface.

Todo o processo deverá gerar documentação técnica e documentação navegável para validação do cliente.

---

# Escopo da Primeira Versão

Esta primeira versão contempla apenas:

- Discovery
- Análise do briefing
- Research
- Benchmark
- Avaliação Heurística
- Proto Personas
- Arquitetura da Informação
- Definição da Home
- Wireframes HTML

Não contempla nesta etapa:

- Design System
- UI Design
- Geração de imagens
- Protótipo visual
- Desenvolvimento Front-end

---

# Arquitetura Geral

Toda a solução será baseada em agentes especializados do Claude Code.

Nenhum agente deve possuir múltiplas responsabilidades.

Cada agente deve possuir apenas uma responsabilidade muito bem definida.

Toda comunicação ocorrerá através de artefatos estruturados.

O fluxo será controlado por um Orquestrador.

---

# Workflow

```text
Briefing

↓

Agente 01
Análise do Briefing

↓

Agente 02
Research de Mercado

↓

Agente 03
Benchmark

↓

Agente 04
Avaliação Heurística

↓

Agente 05
Proto Personas

↓

Agente 06
Arquitetura da Informação

↓

Agente 07
Estrutura da Home

↓

Agente 08
Gerador de Wireframes

↓

Validação do Cliente
```

---

# Orquestrador

## Objetivo

Controlar toda a execução do workflow.

O Orquestrador nunca produz documentação de UX.

Sua responsabilidade é apenas coordenar.

## Responsabilidades

- Executar os agentes na ordem correta.
- Validar se cada etapa foi concluída.
- Persistir todos os artefatos.
- Encaminhar documentos para os próximos agentes.
- Atualizar o Portal de Documentação.
- Controlar versionamento.
- Manter contexto entre agentes.

---

# Fluxo de Dados

Cada agente receberá:

- Briefing original
- Todos os documentos produzidos anteriormente

Os agentes não deverão repetir pesquisas já realizadas.

Cada agente deve complementar o trabalho anterior.

---

# AGENTE 01 — Análise do Briefing

## Objetivo

Transformar um briefing em um documento estruturado.

## Entrada

- Briefing

## Responsabilidades

Interpretar:

- Objetivos do projeto
- Objetivos de negócio
- Público-alvo
- Funcionalidades
- Restrições
- Diferenciais
- Problemas atuais
- Resultados esperados

## Entregáveis

### Resumo Executivo

Resumo do briefing.

### Objetivos

Separar:

- Objetivos de negócio
- Objetivos do usuário

### Problemas

Lista dos problemas identificados.

### Resultados Esperados

KPIs qualitativos.

### Concorrentes

Separar:

- Diretos
- Indiretos

### Referências

Separar:

- Estéticas
- Funcionais
- Experiência

---

# AGENTE 02 — Research de Mercado

## Objetivo

Pesquisar o mercado do cliente.

## Entrada

Briefing analisado.

## Responsabilidades

Pesquisar:

- Mercado
- Tendências
- Padrões
- Boas práticas
- Oportunidades
- Insights

## Entregáveis

- Panorama do mercado
- Tendências
- Padrões encontrados
- Insights
- Recomendações

---

# AGENTE 03 — Benchmark

## Objetivo

Realizar benchmark completo dos concorrentes, **com evidência visual**: prints capturados pelo
próprio agente (Playwright/Chromium, desktop 1440px + mobile 390px) para cada página analisada.
Sem print, a afirmação não entra no relatório.

## Entrada

- Briefing
- Research

## Para cada concorrente

Analisar:

- Home
- Categoria
- Produto
- Institucional
- Checkout (quando existir)

## Para cada página

Documentar:

Primeira dobra

Segunda dobra

Terceira dobra

Quarta dobra

## Para cada dobra

Registrar:

- Objetivo
- Conteúdo
- CTA
- Componentes
- Tipo de bloco

Exemplos:

- Hero
- Banner
- Carrossel
- Cards
- FAQ
- Produtos
- Depoimentos
- Texto
- Imagens
- Vídeo

## Comparativo

Para cada concorrente gerar:

- Pontos positivos
- Pontos negativos
- Oportunidades
- Diferenciais

---

# AGENTE 04 — Avaliação Heurística

## Objetivo

Avaliar os concorrentes utilizando as Heurísticas de Nielsen.

## Avaliar

- Visibilidade do status
- Correspondência com o mundo real
- Controle do usuário
- Consistência
- Prevenção de erros
- Reconhecimento
- Flexibilidade
- Design minimalista
- Recuperação de erros
- Ajuda e documentação

## Resultado

Para cada concorrente gerar:

- Pontuação
- Pontos fortes
- Pontos fracos
- Recomendações

---

# AGENTE 05 — Proto Personas

## Objetivo

Criar Proto Personas.

## Base

- Briefing
- Research
- Benchmark

## Para cada Persona

Gerar:

- Nome
- Perfil
- Objetivos
- Necessidades
- Motivações
- Frustrações
- Critérios de decisão
- Dores
- Principais dúvidas

---

# AGENTE 06 — Arquiteto da Informação

## Objetivo

Criar a arquitetura completa do projeto.

## Responsabilidades

Definir:

- Sitemap
- Navegação
- Menus
- Fluxos
- Hierarquia
- CTAs
- Estrutura das páginas

## Para cada página

Definir:

- Objetivo
- Mensagem principal
- Ordem das seções
- Componentes necessários
- Objetivo de cada bloco
- CTA
- Prioridade

---

# AGENTE 07 — Estrutura da Home

## Objetivo

Detalhar completamente a Home.

## Para cada seção

Documentar:

- Nome
- Objetivo
- Conteúdo
- CTA
- Componentes
- Prioridade
- Hierarquia visual
- Comportamento responsivo
- Observações

Exemplo

Hero

↓

Benefícios

↓

Categorias

↓

Produtos

↓

Depoimentos

↓

FAQ

↓

CTA

↓

Rodapé

---

# AGENTE 08 — Gerador de Wireframes

## Objetivo

Transformar a documentação em wireframes HTML navegáveis.

## Entrada

Arquitetura da Home.

## Responsabilidades

Gerar:

- HTML
- CSS
- Wireframe monocromático
- Layout responsivo

## Regras

Não utilizar:

- Paleta de cores
- Branding
- Identidade visual

Utilizar apenas:

- Tons de cinza
- Grid
- Espaçamentos
- Tipografia simples
- Placeholders

O wireframe deve representar toda a hierarquia da página.

---

# Arquitetura dos Entregáveis

Todos os agentes deverão gerar obrigatoriamente dois tipos de saída.

## 1. Documento Estruturado

Utilizado pelos agentes subsequentes.

Formatos permitidos:

- Markdown (.md)
- JSON (.json)
- HTML parcial (quando necessário)

Esses documentos são destinados ao workflow interno.

---

## 2. Documento HTML

Cada agente deverá gerar também uma página HTML contendo toda sua documentação.

Essa documentação será disponibilizada para o cliente.

Todas as páginas deverão utilizar o mesmo template.

---

# Portal de Documentação

## Objetivo

Criar automaticamente um Portal de Documentação navegável.

Este portal será hospedado em uma VPS para validação pelo cliente.

Todo o histórico do projeto ficará disponível nele.

---

## Estrutura

```
Projeto/

├── index.html
│
├── briefing/
│   └── index.html
│
├── research/
│   └── index.html
│
├── benchmark/
│   └── index.html
│
├── heuristicas/
│   └── index.html
│
├── personas/
│   └── index.html
│
├── arquitetura/
│   └── index.html
│
├── home/
│   └── index.html
│
├── wireframes/
│   ├── home.html
│   ├── categoria.html
│   ├── produto.html
│   ├── checkout.html
│   └── ...
│
└── assets/
```

---

# Layout do Portal

Todas as páginas deverão compartilhar o mesmo template.

## Header

- Nome do projeto
- Cliente
- Data
- Status
- Etapa atual

## Sidebar

```
Projeto

✓ Briefing

✓ Research

✓ Benchmark

✓ Heurísticas

✓ Personas

✓ Arquitetura

✓ Home

✓ Wireframes

◻ Design

◻ Protótipos

◻ Assets
```

## Conteúdo

A documentação deverá utilizar componentes como:

- Cards
- Tabelas
- Timeline
- Comparativos
- Accordions
- Callouts
- Listas
- Fluxogramas
- Galerias
- Métricas

---

# Navegação

Cada página deverá possuir:

- Breadcrumb
- Sumário automático
- Scroll Spy
- Links internos
- Navegação entre páginas

Exemplo

```
← Benchmark

Personas

Arquitetura →
```

---

# Área de Wireframes

O portal deverá possuir uma área específica para visualização dos wireframes.

Exemplo

```
Wireframes

Home

Categoria

Produto

Institucional

Contato

Checkout
```

Cada wireframe deverá abrir como uma página HTML navegável.

---

# Design do Portal

O portal deverá seguir uma identidade visual única.

Referências desejadas:

- Notion
- GitBook
- Docusaurus
- Vercel Docs

Características:

- Limpo
- Responsivo
- Excelente leitura
- Navegação lateral
- Dark Mode
- Light Mode
- Componentes reutilizáveis

---

# Estrutura Esperada no Claude Code

```
.claude/

├── agents/
│
├── orchestrator.md
│
├── briefing-analyzer.md
│
├── market-research.md
│
├── benchmark.md
│
├── heuristic-review.md
│
├── persona-builder.md
│
├── information-architect.md
│
├── homepage-planner.md
│
├── wireframe-generator.md
│
├── documentation-builder.md
│
└── portal-publisher.md
```

---

# Agente Documentation Builder

## Objetivo

Converter toda a documentação produzida pelos agentes em HTML.

## Responsabilidades

- Aplicar o template padrão.
- Criar páginas HTML.
- Gerar menus.
- Gerar breadcrumbs.
- Criar índices automáticos.
- Organizar tabelas.
- Gerar componentes visuais.
- Manter consistência entre páginas.

---

# Agente Portal Publisher

## Objetivo

Consolidar todo o Portal.

## Responsabilidades

- Atualizar index.html.
- Atualizar navegação.
- Atualizar sidebar.
- Gerar links entre etapas.
- Organizar arquivos.
- Preparar estrutura para publicação em VPS.
- Garantir integridade dos links.
- Versionar documentação.

---

# Princípios Gerais

Todos os agentes devem seguir obrigatoriamente os seguintes princípios:

- Uma única responsabilidade por agente.
- Não repetir pesquisas já realizadas.
- Utilizar sempre os artefatos produzidos anteriormente.
- Produzir documentação técnica estruturada.
- Produzir documentação HTML navegável.
- Toda decisão deve possuir rastreabilidade (origem no briefing, benchmark, pesquisa ou heurísticas).
- Não tomar decisões estéticas nesta fase.
- Priorizar UX e objetivos de negócio.
- Manter consistência entre todos os documentos.
- Produzir conteúdo pronto para validação do cliente.

---

# Objetivo Final da Primeira Versão

Ao final da execução do workflow, o sistema deverá entregar:

- Documentação completa de Discovery.
- Documento de Research.
- Benchmark completo.
- Avaliação Heurística.
- Proto Personas.
- Arquitetura da Informação.
- Estrutura detalhada da Home.
- Wireframes HTML navegáveis.
- Portal de Documentação completo, navegável e pronto para publicação em uma VPS.

Este portal servirá como ambiente oficial de validação do projeto pelo cliente e como fonte única de documentação para designers, desenvolvedores e gestores.