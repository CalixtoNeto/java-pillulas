# ADR-0004: Governar por restrições e métricas executáveis, não por revisão linha a linha

- **Status:** aceito
- **Data:** 2026-10-05

## Contexto
Com agentes de IA gerando código em volume e velocidade, ler cada linha não escala. A posição discutida na comunidade, atribuída a Robert C. Martin (Uncle Bob), é confiar em diretrizes rígidas, contratos e restrições estruturais verificadas por máquina. Humanos revisam decisões (ADRs, contratos, testes), não sintaxe.

## Decisão
O ESLint (`eslint.config.mjs`) é o contrato, e o CI falha ao violá-lo:

| Restrição | Limite |
|---|---|
| Linhas por função | 20 |
| Linhas por arquivo | 150 |
| Complexidade ciclomática | 5 |
| Parâmetros / profundidade de aninhamento | 3 / 2 |
| Imports entre camadas | conforme ADR-0003 |

Templates longos vão para arquivos `.html`; lógica de decisão vira função pura testável.

## Consequências
- Limites pequenos mantêm o contexto dentro da janela de atenção de um agente e tornam edições cirúrgicas.
- Na primeira aplicação houve apenas 2 violações no código existente, ambas em `licao.component`, corrigidas por extração (template para `.html`, `classeDaOpcao` para função pura).
- Risco: métricas viram alvo (Lei de Goodhart). Mitigação: mudar limites por ADR, nunca contornar com `eslint-disable`.
- Hipótese a medir: tempo de revisão humana por PR e taxa de defeitos pós-merge (ver `docs/estudo/`).

## Alternativas consideradas
Revisão manual exaustiva (não escala); apenas convenções em texto (não verificáveis).
