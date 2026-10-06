import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LicaoComponent } from './licao.component';
import { LicaoService } from '../../application/services/licao.service';
import { ProgressoService } from '../../application/services/progresso.service';
import { Licao } from '../../domain/licao.model';

const LICAO_TESTE: Licao = {
  id: 1,
  titulo: 'Encapsulamento',
  categoria: 'OOP',
  nivel: 'iniciante',
  explicacao: 'Protege o estado interno da classe.',
  trechoDecodigo: 'private int x;',
  pergunta: 'O que é encapsulamento?',
  opcoes: ['Herança', 'Proteger estado', 'Polimorfismo', 'Interface'],
  respostaCorreta: 'Proteger estado',
};

class LicaoServiceFake {
  readonly carregando = () => false;
  buscarPorId(id: number): Licao | undefined {
    return id === 1 ? LICAO_TESTE : undefined;
  }
  buscarPorCategoria(cat: string): Licao[] {
    return cat === 'OOP' ? [LICAO_TESTE] : [];
  }
  async carregarLicoes(): Promise<void> {}
}

class ProgressoServiceFake {
  concluidas: Record<number, boolean> = {};
  marcarLicaoConcluida(id: number, acertou: boolean): void {
    this.concluidas[id] = acertou;
  }
  licaoFoiConcluida(id: number): boolean {
    return !!this.concluidas[id];
  }
}

describe('LicaoComponent', () => {
  let fixture: ComponentFixture<LicaoComponent>;
  let compiled: HTMLElement;
  let progressoFake: ProgressoServiceFake;

  beforeEach(async () => {
    progressoFake = new ProgressoServiceFake();

    await TestBed.configureTestingModule({
      imports: [LicaoComponent],
      providers: [
        provideRouter([]),
        provideAnimationsAsync(),
        { provide: LicaoService, useClass: LicaoServiceFake },
        { provide: ProgressoService, useValue: progressoFake },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LicaoComponent);
    // Simula input binding do router: id="1"
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('deve exibir o título da lição', () => {
    expect(compiled.textContent).toContain('Encapsulamento');
  });

  it('deve exibir a explicação do conceito', () => {
    expect(compiled.textContent).toContain('Protege o estado interno');
  });

  it('deve renderizar as 4 opções de quiz', () => {
    const botoes = compiled.querySelectorAll('button');
    expect(botoes.length).toBe(4);
  });

  it('deve marcar lição como concluída ao responder', () => {
    spyOn(progressoFake, 'marcarLicaoConcluida');
    const componente = fixture.componentInstance;

    componente.responder('Proteger estado');

    expect(progressoFake.marcarLicaoConcluida).toHaveBeenCalledWith(1, true);
  });

  it('deve marcar estado como correto ao acertar o quiz', () => {
    const componente = fixture.componentInstance;
    componente.responder('Proteger estado');

    expect(componente.estadoQuiz()).toBe('correto');
  });

  it('deve marcar estado como errado ao errar o quiz', () => {
    const componente = fixture.componentInstance;
    componente.responder('Herança');

    expect(componente.estadoQuiz()).toBe('errado');
  });

  it('não deve permitir segunda resposta após quiz respondido', () => {
    const componente = fixture.componentInstance;
    componente.responder('Herança'); // errou
    componente.responder('Proteger estado'); // tenta de novo

    // Estado continua 'errado' — segunda chamada ignorada
    expect(componente.estadoQuiz()).toBe('errado');
  });

  it('deve exibir mensagem de não encontrado para id inválido', () => {
    fixture.componentRef.setInput('id', '999');
    fixture.detectChanges();

    expect(compiled.textContent).toContain('não encontrada');
  });
});
