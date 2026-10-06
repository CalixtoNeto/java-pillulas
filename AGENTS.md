# Guia para agentes de IA

Leia `docs/adr/` antes de mudar estrutura. Resumo executável:

- Camadas: `domain` <- `application` <- `infrastructure` / `presentation` (ADR-0003). `domain` não importa Angular.
- Limites (ADR-0004): função até 20 linhas, arquivo até 150, complexidade até 5. Não use `eslint-disable`.
- TDD (ADR-0005): escreva o teste primeiro. Antes de concluir rode `npm run verify`.
- Conteúdo (ADR-0006): nunca copie posts de terceiros; reescreva e preencha `fonte`.
- Mudou uma decisão? Crie um novo ADR em vez de editar um aceito.
