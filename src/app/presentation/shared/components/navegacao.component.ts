import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ProgressoService } from '../../../application/services/progresso.service';

/**
 * Barra de navegação fixa — presente em todas as rotas.
 * Exibe XP no canto direito para reforço de gamificação constante.
 */
@Component({
  selector: 'app-navegacao',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatIconModule, MatButtonModule],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-java-surface border-b border-white/10">
      <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

        <a routerLink="/dashboard" class="flex items-center gap-2 text-java-orange font-mono font-bold text-lg">
          <mat-icon>coffee</mat-icon>
          Java Pílulas
        </a>

        <div class="flex items-center gap-4">
          <a routerLink="/dashboard"
             routerLinkActive="text-java-orange"
             class="text-gray-400 hover:text-white transition-colors text-sm font-sans">
            Dashboard
          </a>

          <div class="flex items-center gap-1 bg-java-card px-3 py-1 rounded-full">
            <mat-icon class="text-java-orange text-sm" style="font-size:16px;width:16px;height:16px">
              bolt
            </mat-icon>
            <span class="text-java-orange font-mono font-bold text-sm">
              {{ progressoService.xpTotal() }} XP
            </span>
          </div>
        </div>

      </div>
    </nav>
  `,
})
export class NavegacaoComponent {
  readonly progressoService = inject(ProgressoService);
}
