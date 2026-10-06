import { TestBed } from '@angular/core/testing';
import { ProgressoService } from './progresso.service';

// Fake de localStorage para manter os testes independentes do browser
class LocalStorageFake {
  private store: Record<string, string> = {};

  getItem(key: string): string | null {
    return this.store[key] ?? null;
  }

  setItem(key: string, value: string): void {
    this.store[key] = value;
  }

  clear(): void {
    this.store = {};
  }
}

describe('ProgressoService', () => {
  let servico: ProgressoService;
  let storageFake: LocalStorageFake;

  beforeEach(() => {
    storageFake = new LocalStorageFake();

    // Substitui o localStorage global pelo fake — isolamento de I/O
    spyOn(localStorage, 'getItem').and.callFake(storageFake.getItem.bind(storageFake));
    spyOn(localStorage, 'setItem').and.callFake(storageFake.setItem.bind(storageFake));

    TestBed.configureTestingModule({ providers: [ProgressoService] });
    servico = TestBed.inject(ProgressoService);
  });

  it('deve iniciar com xpTotal zero quando não há progresso salvo', () => {
    expect(servico.xpTotal()).toBe(0);
    expect(servico.licoesConcluidas()).toEqual([]);
  });

  it('deve calcular XP corretamente ao concluir lição com acerto', () => {
    servico.marcarLicaoConcluida(1, true);
    // 10 (lição) + 20 (quiz) = 30
    expect(servico.xpTotal()).toBe(30);
  });

  it('deve calcular XP corretamente ao concluir lição sem acerto', () => {
    servico.marcarLicaoConcluida(1, false);
    // 10 (lição) + 0 (quiz) = 10
    expect(servico.xpTotal()).toBe(10);
  });

  it('não deve sobrescrever acerto anterior com erro posterior — proteção de XP', () => {
    servico.marcarLicaoConcluida(1, true);
    servico.marcarLicaoConcluida(1, false); // segunda tentativa errada

    expect(servico.xpTotal()).toBe(30); // mantém o acerto
  });

  it('deve listar ids das licoes concluidas', () => {
    servico.marcarLicaoConcluida(3, true);
    servico.marcarLicaoConcluida(7, false);

    expect(servico.licoesConcluidas()).toContain(3);
    expect(servico.licoesConcluidas()).toContain(7);
    expect(servico.licoesConcluidas().length).toBe(2);
  });

  it('licaoFoiConcluida deve retornar false para id desconhecido', () => {
    expect(servico.licaoFoiConcluida(999)).toBeFalse();
  });

  it('resumoGlobal deve agregar todas as métricas', () => {
    servico.marcarLicaoConcluida(1, true);
    servico.marcarLicaoConcluida(2, false);

    const resumo = servico.resumoGlobal();
    expect(resumo.xpTotal).toBe(40); // 30 + 10
    expect(resumo.licoesConcluidas.length).toBe(2);
    expect(resumo.acertosDeQuiz).toBe(1);
  });

  it('deve persistir progresso no localStorage', () => {
    servico.marcarLicaoConcluida(5, true);
    expect(localStorage.setItem).toHaveBeenCalled();
  });
});
