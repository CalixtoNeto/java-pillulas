/**
 * Trilha agrupa lições por tema para progressão guiada.
 * Derivada das categorias das lições — não existe tabela separada no Supabase.
 */
export interface Trilha {
  nome: string;
  categoria: string;
  icone: string; // nome do ícone Material
  totalDeLicoes: number;
  licoesConcluidas: number;
  corDestaque: string; // classe Tailwind ex: 'text-java-orange'
}
