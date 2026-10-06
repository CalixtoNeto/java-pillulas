# Estudo: restrições, métricas e testes estritos na era da IA

> Nota de fontes: as ideias abaixo foram colhidas de discussões da comunidade atribuídas a Robert C. Martin (Uncle Bob). Antes de publicar, confirme as citações nas fontes primárias (blog, livros, palestras) e cite-as; este documento é um estudo, não uma transcrição.

## A tese
Com agentes de IA gerando código rápido e em volume, a revisão linha a linha perde eficiência. A alternativa é deslocar a confiança de "ler tudo" para "verificar por máquina":

1. **Arquitetura de restrições e métricas**: regras estruturais executáveis (camadas, tamanho, complexidade).
2. **Testes automatizados estritos**: TDD e suítes robustas validam comportamento sem auditoria manual de cada bloco.

## Como este projeto implementa
| Ideia | Mecanismo no repositório | ADR |
|---|---|---|
| Regra de Dependência (DIP) | `no-restricted-imports` por camada | 0003 |
| Funções/arquivos curtos | `max-lines-per-function` 20, `max-lines` 150 | 0004 |
| Baixa complexidade | `complexity` 5, `max-depth` 2, `max-params` 3 | 0004 |
| Testes como trava de segurança | Karma + piso de cobertura no CI | 0005 |
| Contrato do conteúdo | `licoes-contrato.spec.ts` | 0005 |
| Contexto para agentes | `AGENTS.md` + `docs/adr/` | 0001 |

## Evidência coletada até agora (n=1, anedótica)
- Ao ligar as regras no código existente: 2 violações em ~1700 linhas, ambas num componente com template inline longo.
- Ao refatorar, um teste existente detectou uma regressão de template na hora. Sem teste, só apareceria no navegador.
- Obrigações extras surgiram: o limite de 150 linhas empurrou o template para `.html` (separação de responsabilidades "de graça").

## Benefícios esperados (hipóteses)
- Menos tempo de revisão humana por PR, com foco em ADRs, contratos e testes.
- Edições de IA mais cirúrgicas: arquivos pequenos cabem inteiros no contexto.
- Regressões arquiteturais bloqueadas no CI, não na revisão.
- Onboarding: as regras estão no código, não na memória das pessoas.

## Riscos e críticas
- **Goodhart**: otimizar a métrica em vez do objetivo (funções de 20 linhas ilegíveis, `eslint-disable`). Mitigar: proibir desativações e revisar limites por ADR.
- **Cobertura não é qualidade**: testes sem asserção boa passam no piso. Mitigar: mutation testing (ex.: Stryker) como evolução.
- **Restrições não pegam tudo**: lógica de negócio incorreta, segurança, UX. Humanos seguem revisando decisões, não sintaxe.
- **Custo inicial**: configurar e manter regras e testes.

## Experimentos para medir
Registre por PR (planilha simples ou arquivo `docs/estudo/medicoes.csv`):

| Métrica | Como medir |
|---|---|
| Tempo de revisão humana | minutos do primeiro comentário ao merge |
| Violações pegas pelo CI | contagem de falhas de lint/teste por PR |
| Defeitos pós-merge | bugs corrigidos em até 7 dias |
| Ciclos do agente até verde | tentativas de `npm run verify` por tarefa |
| Cobertura e mutation score | relatório do CI |

Comparação sugerida: 10 mudanças com gate ativo e revisão leve versus 10 com revisão linha a linha, mesma complexidade.

## Próximos passos
- Adicionar mutation testing.
- Adicionar teste arquitetural em Jasmine que lê os imports (segunda linha de defesa além do ESLint).
- Registrar as medições e revisar os limites em ADRs novos.
