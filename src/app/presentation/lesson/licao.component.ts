import { Component, inject, OnInit, input, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { LicaoService } from '../../application/services/licao.service';
import { ProgressoService } from '../../application/services/progresso.service';
import { NivelLabelPipe, NivelCorPipe } from '../shared/pipes/nivel.pipe';
import { Licao } from '../../domain/licao.model';

import { classeDaOpcao, EstadoDoQuiz } from './classe-opcao';

@Component({
  selector: 'app-licao',
  standalone: true,
  imports: [RouterLink, MatIconModule, MatButtonModule, NivelLabelPipe, NivelCorPipe],
  templateUrl: './licao.component.html',
})
export class LicaoComponent implements OnInit {
  readonly id = input.required<string>();

  readonly licaoService = inject(LicaoService);
  private readonly progressoService = inject(ProgressoService);

  readonly estadoQuiz = signal<EstadoDoQuiz>('aguardando');
  readonly opcaoSelecionada = signal<string | null>(null);

  readonly licaoAtual = computed<Licao | undefined>(() =>
    this.licaoService.buscarPorId(Number(this.id()))
  );

  // Próxima lição dentro da mesma categoria — guia o usuário no fluxo
  readonly proximaLicaoId = computed<number | null>(() => {
    const atual = this.licaoAtual();
    if (!atual) return null;

    const licoesDaCategoria = this.licaoService.buscarPorCategoria(atual.categoria);
    const indiceAtual = licoesDaCategoria.findIndex((l) => l.id === atual.id);
    const proxima = licoesDaCategoria[indiceAtual + 1];
    return proxima?.id ?? null;
  });

  async ngOnInit(): Promise<void> {
    await this.licaoService.carregarLicoes();
  }

  responder(opcao: string): void {
    if (this.estadoQuiz() !== 'aguardando') return;

    const licao = this.licaoAtual();
    if (!licao) return;

    this.opcaoSelecionada.set(opcao);
    const acertou = opcao === licao.respostaCorreta;
    this.estadoQuiz.set(acertou ? 'correto' : 'errado');

    this.progressoService.marcarLicaoConcluida(licao.id, acertou);
  }

  classeOpcao(opcao: string): string {
    const licao = this.licaoAtual();
    return classeDaOpcao(
      this.estadoQuiz(),
      opcao === licao?.respostaCorreta,
      opcao === this.opcaoSelecionada(),
    );
  }
}
