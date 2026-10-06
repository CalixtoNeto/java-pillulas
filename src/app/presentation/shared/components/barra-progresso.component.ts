import { Component, input, computed } from '@angular/core';

/**
 * Barra de progresso customizada — Angular Material MatProgressBar
 * não oferece controle suficiente de cor dinâmica por Tailwind.
 *
 * Exemplo:
 *   <app-barra-progresso [concluidas]="3" [total]="10" />
 */
@Component({
  selector: 'app-barra-progresso',
  standalone: true,
  template: `
    <div class="w-full">
      <div class="flex justify-between text-xs text-gray-400 mb-1 font-mono">
        <span>{{ concluidas() }}/{{ total() }} lições</span>
        <span>{{ percentual() }}%</span>
      </div>
      <div class="h-2 bg-white/10 rounded-full overflow-hidden">
        <div
          class="h-full bg-java-orange rounded-full transition-all duration-500"
          [style.width.%]="percentual()">
        </div>
      </div>
    </div>
  `,
})
export class BarraProgressoComponent {
  readonly concluidas = input.required<number>();
  readonly total = input.required<number>();

  readonly percentual = computed(() => {
    if (this.total() === 0) return 0;
    return Math.round((this.concluidas() / this.total()) * 100);
  });
}
