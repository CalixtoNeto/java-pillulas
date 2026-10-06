import { TestBed } from '@angular/core/testing';
import { LicaoService } from './licao.service';
import { LICAO_REPOSITORIO, LicaoRepositorio } from '../ports/licao-repositorio';
import { Licao } from '../../domain/licao.model';

const LICAO_FAKE: Licao = {
  id: 1,
  titulo: 'Encapsulamento',
  categoria: 'OOP',
  nivel: 'iniciante',
  explicacao: 'Protege o estado interno.',
  trechoDecodigo: 'private int x;',
  pergunta: 'O que é encapsulamento?',
  opcoes: ['Esconder código', 'Proteger estado', 'Herança', 'Polimorfismo'],
  respostaCorreta: 'Proteger estado',
};

// Fake nomeado — implementa a interface, não depende de Supabase nem HttpClient
class LicaoRepositorioFake implements LicaoRepositorio {
  private _licoes: Licao[] = [];
  private _lancarErro = false;

  configurarLicoes(licoes: Licao[]): void {
    this._licoes = licoes;
    this._lancarErro = false;
  }

  configurarErro(): void {
    this._lancarErro = true;
  }

  async buscarTodas(): Promise<Licao[]> {
    if (this._lancarErro) throw new Error('Conexão recusada');
    return this._licoes;
  }
}

describe('LicaoService', () => {
  let servico: LicaoService;
  let repositorioFake: LicaoRepositorioFake;

  beforeEach(() => {
    repositorioFake = new LicaoRepositorioFake();
    TestBed.configureTestingModule({
      providers: [
        LicaoService,
        { provide: LICAO_REPOSITORIO, useValue: repositorioFake },
      ],
    });
    servico = TestBed.inject(LicaoService);
  });

  it('deve iniciar com licoes vazio e carregando false', () => {
    expect(servico.licoes()).toEqual([]);
    expect(servico.carregando()).toBeFalse();
  });

  it('deve carregar lições do repositório corretamente', async () => {
    repositorioFake.configurarLicoes([LICAO_FAKE]);

    await servico.carregarLicoes();

    const licoes = servico.licoes();
    expect(licoes.length).toBe(1);
    expect(licoes[0].titulo).toBe('Encapsulamento');
    expect(licoes[0].trechoDecodigo).toBe('private int x;');
  });

  it('deve setar erroDeCarregamento quando repositório lança exceção', async () => {
    repositorioFake.configurarErro();

    await servico.carregarLicoes();

    expect(servico.licoes()).toEqual([]);
    expect(servico.erroDeCarregamento()).toContain('Conexão recusada');
  });

  it('deve resetar carregando para false mesmo com erro', async () => {
    repositorioFake.configurarErro();

    await servico.carregarLicoes();

    expect(servico.carregando()).toBeFalse();
  });

  it('não deve fazer nova requisição se lições já foram carregadas', async () => {
    repositorioFake.configurarLicoes([LICAO_FAKE]);
    await servico.carregarLicoes();

    // Segunda chamada: repositório retornaria vazio, mas o cache impede
    repositorioFake.configurarLicoes([]);
    await servico.carregarLicoes();

    expect(servico.licoes().length).toBe(1);
  });

  it('buscarPorCategoria deve filtrar corretamente', async () => {
    repositorioFake.configurarLicoes([LICAO_FAKE]);
    await servico.carregarLicoes();

    expect(servico.buscarPorCategoria('OOP').length).toBe(1);
    expect(servico.buscarPorCategoria('Streams').length).toBe(0);
  });

  it('categorias computed deve retornar categorias únicas', async () => {
    const licaoStreams = { ...LICAO_FAKE, id: 2, categoria: 'Streams' };
    repositorioFake.configurarLicoes([LICAO_FAKE, licaoStreams]);
    await servico.carregarLicoes();

    expect(servico.categorias()).toEqual(jasmine.arrayContaining(['OOP', 'Streams']));
    expect(servico.categorias().length).toBe(2);
  });
});
