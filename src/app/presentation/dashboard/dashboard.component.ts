import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { LicaoService } from '../../application/services/licao.service';
import { ProgressoService } from '../../application/services/progresso.service';
import { TrilhaService } from '../../application/services/trilha.service';
import { XpBadgeComponent } from '../shared/components/xp-badge.component';
import { BarraProgressoComponent } from '../shared/components/barra-progresso.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    XpBadgeComponent,
    BarraProgressoComponent,
  ],
  template: `
    <div class="max-w-6xl mx-auto px-4 py-8">

      <!-- Header hero -->
      <section class="mb-10">
        <h1 class="font-mono text-4xl font-bold text-white mb-2">
          ☕ Java Pílulas
        </h1>
        <p class="text-gray-400 font-sans text-lg">
          Aprenda Java em doses diárias. Uma pílula por vez.
        </p>
      </section>

      <!-- Stats row -->
      <section class="grid grid-cols-3 gap-4 mb-10">
        <div class="bg-java-surface border border-white/10 rounded-xl p-5 text-center">
          <app-xp-badge
            [valor]="progressoService.xpTotal()"
            rotulo="XP Total"
            icone="bolt" />
        </div>
        <div class="bg-java-surface border border-white/10 rounded-xl p-5 text-center">
          <app-xp-badge
            [valor]="progressoService.licoesConcluidas().length"
            rotulo="Lições Concluídas"
            icone="check_circle" />
        </div>
        <div class="bg-java-surface border border-white/10 rounded-xl p-5 text-center">
          <app-xp-badge
            [valor]="progressoService.acertosDeQuiz()"
            rotulo="Quizzes Certos"
            icone="quiz" />
        </div>
      </section>

      <!-- Carregando -->
      @if (licaoService.carregando()) {
        <div class="flex justify-center py-20">
          <mat-spinner color="warn" />
        </div>
      }

      <!-- Erro -->
      @if (licaoService.erroDeCarregamento()) {
        <div class="bg-red-900/30 border border-red-500/30 rounded-xl p-6 text-center">
          <mat-icon class="text-red-400 mb-2">error_outline</mat-icon>
          <p class="text-red-300 font-sans">{{ licaoService.erroDeCarregamento() }}</p>
        </div>
      }

      <!-- Trilhas -->
      @if (!licaoService.carregando() && trilhaService.trilhas().length > 0) {
        <section>
          <h2 class="font-mono text-xl text-white mb-4 flex items-center gap-2">
            <mat-icon class="text-java-orange">route</mat-icon>
            Trilhas de Aprendizado
          </h2>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            @for (trilha of trilhaService.trilhas(); track trilha.categoria) {
              <a
                [routerLink]="['/trilha', trilha.categoria]"
                class="bg-java-surface border border-white/10 rounded-xl p-5
                       hover:border-java-orange/40 hover:bg-java-card
                       transition-all duration-200 cursor-pointer block">

                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    <mat-icon [class]="trilha.corDestaque">{{ trilha.icone }}</mat-icon>
                  </div>
                  <div>
                    <h3 class="font-mono font-bold text-white">{{ trilha.nome }}</h3>
                    <span class="text-xs text-gray-400">{{ trilha.totalDeLicoes }} lições</span>
                  </div>
                </div>

                <app-barra-progresso
                  [concluidas]="trilha.licoesConcluidas"
                  [total]="trilha.totalDeLicoes" />
              </a>
            }
          </div>
        </section>
      }

      <!-- CTA quando ainda não tem lições -->
      @if (!licaoService.carregando() && licaoService.licoes().length === 0 && !licaoService.erroDeCarregamento()) {
        <div class="text-center py-16">
          <mat-icon class="text-gray-600 text-6xl mb-4" style="font-size:64px">school</mat-icon>
          <p class="text-gray-400">Nenhuma lição encontrada. Verifique a conexão com o Supabase.</p>
        </div>
      }

    </div>
  `,
})
export class DashboardComponent implements OnInit {
  readonly licaoService = inject(LicaoService);
  readonly progressoService = inject(ProgressoService);
  readonly trilhaService = inject(TrilhaService);

  async ngOnInit(): Promise<void> {
    await this.licaoService.carregarLicoes();
  }
}
