import { classeDaOpcao } from './classe-opcao';

describe('classeDaOpcao', () => {
  it('destaca hover enquanto aguarda resposta', () => {
    expect(classeDaOpcao('aguardando', false, false)).toContain('hover:border-java-orange/50');
  });

  it('pinta de verde a opção correta após responder', () => {
    expect(classeDaOpcao('errado', true, false)).toContain('green');
  });

  it('pinta de vermelho a opção errada selecionada', () => {
    expect(classeDaOpcao('errado', false, true)).toContain('red');
  });

  it('deixa neutras as demais opções', () => {
    expect(classeDaOpcao('correto', false, false)).toContain('text-gray-500');
  });
});
