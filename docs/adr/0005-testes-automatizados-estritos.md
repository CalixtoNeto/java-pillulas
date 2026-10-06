# ADR-0005: Testes automatizados estritos como portão de qualidade

- **Status:** aceito
- **Data:** 2026-10-05

## Contexto
Sem leitura exaustiva do código gerado, o comportamento esperado precisa estar codificado em testes que o próprio agente consiga executar.

## Decisão
- TDD: teste falhando primeiro, depois implementação, depois refatoração.
- `npm run test:ci` roda Karma/Jasmine headless com cobertura. Piso: statements 80%, functions 80%, lines 80%, branches 70% (`karma.conf.js`). O piso só sobe.
- Testes usam fakes nomeados e não dependem de rede (F.I.R.S.T.).
- Teste de contrato do conteúdo (`licoes-contrato.spec.ts`) valida `licoes.json`: ids únicos, resposta entre as opções, ADR completo, fonte https.
- `npm run verify` (lint + testes + build) é o mesmo que o CI executa.

## Consequências
- Um agente consegue validar sozinho as próprias alterações.
- Exemplo concreto: ao adicionar o bloco de ADR na lição, um teste existente pegou a regressão (bloco renderizado fora do `@if`, quebrando a página "não encontrada").
- Cobertura mede execução, não qualidade de asserção; revisão humana dos testes continua necessária.

## Alternativas consideradas
Testes e2e pesados (lentos para o ciclo do agente); sem piso de cobertura (regride silenciosamente).
