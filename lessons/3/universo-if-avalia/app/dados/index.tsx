import { useMemo, useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { dados, rotulo } from "../../../../aula-07-estado-filtros/projeto/src/dados.mjs";
import { classificarTela, filtrar, prepararLista, resumir } from "../../../../aula-07-estado-filtros/projeto/src/missoes.mjs";
import type { Barra, Linha, Registro, Resumo, Trilha } from "../../../../aula-07-estado-filtros/projeto/src/tipos";

type Cenario = "dados" | "vazia" | "erro" | "carregando";

function Acao({ titulo, onPress, ativo = false }: { titulo: string; onPress: () => void; ativo?: boolean }) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected: ativo }} onPress={onPress}
      style={({ pressed }) => [s.botao, ativo && s.botaoAtivo, pressed && s.pressionado]}>
      <Text style={[s.botaoTexto, ativo && s.botaoTextoAtivo]}>{titulo}</Text>
    </Pressable>
  );
}

export default function DadosEmMovimento() {
  const [trilha, setTrilha] = useState<Trilha>("memorias");
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [periodo, setPeriodo] = useState("Todos");
  const [cenario, setCenario] = useState<Cenario>("dados");

  const original: Registro[] = trilha === "eda" ? dados.eda : dados.memorias;
  const base: Registro[] = cenario === "vazia" ? [] : original;
  const status = cenario === "erro" ? "erro" : cenario === "carregando" ? "carregando" : "sucesso";
  const visiveis: Registro[] = useMemo<Registro[]>(
    () => filtrar(base, busca, categoria, periodo) as Registro[],
    [base, busca, categoria, periodo],
  );
  const tela = classificarTela(status, base, visiveis);
  const linhas: Linha[] = prepararLista(visiveis) as Linha[];
  const resumo: Resumo = resumir(visiveis, trilha) as Resumo;
  const categorias = ["Todas", ...new Set(original.map((item) => item.categoria))];
  const periodos = ["Todos", ...new Set(original.map((item) => item.periodo).filter((item): item is string => Boolean(item)))];

  function trocarTrilha(proxima: Trilha) {
    setTrilha(proxima);
    setBusca("");
    setCategoria("Todas");
    setPeriodo("Todos");
    setCenario("dados");
  }

  function limpar() {
    setBusca("");
    setCategoria("Todas");
    setPeriodo("Todos");
  }

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <Text style={s.marca}>IFMA · AULA 07</Text>
        <Text accessibilityRole="header" style={s.titulo}>Dados em movimento</Text>
        <Text style={s.texto}>Busca, filtros, identidade e resumo calculados sobre coleções fictícias, sem alterar a fonte original.</Text>

        <View style={s.linha}>
          <Acao titulo="Memórias" ativo={trilha === "memorias"} onPress={() => trocarTrilha("memorias")} />
          <Acao titulo="Permanência escolar" ativo={trilha === "eda"} onPress={() => trocarTrilha("eda")} />
        </View>

        <Text style={s.rotulo}>Buscar no título</Text>
        <TextInput value={busca} onChangeText={setBusca} accessibilityLabel="Buscar no título"
          placeholder={trilha === "memorias" ? "Ex.: praça" : "Ex.: frequência"} placeholderTextColor="#64748B" style={s.input} />

        <Text style={s.rotulo}>{trilha === "memorias" ? "Categoria" : "Situação"}</Text>
        <View style={s.linha}>
          {categorias.map((item) => (
            <Acao key={item} titulo={item === "Todas" ? item : rotulo(item)} ativo={categoria === item} onPress={() => setCategoria(item)} />
          ))}
        </View>

        {trilha === "eda" ? <>
          <Text style={s.rotulo}>Período</Text>
          <View style={s.linha}>
            {periodos.map((item) => <Acao key={item} titulo={item} ativo={periodo === item} onPress={() => setPeriodo(item)} />)}
          </View>
        </> : null}

        <View style={s.linha}>
          <Acao titulo="Limpar filtros" onPress={limpar} />
          <Acao titulo="Com dados" ativo={cenario === "dados"} onPress={() => setCenario("dados")} />
          <Acao titulo="Base vazia" ativo={cenario === "vazia"} onPress={() => setCenario("vazia")} />
          <Acao titulo="Simular erro" ativo={cenario === "erro"} onPress={() => setCenario("erro")} />
          <Acao titulo="Carregando" ativo={cenario === "carregando"} onPress={() => setCenario("carregando")} />
        </View>

        <View style={s.resumo}>
          <Text style={s.rotulo}>Resumo do recorte atual</Text>
          <Text style={s.numero}>{resumo.total} registros</Text>
          <Text style={s.texto}>{trilha === "memorias" ? `${resumo.segundo} categorias` : `${resumo.segundo} indicadores em atenção`}</Text>
          {resumo.barras.map((barra) => (
            <View key={barra.nome} style={s.blocoBarra}>
              <View style={s.linhaResumo}>
                <Text style={s.texto}>{barra.nome}</Text>
                <Text style={s.texto}>{barra.texto}</Text>
              </View>
              <View accessibilityRole="progressbar" accessibilityLabel={barra.texto}
                accessibilityValue={{ min: 0, max: 100, now: barra.largura }} style={s.fundoBarra}>
                <View style={[s.preenchimento, { width: `${barra.largura}%` }]} />
              </View>
            </View>
          ))}
          {trilha === "eda" ? <Text style={s.legenda}>Quantidades de estudantes não entram na escala percentual.</Text> : null}
        </View>

        {tela === "carregando" ? <View style={s.estado}><Text style={s.estadoTitulo}>Carregando registros…</Text><Text style={s.texto}>Estado de espera simulado para testar a mensagem da interface.</Text></View> : null}
        {tela === "erro" ? <View style={s.estado}><Text style={s.estadoTitulo}>Não foi possível carregar os dados</Text><Text style={s.texto}>A falha é simulada e não altera a coleção.</Text><Acao titulo="Tentar novamente" onPress={() => setCenario("dados")} /></View> : null}
        {tela === "vazia" ? <View style={s.estado}><Text style={s.estadoTitulo}>Base vazia</Text><Text style={s.texto}>Não há registros na coleção atual.</Text></View> : null}
        {tela === "semResultado" ? <View style={s.estado}><Text style={s.estadoTitulo}>Nenhum resultado</Text><Text style={s.texto}>Altere a busca ou os filtros para encontrar registros.</Text></View> : null}
        {tela === "conteudo" ? linhas.map((linha) => (
          <Pressable key={linha.key} accessibilityRole="button"
            accessibilityLabel={`${linha.item.titulo}. ${rotulo(linha.item.categoria)}`}
            onPress={() => router.push({ pathname: "/dados/[id]", params: { id: linha.key, trilha } })}
            style={({ pressed }) => [s.cartao, pressed && s.pressionado]}>
            <Text style={s.tituloCartao}>{linha.item.titulo}</Text>
            <Text style={s.texto}>{rotulo(linha.item.categoria)}{linha.item.periodo ? ` · ${linha.item.periodo}` : ""}</Text>
            <Text style={s.link}>Abrir detalhes →</Text>
          </Pressable>
        )) : null}

        <Pressable accessibilityRole="button" onPress={() => router.canGoBack() ? router.back() : router.replace("/")}
          style={({ pressed }) => [s.voltar, pressed && s.pressionado]}>
          <Text style={s.voltarTexto}>Voltar ao Universo IF Avalia</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F3F7FC" },
  conteudo: { width: "100%", maxWidth: 820, alignSelf: "center", padding: 20, paddingBottom: 40 },
  marca: { color: "#145DA0", fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  titulo: { color: "#123D63", fontSize: 28, fontWeight: "800", marginTop: 8 },
  texto: { color: "#40566B", fontSize: 14, lineHeight: 21, marginTop: 6 },
  rotulo: { color: "#174B78", fontSize: 14, fontWeight: "800", marginTop: 16, marginBottom: 8 },
  linha: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: 8, marginTop: 12 },
  botao: { minHeight: 44, justifyContent: "center", paddingHorizontal: 12, paddingVertical: 10, borderRadius: 22, borderWidth: 1, borderColor: "#6F91B1", backgroundColor: "#FFFFFF" },
  botaoAtivo: { backgroundColor: "#145DA0", borderColor: "#145DA0" },
  botaoTexto: { color: "#174B78", fontSize: 13, fontWeight: "700" },
  botaoTextoAtivo: { color: "#FFFFFF" },
  pressionado: { opacity: 0.75 },
  input: { minHeight: 48, paddingHorizontal: 13, borderWidth: 1, borderColor: "#9BB6D0", borderRadius: 8, backgroundColor: "#FFFFFF", color: "#172B3A" },
  resumo: { padding: 16, marginTop: 20, borderWidth: 1, borderColor: "#D7E4F1", borderRadius: 12, backgroundColor: "#FFFFFF" },
  numero: { color: "#123D63", fontSize: 25, fontWeight: "800", marginTop: 5 },
  blocoBarra: { marginTop: 14 },
  linhaResumo: { flexDirection: "row", justifyContent: "space-between", flexWrap: "wrap", gap: 6 },
  fundoBarra: { height: 12, backgroundColor: "#DCE7F1", borderRadius: 8, overflow: "hidden", marginTop: 6 },
  preenchimento: { height: "100%", backgroundColor: "#145DA0", borderRadius: 8 },
  legenda: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 12 },
  estado: { padding: 18, backgroundColor: "#FFFFFF", borderRadius: 10, marginTop: 16 },
  estadoTitulo: { color: "#123D63", fontSize: 18, fontWeight: "800" },
  cartao: { padding: 16, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#D7E4F1", borderLeftWidth: 5, borderLeftColor: "#145DA0", borderRadius: 10, marginTop: 12 },
  tituloCartao: { color: "#123D63", fontSize: 17, fontWeight: "800" },
  link: { color: "#145DA0", fontWeight: "800", marginTop: 10 },
  voltar: { minHeight: 48, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: "#145DA0", borderRadius: 8, marginTop: 20 },
  voltarTexto: { color: "#145DA0", fontWeight: "800" },
});
