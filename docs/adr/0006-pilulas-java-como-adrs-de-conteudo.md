# ADR-0006: Compilar as "Java Pílulas" como ADRs de conteúdo, com atribuição

- **Status:** aceito
- **Data:** 2026-10-05

## Contexto
O objetivo é estudar Java a partir das pílulas publicadas por Wanderlei Souza no LinkedIn, no formato de decisões de design (Contexto, Decisão, Consequências, Alternativas) mais um quiz.

## Decisão
- Cada pílula é uma entrada de `licoes.json` com o campo opcional `adr` e a `fonte` (autor + URL do post).
- O texto é reescrito em palavras próprias a partir do post; o post não é copiado. A `fonte` é obrigatória quando a ideia vem de terceiros.
- Processo de curadoria em `docs/adr/java/README.md`.

## Consequências
- Estudo ativo (reescrever e criar o quiz) e respeito à autoria.
- O LinkedIn exige login; a coleta dos posts é manual (colar URL e texto), não automática.

## Alternativas consideradas
Copiar os posts integralmente (direitos autorais); scraping do LinkedIn (contra os termos de uso e frágil).
