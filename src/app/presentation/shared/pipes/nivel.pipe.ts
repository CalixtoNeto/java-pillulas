import { Pipe, PipeTransform } from '@angular/core';
import { NivelDificuldade } from '../../../domain/licao.model';

/**
 * Transforma o valor interno do nível em label + classe CSS para badge.
 * Centraliza o mapeamento para evitar duplicação nos templates.
 *
 * Exemplo:
 *   {{ 'intermediario' | nivelLabel }}  => 'Intermediário'
 */
@Pipe({ name: 'nivelLabel', standalone: true })
export class NivelLabelPipe implements PipeTransform {
  private readonly rotulos: Record<NivelDificuldade, string> = {
    iniciante:     'Iniciante',
    intermediario: 'Intermediário',
    avancado:      'Avançado',
  };

  transform(nivel: NivelDificuldade): string {
    return this.rotulos[nivel] ?? nivel;
  }
}

/**
 * Retorna classe Tailwind de cor para cada nível de dificuldade.
 *
 * Exemplo:
 *   [class]="'avancado' | nivelCor"  => 'text-red-400'
 */
@Pipe({ name: 'nivelCor', standalone: true })
export class NivelCorPipe implements PipeTransform {
  private readonly cores: Record<NivelDificuldade, string> = {
    iniciante:     'text-green-400 bg-green-400/10',
    intermediario: 'text-yellow-400 bg-yellow-400/10',
    avancado:      'text-red-400 bg-red-400/10',
  };

  transform(nivel: NivelDificuldade): string {
    return this.cores[nivel] ?? 'text-gray-400';
  }
}
