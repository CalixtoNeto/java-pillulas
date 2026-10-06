# Índice das "Pílulas de Java" (Wanderlei Souza)

Autor: Wanderlei Souza, https://www.linkedin.com/in/wandi/ . Este índice lista apenas números e títulos, coletados em 2026-10-05 do perfil público do autor. O conteúdo de cada post pertence a ele: cada lição deve ser reescrita em palavras próprias e manter a `fonte` (ADR-0006).

Status: `pendente` (sem lição-ADR ainda) ou `feita`.

## Streams e lambdas (#91 a #103)
| # | Título | Status |
|---|---|---|
| 103 | Quando o pipeline precisa lembrar (extra de Streams) | pendente |
| 102 | Quando map não basta | pendente |
| 101 | Ordenar e trazer os n primeiros | pendente |
| 100 | Agrupar sem for aninhado | pendente |
| 99 | Como um stream volta a ser uma lista | pendente |
| 98 | Filter escolhe, map transforma | pendente |
| 97 | Aquele em que o loop vence o stream | pendente |
| 96 | Variável guarda valor, Supplier guarda comportamento | pendente |
| 95 | Sua interface funcional própria precisa justificar a existência | pendente |
| 94 | Function<Integer, Integer>: a lambda parece simples, mas o boxing está escondido | pendente |
| 93 | Quando uma lambda merece virar method reference | pendente |
| 92 | Predicate não é um if com roupa nova | pendente |
| 91 | Sua lambda cabe em uma linha? Se não cabe, ela não deveria ser uma lambda | pendente |

## Segurança e serialização (#88 a #90)
| # | Título | Status |
|---|---|---|
| 90 | Criptografia não é lugar para criatividade | pendente |
| 89 | Desserialização não é parsing | pendente |
| 88 | Auditoria de regra de negócio com marker annotation e Spring AOP | pendente |

## Enums, generics e testes (#76 a #87)
| # | Título | Status |
|---|---|---|
| 87 | Enums não são extensíveis, mas o design pode ser | pendente |
| 86 | Parametrize a chave, não o container | pendente |
| 85 | Máquinas de estado em Java com EnumMap sem if espalhado | pendente |
| 84 | EnumSet é a escolha natural para modelar permissões | pendente |
| 83 | CAP#1, o erro estranho dos wildcards | pendente |
| 82 | ParameterizedTypeReference, quando .class não basta | pendente |
| 81 | PECS, Producer Extends Consumer Super | pendente |
| 80 | Datafaker e Instancio, massa de teste com realismo e estrutura | pendente |
| 79 | Listas rápidas para testes melhores | pendente |
| 78 | Transforme suposição em checagem | pendente |
| 77 | O cast que parece seguro, mas não é | pendente |
| 76 | Comparable e Comparator: ordenação fluida sem armadilhas | pendente |

## Objetos, equals/hashCode e exceções (#50 a #75)
| # | Título | Status |
|---|---|---|
| 75 | Você copiou o objeto ou apenas a referência? | pendente |
| 74 | O erro "inofensivo" no toString() que pode disparar SQL e travar seus logs | pendente |
| 73 | Quando o contains() mente: o contrato entre equals e hashCode | pendente |
| 72 | O bug silencioso entre sobrecarga e sobrescrita em equals | pendente |
| 71 | Nem toda exceção merece uma segunda chance | pendente |
| 70 | Result Pattern, quando o erro faz parte da resposta | pendente |
| 69 | O Elasticsearch removeu catch(Throwable). O Pulsar adicionou. Os dois estavam certos | pendente |
| 68 | Quando o legado grita, o log não precisa repetir | pendente |
| 67 | Quando o finally interrompe a propagação da exceção | pendente |
| 66 | Checked exceptions em lambdas não desaparecem. Elas apenas mudam de lugar | pendente |
| 65 | InterruptedException não é ruído: é um pedido de cancelamento cooperativo | pendente |
| 64 | Em CompletableFuture, erro também é resultado | pendente |
| 63 | Java 26 fala HTTP/3 | pendente |
| 62 | e.getMessage() parece inofensivo. Parece | pendente |
| 61 | Catch genérico não trata erro. Ele enterra evidência | pendente |
| 60 | Fail Fast: falhe cedo, falhe claro | pendente |
| 59 | ConcurrentModificationException pode não ter nada de concorrência | pendente |
| 58 | Log and throw, o antipadrão que multiplica seu custo de observabilidade | pendente |
| 57 | A IDE gerou um catch vazio. Você aceitou | pendente |
| 56 | Cast sem verificação derruba produção | pendente |
| 55 | Exceção legítima não viaja sem causa | pendente |
| 54 | Quando a exceção certa depende de uma decisão do time, não do compilador | pendente |
| 53 | "Invalid payload" é o novo NullPointerException | pendente |
| 52 | Por que Spring, Hibernate e JPA preferem unchecked exceptions? | pendente |
| 51 | Exceção não é regra de negócio | pendente |
| 50 | Uma palavra esquecida pode causar vazamento de memória: static | pendente |

## Entre #13 e #22
| # | Título | Status |
|---|---|---|
| 22 | Por que @Enumerated(ORDINAL) corrompe seus dados silenciosamente | pendente |
| 21 | Pare de espalhar static final sem tipos semânticos: use enum | pendente |
| 20 | Sequenced Collections: o update que arrumou o caos | pendente |
| 19 | Builders e Factory Methods: a criação deve falar por si (Builders, parte 3) | pendente |
| 18 | Builders com ordem guiada e instâncias realmente imutáveis (parte 2) | pendente |
| 17 | O erro invisível nos Builders: mutabilidade disfarçada de elegância | pendente |
| 16 | Testes parametrizados de classe no novo JUnit 6 | pendente |
| 15 | Uma alternativa aos construtores são os métodos de fábrica estáticos | pendente |
| 14 | Sempre leia as letras miúdas dos Collectors | pendente |
| 13 | Nunca bloquear chamadas em código assíncrono | pendente |

## Sem número (anteriores a #13, o autor contou cerca de 12)
Optional.or() para aninhar fallbacks; Evitando NPE; HashMap não é thread-safe; MultiValueMap (Spring); ThreadLocalRandom; @Scheduled fritando CPU (Spring); Mocks simplificam mas não mostram a realidade (Spring); Try-with-resources; Não crie objetos desnecessariamente; Compact Object Headers (Java 25); HashMaps não esquecem jamais.

## Fora do escopo Java
- Pílulas de Banco de Dados #01: Pare de usar LIMIT para economizar em bancos de dados colunares.
- Posts avulsos: edição extra "Emotional damage" (The Java Story), Spring Boot 4.1, aniversário do Java.

## Lacunas
- **#23 a #49**: a busca do LinkedIn para em #50 (teto de resultados). Faltam coletar.
- Cerca de 12 sem número foram vistos só parcialmente.
