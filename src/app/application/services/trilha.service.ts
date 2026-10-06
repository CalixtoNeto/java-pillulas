import { Injectable, computed, inject } from '@angular/core';
import { LicaoService } from './licao.service';
import { ProgressoService } from './progresso.service';
import { Trilha } from '../../domain/trilha.model';

// Mapa estático de categoria → metadados visuais
// Mantido aqui para evitar lógica de apresentação nos componentes
const META_DE_CATEGORIA: Record<string, { icone: string; cor: string }> = {
  'OOP':         { icone: 'account_tree',   cor: 'text-blue-400' },
  'Collections': { icone: 'list_alt',        cor: 'text-green-400' },
  'Streams':     { icone: 'water',           cor: 'text-cyan-400' },
  'Generics':    { icone: 'category',        cor: 'text-purple-400' },
  'Exceptions':  { icone: 'error_outline',   cor: 'text-red-400' },
  'Threads':     { icone: 'sync',            cor: 'text-yellow-400' },
  'Lambdas':     { icone: 'functions',       cor: 'text-java-orange' },
  'Design Patterns': { icone: 'architecture', cor: 'text-pink-400' },
};

const META_PADRAO = { icone: 'book', cor: 'text-gray-400' };

/**
 * Deriva trilhas a partir das lições carregadas.
 * Evita duplicar dados — categoria é fonte única da verdade.
 *
 * Exemplo:
 *   const trilhas = inject(TrilhaService).trilhas();
 */
@Injectable({ providedIn: 'root' })
export class TrilhaService {
  private readonly licaoService = inject(LicaoService);
  private readonly progressoService = inject(ProgressoService);

  readonly trilhas = computed<Trilha[]>(() =>
    this.licaoService.categorias().map((cat) => this.construirTrilha(cat))
  );

  private construirTrilha(categoria: string): Trilha {
    const licoesDaCategoria = this.licaoService.buscarPorCategoria(categoria);
    const concluidas = this.progressoService.licoesConcluidas();
    const licoesConcluidas = licoesDaCategoria.filter((l) =>
      concluidas.includes(l.id)
    ).length;

    const meta = META_DE_CATEGORIA[categoria] ?? META_PADRAO;

    return {
      nome: categoria,
      categoria,
      icone: meta.icone,
      totalDeLicoes: licoesDaCategoria.length,
      licoesConcluidas,
      corDestaque: meta.cor,
    };
  }
}
