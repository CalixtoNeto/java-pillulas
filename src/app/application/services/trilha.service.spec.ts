import { TestBed } from '@angular/core/testing';
import { TrilhaService } from './trilha.service';
import { LicaoService } from './licao.service';
import { ProgressoService } from './progresso.service';
import { Licao } from '../../domain/licao.model';

// Fake isolado para não depender do Supabase nos testes de TrilhaService
class LicaoServiceFake {
  private _licoes: Licao[] = [];

  configurarLicoes(licoes: Licao[]): void {
    this._licoes = licoes;
  }

  readonly categorias = () => [...new Set(this._licoes.map((l) => l.categoria))];

  buscarPorCategoria(categoria: string): Licao[] {
    return this._licoes.filter((l) => l.categoria === categoria);
  }
}

class ProgressoServiceFake {
  private _concluidas: number[] = [];

  configurarConcluidas(ids: number[]): void {
    this._concluidas = ids;
  }

  readonly licoesConcluidas = () => this._concluidas;
}

const criarLicaoFake = (id: number, categoria: string): Licao => ({
  id,
  titulo: `Lição ${id}`,
  categoria,
  nivel: 'iniciante',
  explicacao: '',
  trechoDecodigo: '',
  pergunta: '',
  opcoes: [],
  respostaCorreta: '',
});

describe('TrilhaService', () => {
  let servico: TrilhaService;
  let licaoFake: LicaoServiceFake;
  let progressoFake: ProgressoServiceFake;

  beforeEach(() => {
    licaoFake = new LicaoServiceFake();
    progressoFake = new ProgressoServiceFake();

    TestBed.configureTestingModule({
      providers: [
        TrilhaService,
        { provide: LicaoService, useValue: licaoFake },
        { provide: ProgressoService, useValue: progressoFake },
      ],
    });
    servico = TestBed.inject(TrilhaService);
  });

  it('deve retornar trilhas vazias quando não há lições', () => {
    expect(servico.trilhas()).toEqual([]);
  });

  it('deve criar uma trilha por categoria distinta', () => {
    licaoFake.configurarLicoes([
      criarLicaoFake(1, 'OOP'),
      criarLicaoFake(2, 'Streams'),
      criarLicaoFake(3, 'OOP'),
    ]);

    const trilhas = servico.trilhas();
    expect(trilhas.length).toBe(2);
    expect(trilhas.map((t) => t.categoria)).toEqual(jasmine.arrayContaining(['OOP', 'Streams']));
  });

  it('deve contar lições concluídas corretamente por trilha', () => {
    licaoFake.configurarLicoes([
      criarLicaoFake(1, 'OOP'),
      criarLicaoFake(2, 'OOP'),
      criarLicaoFake(3, 'OOP'),
    ]);
    progressoFake.configurarConcluidas([1, 3]); // 2 de 3 concluídas

    const trilhaOop = servico.trilhas().find((t) => t.categoria === 'OOP')!;
    expect(trilhaOop.totalDeLicoes).toBe(3);
    expect(trilhaOop.licoesConcluidas).toBe(2);
  });

  it('deve usar ícone e cor padrão para categoria desconhecida', () => {
    licaoFake.configurarLicoes([criarLicaoFake(1, 'CategoriaDesconhecida')]);

    const trilha = servico.trilhas()[0];
    expect(trilha.icone).toBe('book');
    expect(trilha.corDestaque).toBe('text-gray-400');
  });

  it('deve usar metadados corretos para categoria OOP', () => {
    licaoFake.configurarLicoes([criarLicaoFake(1, 'OOP')]);

    const trilha = servico.trilhas()[0];
    expect(trilha.icone).toBe('account_tree');
    expect(trilha.corDestaque).toBe('text-blue-400');
  });
});
