/**
 * Representa uma pílula de conhecimento Java no Supabase.
 * Cada lição contém conteúdo educativo + quiz integrado.
 *
 * Exemplo:
 *   const licao: Licao = { id: 1, titulo: 'Generics', ... }
 */
export interface Licao {
  id: number;
  titulo: string;
  categoria: string; // ex: 'Collections', 'Streams', 'OOP'
  nivel: NivelDificuldade;
  explicacao: string;
  trechoDecodigo: string;
  pergunta: string;
  opcoes: string[];
  respostaCorreta: string;
  adr?: DecisaoArquitetural; // pílula escrita no formato ADR (opcional)
  fonte?: FonteDaPilula;     // atribuição obrigatória quando a ideia vem de terceiros
}

/** Architecture Decision Record aplicado a uma decisão de design em Java. */
export interface DecisaoArquitetural {
  contexto: string;
  decisao: string;
  consequencias: string;
  alternativas?: string;
}

export interface FonteDaPilula {
  autor: string;
  url: string;
}

export type NivelDificuldade = 'iniciante' | 'intermediario' | 'avancado';

/**
 * Estado de progresso persistido no localStorage por lição.
 */
export interface ProgressoDeLicao {
  licaoId: number;
  concluida: boolean;
  acertouQuiz: boolean;
  // Timestamp da última interação — útil para ordenar histórico futuro
  ultimaVezVisto: number;
}

/**
 * Snapshot agregado do progresso global do usuário.
 */
export interface ProgressoGlobal {
  xpTotal: number;
  licoesConcluidas: number[];
  acertosDeQuiz: number;
}
