# Steering — Princípios Inegociáveis

> Toda saída de todo agente é avaliada contra estes princípios. Violou, não está pronto.

1. **Responsabilidade única.** Cada agente faz uma coisa e só uma. Não invada a fase de outro
   agente nem antecipe o trabalho dele.

2. **Não repita pesquisa já feita.** Antes de pesquisar, leia os artefatos anteriores em
   `discovery/`. Complemente — nunca duplique.

3. **Use sempre os artefatos anteriores.** A entrada de cada fase são os documentos das fases
   anteriores + o briefing. Referencie-os explicitamente.

4. **Rastreabilidade obrigatória.** Toda decisão, recomendação ou dado precisa ter origem
   declarada: `briefing §X`, `research`, `benchmark: <concorrente>`, `heurística Hn`, ou
   `fonte: <URL>`. Nada sem origem. Se for inferência, marque como **[inferência]**.

5. **Nada de decisão estética nesta fase.** Sem cor, sem branding, sem tipografia de marca, sem
   identidade visual. Wireframes são monocromáticos (tons de cinza + grid). O manual de marca só
   entra como *referência contextual*, nunca como instrução visual.

6. **Dois entregáveis por fase.**
   - **Documento estruturado** em `discovery/0N-*.md` — consumido pelos próximos agentes.
   - **HTML navegável** — gerado depois pelo `documentation-builder` a partir do estruturado
     (o agente da fase NÃO gera o próprio HTML; isso preserva a responsabilidade única).

7. **Idioma:** todo conteúdo voltado ao cliente em **português do Brasil**.

8. **Consistência.** Nomes de páginas, seções, personas e concorrentes devem ser idênticos entre
   todos os documentos. Se a Arquitetura chamou uma página de "Institucional", a Home e os
   wireframes usam exatamente "Institucional".

9. **Pronto para validação.** Escreva como quem vai apresentar ao cliente: claro, objetivo,
   sem jargão desnecessário, com justificativa de negócio.

10. **Honestidade de lacunas.** Se o briefing não respondeu algo necessário, declare a lacuna e a
    suposição adotada — não invente certezas.
