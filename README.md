# Java Pílulas

App Angular para estudar Java em pílulas, no estilo Duolingo (XP, trilhas, quiz). As pílulas são compiladas como **ADRs** (Contexto, Decisão, Consequências). O projeto também é um laboratório de **arquitetura de restrições e testes estritos** para código gerado por IA.

Custo zero: SPA estática, sem backend, publicada no GitHub Pages.

## Comandos

```bash
npm install
npm start          # http://localhost:4200
npm run verify     # lint + testes com cobertura + build (o mesmo do CI)
```

## Documentação

- [`docs/adr/`](docs/adr): decisões de arquitetura (ADR-0001 a 0006)
- [`docs/adr/java/`](docs/adr/java/README.md): como transformar um post em lição-ADR
- [`docs/estudo/`](docs/estudo/restricoes-e-testes-na-era-da-ia.md): estudo dos benefícios e plano de medição
- [`docs/posts/`](docs/posts): rascunhos de posts
- [`AGENTS.md`](AGENTS.md): regras para agentes de IA

## Estrutura

```
src/app/
├── domain/          # modelos e regras puras
├── application/     # serviços e portas (interfaces)
├── infrastructure/  # adaptadores: JSON via HTTP
├── presentation/    # componentes, rotas, pipes
└── app.config.ts    # composition root
public/assets/db/licoes.json   # conteúdo
```

As camadas e limites (função 20 linhas, arquivo 150, complexidade 5) são impostos por `eslint.config.mjs`.

## Deploy (GitHub Pages)

1. No repositório: **Settings, Pages, Source: GitHub Actions**.
2. Push na `main`: o workflow `.github/workflows/ci-deploy.yml` roda lint, testes e build e publica.
3. URL: `https://<usuario>.github.io/java-pillulas/`.

## Gamificação

| Ação | XP |
|---|---|
| Completar lição | +10 |
| Acertar quiz | +20 |

Progresso salvo no `localStorage` do navegador.
