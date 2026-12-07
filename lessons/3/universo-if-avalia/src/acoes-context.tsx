import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

export type Acao = {
  id: string;
  titulo: string;
  resumo: string;
};

type AcoesContextValue = {
  acoes: Acao[];
  registrarAcao: (titulo: string, resumo: string) => Acao;
};

const AcoesContext = createContext<AcoesContextValue | null>(null);

const INICIAIS: Acao[] = [
  { id: "acao-001", titulo: "Acompanhar frequência", resumo: "Planejar uma conversa de apoio sobre frequência e rotina de estudos." },
  { id: "acao-002", titulo: "Organizar plano de estudos", resumo: "Construir um plano semanal com metas pequenas e revisões." },
];

export function AcoesProvider({ children }: { children: ReactNode }) {
  const [acoes, setAcoes] = useState<Acao[]>(INICIAIS);
  const sequencia = useRef(0);

  const registrarAcao = useCallback((titulo: string, resumo: string) => {
    sequencia.current += 1;
    const nova: Acao = {
      id: `acao-${Date.now()}-${sequencia.current}`,
      titulo,
      resumo,
    };
    setAcoes((atuais) => [nova, ...atuais]);
    return nova;
  }, []);

  return <AcoesContext.Provider value={{ acoes, registrarAcao }}>{children}</AcoesContext.Provider>;
}

export function useAcoes() {
  const contexto = useContext(AcoesContext);
  if (!contexto) throw new Error("useAcoes deve ser usado dentro de AcoesProvider.");
  return contexto;
}
