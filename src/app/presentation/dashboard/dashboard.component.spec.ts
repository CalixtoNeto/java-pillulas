import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { DashboardComponent } from './dashboard.component';
import { LicaoService } from '../../application/services/licao.service';
import { ProgressoService } from '../../application/services/progresso.service';
import { TrilhaService } from '../../application/services/trilha.service';
import { Trilha } from '../../domain/trilha.model';

class LicaoServiceFake {
  readonly carregando = () => false;
  readonly erroDeCarregamento = () => null;
  readonly licoes = () => [];
  async carregarLicoes(): Promise<void> {}
}

class ProgressoServiceFake {
  readonly xpTotal = () => 150;
  readonly licoesConcluidas = () => [1, 2, 3];
  readonly acertosDeQuiz = () => 2;
}

const TRILHA_FAKE: Trilha = {
  nome: 'OOP',
  categoria: 'OOP',
  icone: 'account_tree',
  totalDeLicoes: 5,
  licoesConcluidas: 3,
  corDestaque: 'text-blue-400',
};

class TrilhaServiceFake {
  readonly trilhas = () => [TRILHA_FAKE];
}

describe('DashboardComponent', () => {
  let fixture: ComponentFixture<DashboardComponent>;
  let compiled: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        provideRouter([]),
        provideAnimationsAsync(),
        { provide: LicaoService, useClass: LicaoServiceFake },
        { provide: ProgressoService, useClass: ProgressoServiceFake },
        { provide: TrilhaService, useClass: TrilhaServiceFake },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  });

  it('deve renderizar o título da plataforma', () => {
    expect(compiled.textContent).toContain('Java Pílulas');
  });

  it('deve exibir o XP total do serviço de progresso', () => {
    expect(compiled.textContent).toContain('150');
  });

  it('deve exibir o número de lições concluídas', () => {
    // 3 lições concluídas vindo do fake
    expect(compiled.textContent).toContain('3');
  });

  it('deve exibir o nome da trilha fake', () => {
    expect(compiled.textContent).toContain('OOP');
  });

  it('deve chamar carregarLicoes no init', async () => {
    const licaoService = TestBed.inject(LicaoService);
    spyOn(licaoService, 'carregarLicoes').and.callThrough();

    // Re-cria o componente para capturar o ngOnInit
    const novoFixture = TestBed.createComponent(DashboardComponent);
    novoFixture.detectChanges();
    await novoFixture.whenStable();

    expect(licaoService.carregarLicoes).toHaveBeenCalled();
  });
});
