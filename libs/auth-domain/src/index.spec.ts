import { validateCredentials } from './index';

describe('validateCredentials', () => {
  it('accepts valid credentials', () => {
    expect(() => validateCredentials('admin@local.dev', 'secret1')).not.toThrow();
  });

  it('fails for short password', () => {
    expect(() => validateCredentials('admin@local.dev', '123')).toThrow('Invalid password length: 3');
  });
});
