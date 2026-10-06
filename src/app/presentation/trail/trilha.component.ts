import { Component, inject, OnInit, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { LicaoService } from '../../application/services/licao.service';
import { ProgressoService } from '../../application/services/progresso.service';
import { BarraProgressoComponent } from '../shared/components/barra-progresso.component';
import { NivelLabelPipe, NivelCorPipe } from '../shared/pipes/nivel.pipe';
import { Licao } from '../../domain/licao.model';

@Component({
  selector: 'app-trilha',
  standalone: true,
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    BarraProgressoComponent,
    NivelLabelPipe,
    NivelCorPipe,
  ],
  template: `
    <div class="max-w-3xl mx-auto px-4 py-8">

      <!-- Breadcrumb -->
      <a routerLink="/dashboard"
         class="flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
        <mat-icon style="font-size:16px;width:16px;height:16px">arrow_back</mat-icon>
        Dashboard
      </a>

      <!-- Header da trilha -->
      <div class="mb-8">
        <h1 class="font-mono text-3xl font-bold text-white mb-2">{{ categoria() }}</h1>
        <p class="text-gray-400 text-sm">{{ licoesNaTrilha().length }} lições disponíveis</p>

        @if (licoesNaTrilha().length > 0) {
          <div class="mt-4">
            <app-barra-progresso
              [concluidas]="totalConcluidas()"
              [total]="licoesNaTrilha().length" />
          </div>
        }
      </div>

      <!-- Lista de lições -->
      <div class="flex flex-col gap-3">
        @for (licao of licoesNaTrilha(); track licao.id; let i = $index) {
          <a
            [routerLink]="['/licao', licao.id]"
            class="bg-java-surface border border-white/10 rounded-xl p-4
                   hover:border-java-orange/40 hover:bg-java-card
                   transition-all duration-200 flex items-center gap-4">

            <!-- Número / check -->
            <div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                 [class]="foiConcluida(licao) ? 'bg-java-orange' : 'bg-white/10'">
              @if (foiConcluida(licao)) {
                <mat-icon class="text-white text-sm" style="font-size:16px;width:16px;height:16px">
                  check
                </mat-icon>
              } @else {
                <span class="font-mono text-xs text-gray-400">{{ i + 1 }}</span>
              }
            </div>

            <!-- Título e badge de nível -->
            <div class="flex-1 min-w-0">
              <h3 class="font-sans font-medium text-white truncate">{{ licao.titulo }}</h3>
              <span class="inline-block text-xs px-2 py-0.5 rounded-full mt-1 font-mono"
                    [class]="licao.nivel | nivelCor">
                {{ licao.nivel | nivelLabel }}
              </span>
            </div>

            <mat-icon class="text-gray-500">chevron_right</mat-icon>
          </a>
        }

        @if (licoesNaTrilha().length === 0) {
          <div class="text-center py-16 text-gray-500">
            <mat-icon style="font-size:48px">search_off</mat-icon>
            <p class="mt-2">Nenhuma lição encontrada para esta categoria.</p>
          </div>
        }
      </div>

    </div>
  `,
})
export class TrilhaComponent implements OnInit {
  // Input binding via withComponentInputBinding() no router
  readonly categoria = input.required<string>();

  private readonly licaoService = inject(LicaoService);
  private readonly progressoService = inject(ProgressoService);

  readonly licoesNaTrilha = computed<Licao[]>(() =>
    this.licaoService.buscarPorCategoria(this.categoria())
  );

  readonly totalConcluidas = computed(() =>
    this.licoesNaTrilha().filter((l) => this.foiConcluida(l)).length
  );

  foiConcluida(licao: Licao): boolean {
    return this.progressoService.licaoFoiConcluida(licao.id);
  }

  async ngOnInit(): Promise<void> {
    await this.licaoService.carregarLicoes();
  }
}
