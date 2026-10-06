import { Injectable, signal, computed, inject } from '@angular/core';
import { LICAO_REPOSITORIO } from '../ports/licao-repositorio';
import { Licao } from '../../domain/licao.model';

/**
 * Gerencia o estado reativo das lições, independente da fonte de dados.
 * A fonte é injetada via LICAO_REPOSITORIO — Supabase em prod, JSON em dev.
 *
 * Exemplo:
 *   const licoes = inject(LicaoService).licoes;
 *   effect(() => console.log(licoes()));
 */
@Injectable({ providedIn: 'root' })
export class LicaoService {
  private readonly repositorio = inject(LICAO_REPOSITORIO);

  readonly licoes = signal<Licao[]>([]);
  readonly carregando = signal(false);
  readonly erroDeCarregamento = signal<string | null>(null);

  // Categorias únicas derivadas das lições carregadas — evita query extra
  readonly categorias = computed(() =>
    [...new Set(this.licoes().map((l) => l.categoria))]
  );

  async carregarLicoes(): Promise<void> {
    if (this.licoes().length > 0) return; // cache — evita round-trip desnecessário

    this.carregando.set(true);
    this.erroDeCarregamento.set(null);

    try {
      const licoes = await this.repositorio.buscarTodas();
      this.licoes.set(licoes);
    } catch (erro) {
      const mensagem = erro instanceof Error ? erro.message : String(erro);
      this.erroDeCarregamento.set(`Falha ao carregar lições: ${mensagem}`);
    } finally {
      this.carregando.set(false);
    }
  }

  buscarPorCategoria(categoria: string): Licao[] {
    return this.licoes().filter((l) => l.categoria === categoria);
  }

  buscarPorId(id: number): Licao | undefined {
    return this.licoes().find((l) => l.id === id);
  }
}
