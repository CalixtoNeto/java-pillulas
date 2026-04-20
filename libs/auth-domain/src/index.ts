/**
 * Intenção: validar credenciais mínimas antes de iniciar fluxo de autenticação.
 * Exemplo: `validateCredentials('admin@local.dev', '123456')`.
 */
export function validateCredentials(email: string, password: string): void {
  if (!email.includes('@')) {
    throw new Error(`Invalid email: ${email}. Expected shape: local@domain.`);
  }
  if (password.length < 6) {
    throw new Error(`Invalid password length: ${password.length}. Expected shape: >= 6 characters.`);
  }
}
