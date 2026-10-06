import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { LicaoRepositorio } from '../application/ports/licao-repositorio';
import { Licao } from '../domain/licao.model';

/**
 * Lê lições de assets/db/licoes.json — zero dependências externas.
 * Permite rodar e testar o app sem conta no Supabase.
 *
 * O HttpClient resolve o caminho relativo ao base href da aplicação,
 * então 'assets/db/licoes.json' funciona tanto em ng serve quanto em ng build.
 *
 * Exemplo:
 *   providers: [{ provide: LICAO_REPOSITORIO, useClass: JsonLocalLicaoRepositorio }]
 */
@Injectable()
export class JsonLocalLicaoRepositorio implements LicaoRepositorio {
  private static readonly CAMINHO_JSON = 'assets/db/licoes.json';

  constructor(private readonly http: HttpClient) {}

  async buscarTodas(): Promise<Licao[]> {
    // firstValueFrom converte Observable → Promise sem precisar de async pipe
    const licoes = await firstValueFrom(
      this.http.get<Licao[]>(JsonLocalLicaoRepositorio.CAMINHO_JSON)
    );
    return licoes ?? [];
  }
}
