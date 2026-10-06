# Pílulas Java como ADRs

Fluxo para transformar um post de "Java Pílulas" em lição:

1. Leia o post e anote URL e autor.
2. Reescreva com suas palavras no molde abaixo (sem copiar o texto original).
3. Acrescente a entrada em `public/assets/db/licoes.json` (próximo `id`).
4. Rode `npm run verify`. O teste de contrato valida a estrutura.

```json
{
  "id": 31,
  "titulo": "…",
  "categoria": "OOP",
  "nivel": "iniciante",
  "explicacao": "Resumo em 2-3 frases.",
  "trechoDecodigo": "// exemplo curto (até 20 linhas)",
  "pergunta": "…",
  "opcoes": ["A", "B", "C", "D"],
  "respostaCorreta": "B",
  "adr": {
    "contexto": "Qual problema motiva a decisão?",
    "decisao": "O que fazer em Java e por quê.",
    "consequencias": "Ganhos e custos.",
    "alternativas": "O que se descarta."
  },
  "fonte": { "autor": "Wanderlei Souza", "url": "https://www.linkedin.com/posts/…" }
}
```

As lições 1 a 3 já têm ADR de exemplo (conteúdo autoral, sem `fonte`).
