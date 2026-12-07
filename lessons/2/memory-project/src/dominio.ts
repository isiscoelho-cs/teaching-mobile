export type SituacaoIndicador = "adequado" | "atencao";
export type UnidadeIndicador = "%" | "p.p." | "estudantes";

export interface IndicadorEDA {
  id: number;
  titulo: string;
  valor: number;
  meta: number;
  unidade: UnidadeIndicador;
  situacao: SituacaoIndicador;
}

// Dados fictícios, agregados e sem identificação pessoal.
export const INDICADORES: IndicadorEDA[] = [
  { id: 1, titulo: "Frequência média", valor: 88, meta: 90, unidade: "%", situacao: "atencao" },
  { id: 2, titulo: "Atividades entregues", valor: 94, meta: 90, unidade: "%", situacao: "adequado" },
  { id: 3, titulo: "Estudantes em acompanhamento", valor: 7, meta: 5, unidade: "estudantes", situacao: "atencao" },
];

export function formatarValor(valor: number, unidade: UnidadeIndicador): string {
  return unidade === "estudantes" ? `${valor} ${unidade}` : `${valor}${unidade}`;
}

export type CategoriaMemoria = "Relato" | "Lugar" | "Celebração";
export interface Memoria {
  id: number;
  titulo: string;
  comunidade: string;
  categoria: CategoriaMemoria;
  resumo: string;
  ano?: number;
}

// Registros inventados para aprendizagem; não descrevem comunidades reais.
export const MEMORIAS: Memoria[] = [
  { id: 1, titulo: "História do caminho antigo", comunidade: "Comunidade Fictícia A", categoria: "Relato", resumo: "Um relato simulado sobre caminhos usados entre casas e roçados.", ano: 1948 },
  { id: 2, titulo: "Praça das conversas", comunidade: "Comunidade Fictícia B", categoria: "Lugar", resumo: "Uma descrição simulada de um espaço de encontro comunitário.", ano: 1957 },
  { id: 3, titulo: "Celebração da colheita", comunidade: "Comunidade Fictícia C", categoria: "Celebração", resumo: "Um registro simulado sobre partilha, música e memória coletiva." },
];

export function criarLegenda(memoria: Memoria): string {
  const partes = [memoria.categoria, memoria.comunidade];
  if (memoria.ano !== undefined) partes.push(String(memoria.ano));
  return partes.join(" · ");
}
