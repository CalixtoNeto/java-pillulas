import { Licao } from '../../domain/licao.model';

/**
 * Contrato de acesso a dados de lições.
 * Duas implementações existem: Supabase (produção) e JSON local (desenvolvimento).
 * LicaoService depende desta interface — nunca das implementações diretamente.
 *
 * Exemplo:
 *   providers: [{ provide: LICAO_REPOSITORIO, useClass: JsonLocalLicaoRepositorio }]
 */
export interface LicaoRepositorio {
  buscarTodas(): Promise<Licao[]>;
}

/**
 * Token de injeção tipado — evita usar string mágica como chave de DI.
 * Importado pelo app.config para registrar a implementação correta por ambiente.
 */
import { InjectionToken } from '@angular/core';
export const LICAO_REPOSITORIO = new InjectionToken<LicaoRepositorio>('LicaoRepositorio');
