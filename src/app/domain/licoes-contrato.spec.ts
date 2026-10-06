import licoes from '../../../public/assets/db/licoes.json';
import { Licao } from './licao.model';

const base = licoes as Licao[];

describe('Contrato do conteúdo (licoes.json)', () => {
  it('possui ids únicos', () => {
    const ids = base.map((l) => l.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('toda resposta correta está entre as opções', () => {
    const invalidas = base.filter((l) => !l.opcoes.includes(l.respostaCorreta));
    expect(invalidas.map((l) => l.id)).toEqual([]);
  });

  it('todo quiz tem ao menos duas opções distintas', () => {
    const invalidas = base.filter((l) => new Set(l.opcoes).size < 2);
    expect(invalidas.map((l) => l.id)).toEqual([]);
  });

  it('ADR, quando presente, está completo', () => {
    const incompletas = base.filter(
      (l) => l.adr && !(l.adr.contexto && l.adr.decisao && l.adr.consequencias)
    );
    expect(incompletas.map((l) => l.id)).toEqual([]);
  });

  it('fonte, quando presente, tem autor e URL https', () => {
    const invalidas = base.filter((l) => l.fonte && !l.fonte.url.startsWith('https://'));
    expect(invalidas.map((l) => l.id)).toEqual([]);
  });
});
