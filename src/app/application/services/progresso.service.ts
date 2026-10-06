import { Injectable, signal, computed } from '@angular/core';
import { ProgressoDeLicao, ProgressoGlobal } from '../../domain/licao.model';

const CHAVE_PROGRESSO = 'java_pilulas_progresso';
// XP por conclusão de lição e por acerto de quiz são separados
// para permitir balancear gamificação sem migrar dados salvos
const XP_POR_LICAO = 10;
const XP_POR_QUIZ_CORRETO = 20;

/**
 * Persiste e lê progresso do usuário exclusivamente via localStorage.
 * Sem backend — decisão de MVP para eliminar autenticação.
 *
 * Exemplo:
 *   progressoService.marcarLicaoConcluida(3, true);
 *   progressoService.xpTotal(); // => 30
 */
@Injectable({ providedIn: 'root' })
export class ProgressoService {
  private readonly progresso = signal<Record<number, ProgressoDeLicao>>(
    this.carregarDoStorage()
  );

  readonly xpTotal = computed(() => this.calcularXp(this.progresso()));

  readonly licoesConcluidas = computed(() =>
    Object.values(this.progresso())
      .filter((p) => p.concluida)
      .map((p) => p.licaoId)
  );

  readonly acertosDeQuiz = computed(() =>
    Object.values(this.progresso()).filter((p) => p.acertouQuiz).length
  );

  marcarLicaoConcluida(licaoId: number, acertouQuiz: boolean): void {
    const estadoAtual = this.progresso();
    const jaExistia = estadoAtual[licaoId];

    // Não sobrescreve acerto anterior com erro posterior
    const acertou = jaExistia?.acertouQuiz || acertouQuiz;

    const novoProgresso = {
      ...estadoAtual,
      [licaoId]: {
        licaoId,
        concluida: true,
        acertouQuiz: acertou,
        ultimaVezVisto: Date.now(),
      },
    };

    this.progresso.set(novoProgresso);
    this.salvarNoStorage(novoProgresso);
  }

  licaoFoiConcluida(licaoId: number): boolean {
    return this.progresso()[licaoId]?.concluida ?? false;
  }

  resumoGlobal(): ProgressoGlobal {
    return {
      xpTotal: this.xpTotal(),
      licoesConcluidas: this.licoesConcluidas(),
      acertosDeQuiz: this.acertosDeQuiz(),
    };
  }

  private calcularXp(mapa: Record<number, ProgressoDeLicao>): number {
    return Object.values(mapa).reduce((total, p) => {
      const xpLicao = p.concluida ? XP_POR_LICAO : 0;
      const xpQuiz = p.acertouQuiz ? XP_POR_QUIZ_CORRETO : 0;
      return total + xpLicao + xpQuiz;
    }, 0);
  }

  private carregarDoStorage(): Record<number, ProgressoDeLicao> {
    try {
      const salvo = localStorage.getItem(CHAVE_PROGRESSO);
      return salvo ? JSON.parse(salvo) : {};
    } catch {
      // Falha silenciosa — progresso corrompido não deve travar o app
      return {};
    }
  }

  private salvarNoStorage(dados: Record<number, ProgressoDeLicao>): void {
    try {
      localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(dados));
    } catch {
      console.warn('[ProgressoService] localStorage indisponível — progresso não será salvo');
    }
  }
}
