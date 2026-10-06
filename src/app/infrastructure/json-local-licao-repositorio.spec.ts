import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { JsonLocalLicaoRepositorio } from './json-local-licao-repositorio';
import { Licao } from '../domain/licao.model';

const LICOES_MOCK: Licao[] = [
  {
    id: 1,
    titulo: 'Encapsulamento',
    categoria: 'OOP',
    nivel: 'iniciante',
    explicacao: 'Protege estado.',
    trechoDecodigo: '',
    pergunta: 'O que é?',
    opcoes: ['A', 'B'],
    respostaCorreta: 'A',
  },
];

describe('JsonLocalLicaoRepositorio', () => {
  let repositorio: JsonLocalLicaoRepositorio;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [JsonLocalLicaoRepositorio],
    });

    repositorio = TestBed.inject(JsonLocalLicaoRepositorio);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Garante que não há requisições pendentes — mantém testes independentes
    httpMock.verify();
  });

  it('deve buscar lições de assets/db/licoes.json', async () => {
    const promessa = repositorio.buscarTodas();

    const req = httpMock.expectOne('assets/db/licoes.json');
    expect(req.request.method).toBe('GET');
    req.flush(LICOES_MOCK);

    const licoes = await promessa;
    expect(licoes.length).toBe(1);
    expect(licoes[0].titulo).toBe('Encapsulamento');
  });

  it('deve retornar array vazio quando JSON retorna null', async () => {
    const promessa = repositorio.buscarTodas();

    httpMock.expectOne('assets/db/licoes.json').flush(null);

    const licoes = await promessa;
    expect(licoes).toEqual([]);
  });

  it('deve preservar todos os campos do modelo Licao', async () => {
    const promessa = repositorio.buscarTodas();

    httpMock.expectOne('assets/db/licoes.json').flush(LICOES_MOCK);

    const [licao] = await promessa;
    expect(licao.id).toBe(1);
    expect(licao.nivel).toBe('iniciante');
    expect(licao.opcoes).toEqual(['A', 'B']);
    expect(licao.respostaCorreta).toBe('A');
  });
});
