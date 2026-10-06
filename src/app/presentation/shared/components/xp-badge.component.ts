import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

/**
 * Badge reutilizável de XP/pontuação.
 * Usado no dashboard e nos cards de trilha para consistência visual.
 *
 * Exemplo:
 *   <app-xp-badge [valor]="150" [rotulo]="'XP Total'" />
 */
@Component({
  selector: 'app-xp-badge',
  standalone: true,
  imports: [MatIconModule],
  template: `
    <div class="flex flex-col items-center gap-1">
      <div class="flex items-center gap-1">
        <mat-icon class="text-java-orange" style="font-size:20px;width:20px;height:20px">
          {{ icone() }}
        </mat-icon>
        <span class="font-mono font-bold text-2xl text-white">{{ valor() }}</span>
      </div>
      <span class="text-xs text-gray-400 font-sans uppercase tracking-widest">{{ rotulo() }}</span>
    </div>
  `,
})
export class XpBadgeComponent {
  readonly valor = input.required<number>();
  readonly rotulo = input.required<string>();
  readonly icone = input<string>('bolt');
}
