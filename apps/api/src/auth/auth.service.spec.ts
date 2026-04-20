import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';

class FakeJwtService {
  public async signAsync(payload: { sub: string }): Promise<string> {
    return `token-${payload.sub}`;
  }
}

describe('AuthService', () => {
  it('generates token for approved domain', async () => {
    const service: AuthService = new AuthService(new FakeJwtService() as unknown as JwtService);
    await expect(service.login({ email: 'dev@javapillulas.dev', password: '123456' })).resolves.toEqual({
      accessToken: 'token-dev@javapillulas.dev',
    });
  });
});
