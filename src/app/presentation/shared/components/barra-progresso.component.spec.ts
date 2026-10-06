import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BarraProgressoComponent } from './barra-progresso.component';

describe('BarraProgressoComponent', () => {
  let fixture: ComponentFixture<BarraProgressoComponent>;
  let compiled: HTMLElement;

  function criarComValores(concluidas: number, total: number): void {
    fixture = TestBed.createComponent(BarraProgressoComponent);
    fixture.componentRef.setInput('concluidas', concluidas);
    fixture.componentRef.setInput('total', total);
    fixture.detectChanges();
    compiled = fixture.nativeElement as HTMLElement;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraProgressoComponent],
    }).compileComponents();
  });

  it('deve calcular 50% com 5 de 10 concluídas', () => {
    criarComValores(5, 10);
    expect(compiled.textContent).toContain('50%');
    expect(compiled.textContent).toContain('5/10');
  });

  it('deve exibir 0% quando total é zero — sem divisão por zero', () => {
    criarComValores(0, 0);
    expect(compiled.textContent).toContain('0%');
  });

  it('deve exibir 100% quando todas estão concluídas', () => {
    criarComValores(8, 8);
    expect(compiled.textContent).toContain('100%');
  });

  it('deve arredondar percentuais fracionários', () => {
    criarComValores(1, 3); // 33.33...%
    expect(compiled.textContent).toContain('33%');
  });
});
