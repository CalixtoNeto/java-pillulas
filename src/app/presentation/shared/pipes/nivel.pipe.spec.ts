import { NivelLabelPipe, NivelCorPipe } from './nivel.pipe';

describe('NivelLabelPipe', () => {
  const pipe = new NivelLabelPipe();

  it('deve traduzir "iniciante" para "Iniciante"', () => {
    expect(pipe.transform('iniciante')).toBe('Iniciante');
  });

  it('deve traduzir "intermediario" para "Intermediário"', () => {
    expect(pipe.transform('intermediario')).toBe('Intermediário');
  });

  it('deve traduzir "avancado" para "Avançado"', () => {
    expect(pipe.transform('avancado')).toBe('Avançado');
  });
});

describe('NivelCorPipe', () => {
  const pipe = new NivelCorPipe();

  it('deve retornar classe verde para iniciante', () => {
    expect(pipe.transform('iniciante')).toContain('green');
  });

  it('deve retornar classe amarela para intermediario', () => {
    expect(pipe.transform('intermediario')).toContain('yellow');
  });

  it('deve retornar classe vermelha para avancado', () => {
    expect(pipe.transform('avancado')).toContain('red');
  });
});
