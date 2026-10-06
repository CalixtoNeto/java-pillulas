# ADR-0003: Clean Architecture em quatro camadas com Regra de Dependência

- **Status:** aceito
- **Data:** 2026-10-05

## Contexto
SRP e DIP (Robert C. Martin) só se mantêm ao longo do tempo se forem verificados. Convenção de pastas sem verificação erode.

## Decisão
```
src/app/
├── domain/          # entidades e regras puras; não importa Angular nem outras camadas
├── application/     # serviços/casos de uso e portas (interfaces); não importa infrastructure
├── infrastructure/  # adaptadores (HTTP/JSON, localStorage); implementam as portas
└── presentation/    # componentes, rotas, pipes; usam application
app.config.ts        # composition root: único lugar que liga porta -> adaptador
```
As dependências apontam sempre para dentro. A regra é imposta por `no-restricted-imports` no ESLint (ADR-0004).

## Consequências
- Trocar a fonte de dados (JSON para API) afeta só `infrastructure` e `app.config.ts`.
- `domain` testável sem TestBed.
- Custo: mais pastas e indireção para um app pequeno; aceito por ser objetivo de estudo.

## Alternativas consideradas
Estrutura por feature sem camadas (mais simples, mas não demonstra nem valida a regra de dependência).
