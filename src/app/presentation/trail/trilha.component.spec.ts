import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { TrilhaComponent } from './trilha.component';
import { LicaoService } from '../../application/services/licao.service';
import { ProgressoService } from '../../application/services/progresso.service';
import { Licao } from '../../domain/licao.model';

const criarLicao = (id: number): Licao => ({
  id,
  titulo: `Lição OOP ${id}`,
  categoria: 'OOP',
  nivel: 'iniciante',
  explicacao: '',
  trechoDecodigo: '',
  pergunta: '',
  opcoes: [],
  respostaCorreta: '',
});

class LicaoServiceFake {
  readonly carregando = () => false;
  readonly erroDeCarregamento = () => null;
  buscarPorCategoria(cat: string): Licao[] {
    return cat === 'OOP' ? [criarLicao(1), criarLicao(2), criarLicao(3)] : [];
  }
  async carregarLicoes(): Promise<void> {}
}

class ProgressoServiceFake {
  licaoFoiConcluida(id: number): boolean {
    return id === 1; // só a lição 1 está concluída
  }
  readonly licoesConcluidas = () => [1];
}

describe('TrilhaComponent', () => {
  let fixture: ComponentFixture<TrilhaComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrilhaComponent],
      providers: [
        provideRouter([]),
        provideAnimationsAsync(),
        { provide: LicaoService, useClass: LicaoServiceFake },
        { provide: ProgressoService, useClass: ProgressoServiceFake },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TrilhaComponent);
    fixture.componentRef.setInput('categoria', 'OOP');
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('deve exibir o nome da categoria como título', () => {
    expect(compiled.textContent).toContain('OOP');
  });

  it('deve listar 3 lições da categoria', () => {
    expect(compiled.textContent).toContain('3 lições');
  });

  it('deve exibir os títulos das lições', () => {
    expect(compiled.textContent).toContain('Lição OOP 1');
    expect(compiled.textContent).toContain('Lição OOP 2');
  });

  it('deve exibir 0 lições para categoria inexistente', () => {
    fixture.componentRef.setInput('categoria', 'CategoriaInexistente');
    fixture.detectChanges();
    expect(compiled.textContent).toContain('Nenhuma lição encontrada');
  });
});
