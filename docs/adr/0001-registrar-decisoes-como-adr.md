# ADR-0001: Registrar decisões de arquitetura como ADRs

- **Status:** aceito
- **Data:** 2026-10-05

## Contexto
O projeto tem dois objetivos: ensinar Java e servir de laboratório para estudar arquitetura com IA. Decisões tomadas sem registro viram conhecimento tácito e são refeitas a cada sessão (humana ou de agente).

## Decisão
Toda decisão estrutural vira um arquivo `docs/adr/NNNN-titulo.md` seguindo `0000-template.md`. Decisões aceitas não são editadas: são substituídas por um novo ADR.

## Consequências
- Histórico auditável e material direto para posts.
- Agentes de IA leem `docs/adr/` e `AGENTS.md` como contexto de projeto.
- Custo: disciplina de escrever poucas linhas por decisão.

## Alternativas consideradas
Wiki externa (desatualiza e fica fora do repositório); comentários no código (não capturam o "porquê" global).
