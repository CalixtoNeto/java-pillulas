# ADR-0002: SPA Angular estática, sem backend, hospedada no GitHub Pages

- **Status:** aceito
- **Data:** 2026-10-05

## Contexto
O repositório original era um monorepo Nx com API NestJS, Prisma e banco. Para um app de estudo individual isso gera custo de hospedagem e manutenção sem benefício. Meta: custo zero.

## Decisão
- Apenas Angular 19 (standalone + signals). Conteúdo em `public/assets/db/licoes.json`; progresso e XP no `localStorage`.
- Roteamento por hash (`withHashLocation`) para não exigir fallback de SPA.
- Deploy via GitHub Actions para GitHub Pages (`--base-href /java-pillulas/`).
- Removidos: Supabase, NestJS, Prisma, Vercel.

## Consequências
- Custo zero e deploy a cada push na `main`.
- Sem login nem sincronização entre dispositivos; o progresso é por navegador.
- Se sincronização virar requisito, o ponto de extensão são as portas de `application/ports` (ADR-0003), sem tocar em `domain`.

## Alternativas consideradas
Vercel (também gratuito, mas exige conta e configuração extra); manter Supabase (credenciais e complexidade sem necessidade).
