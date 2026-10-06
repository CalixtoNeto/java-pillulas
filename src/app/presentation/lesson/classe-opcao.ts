export type EstadoDoQuiz = 'aguardando' | 'correto' | 'errado';

const BASE = 'border cursor-pointer ';
const CLASSE_POR_ESTADO = {
  aguardando: 'border-white/20 text-gray-300 hover:border-java-orange/50 hover:text-white hover:bg-java-card',
  correta: 'border-green-500/50 text-green-300 bg-green-900/20 cursor-default',
  errada: 'border-red-500/50 text-red-300 bg-red-900/20 cursor-default',
  neutra: 'border-white/10 text-gray-500 cursor-default',
};

/** Função pura: decide a aparência de uma opção do quiz conforme o estado. */
export function classeDaOpcao(estado: EstadoDoQuiz, correta: boolean, selecionada: boolean): string {
  if (estado === 'aguardando') return BASE + CLASSE_POR_ESTADO.aguardando;
  if (correta) return BASE + CLASSE_POR_ESTADO.correta;
  if (selecionada) return BASE + CLASSE_POR_ESTADO.errada;
  return BASE + CLASSE_POR_ESTADO.neutra;
}
