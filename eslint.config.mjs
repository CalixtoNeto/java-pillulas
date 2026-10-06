// Arquitetura de restrições: as regras abaixo são o contrato — quem viola (humano ou IA) quebra o CI.
import tseslint from 'typescript-eslint';

const proibir = (...grupos) => ({
  'no-restricted-imports': ['error', { patterns: grupos.map(([group, message]) => ({ group: [group], message })) }],
});

export default tseslint.config(
  { ignores: ['dist/**', '.angular/**', 'coverage/**', 'node_modules/**'] },
  ...tseslint.configs.recommended,
  {
    // Métricas estruturais (contexto curto para humanos e agentes de IA)
    files: ['src/**/*.ts'],
    ignores: ['**/*.spec.ts'],
    rules: {
      'max-lines-per-function': ['error', { max: 20, skipBlankLines: true, skipComments: true }],
      'max-lines': ['error', { max: 150, skipBlankLines: true, skipComments: true }],
      complexity: ['error', 5],
      'max-params': ['error', 3],
      'max-depth': ['error', 2],
    },
  },
  {
    // Regra de Dependência: domain não conhece ninguém, nem o framework
    files: ['src/app/domain/**/*.ts'],
    rules: proibir(
      ['@angular/*', 'domain é puro: sem framework'],
      ['**/application/**', 'domain não depende de application'],
      ['**/infrastructure/**', 'domain não depende de infrastructure'],
      ['**/presentation/**', 'domain não depende de presentation'],
    ),
  },
  {
    files: ['src/app/application/**/*.ts'],
    rules: proibir(
      ['**/infrastructure/**', 'application depende de portas (DIP), nunca de infrastructure'],
      ['**/presentation/**', 'application não depende de presentation'],
      ['@angular/common/http', 'I/O pertence a infrastructure'],
    ),
  },
  {
    files: ['src/app/infrastructure/**/*.ts'],
    rules: proibir(['**/presentation/**', 'infrastructure não depende de presentation']),
  },
  {
    files: ['src/app/presentation/**/*.ts'],
    rules: proibir(['**/infrastructure/**', 'presentation usa application; infra só no composition root']),
  },
);
