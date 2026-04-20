import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { validateCredentials } from '@java-pillulas/auth-domain';
import { LoginDto } from './dto/login.dto';

interface LoginResponse {
  accessToken: string;
}

@Injectable()
export class AuthService {
  public constructor(private readonly jwtService: JwtService) {}

  public async login(payload: LoginDto): Promise<LoginResponse> {
    validateCredentials(payload.email, payload.password);
    if (!payload.email.endsWith('@javapillulas.dev')) {
      throw new UnauthorizedException(
        `Invalid email domain: ${payload.email}. Expected shape: *@javapillulas.dev.`,
      );
    }
    return { accessToken: await this.jwtService.signAsync({ sub: payload.email }) };
  }
}
