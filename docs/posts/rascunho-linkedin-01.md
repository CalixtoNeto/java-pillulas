# Rascunho de post (LinkedIn)

**Parei de revisar código de IA linha por linha. Troquei por três coisas.**

Quando agentes escrevem código em volume, ler cada linha não escala. Em um app de estudo de Java (Angular, deploy gratuito), fiz o experimento:

1. **Restrições executáveis**: funções de até 20 linhas, arquivos de até 150, complexidade 5 e a Regra de Dependência verificada por lint. Quebrou, o CI falha.
2. **Testes estritos**: TDD, piso de cobertura e um teste de contrato do conteúdo.
3. **Decisões registradas em ADRs**: o humano revisa o "porquê", a máquina verifica o "como".

Resultado do primeiro dia: 2 violações em 1.700 linhas, e um teste pegou na hora uma regressão que eu mesmo introduzi.

Limites: cobertura não é qualidade, e métrica vira alvo (Goodhart). Por isso o próximo passo é mutation testing.

Repositório: https://github.com/CalixtoNeto/java-pillulas

#Java #CleanArchitecture #IA #TDD #ADR
