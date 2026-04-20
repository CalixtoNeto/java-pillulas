import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'node',
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: 'tsconfig.spec.json' }],
  },
  moduleNameMapper: {
    '^@java-pillulas/shared-models$': '<rootDir>/libs/shared-models/src/index.ts',
    '^@java-pillulas/lesson-domain$': '<rootDir>/libs/lesson-domain/src/index.ts',
    '^@java-pillulas/progress-domain$': '<rootDir>/libs/progress-domain/src/index.ts',
    '^@java-pillulas/gamification-domain$': '<rootDir>/libs/gamification-domain/src/index.ts',
    '^@java-pillulas/auth-domain$': '<rootDir>/libs/auth-domain/src/index.ts',
  },
};

export default config;
