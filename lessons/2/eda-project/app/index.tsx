import { useState } from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { CartaoIndicador } from "../components/CartaoIndicador";
import { INDICADORES } from "../src/dominio";

export default function Index() {
  const [somenteAtencao, setSomenteAtencao] = useState<boolean>(false);
  const indicadoresVisiveis = somenteAtencao
    ? INDICADORES.filter((indicador) => indicador.situacao === "atencao")
    : INDICADORES;

  function alternarFiltro(): void {
    setSomenteAtencao((anterior) => !anterior);
  }

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <View style={s.cabecalho}>
          <Image source={require("../assets/icon.png")} style={s.imagem} resizeMode="contain" accessible={false} />
          <View style={s.cabecalhoTexto}>
            <Text style={s.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
            <Text accessibilityRole="header" style={s.titulo}>Painel EDA</Text>
            <Text style={s.introducao}>Indicadores simulados de permanência estudantil.</Text>
          </View>
        </View>
        <Text style={s.aviso}>DADOS FICTÍCIOS E AGREGADOS · Não representam uma turma real.</Text>

        <View style={s.controles}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={somenteAtencao ? "Mostrar todos os indicadores" : "Filtrar indicadores que exigem atenção"}
            accessibilityState={{ selected: somenteAtencao }}
            accessibilityHint="Altera a lista de indicadores exibidos"
            hitSlop={8}
            onPress={alternarFiltro}
            style={({ pressed }) => [s.botao, somenteAtencao && s.botaoAtivo, pressed && s.pressionado]}
          >
            <Text style={[s.textoBotao, somenteAtencao && s.textoBotaoAtivo]}>
              {somenteAtencao ? "Mostrar todos" : "Somente atenção"}
            </Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={s.contagem}>
            {indicadoresVisiveis.length} indicadores exibidos
          </Text>
        </View>

        <View style={s.lista}>
          {indicadoresVisiveis.map((indicador) => (
            <CartaoIndicador key={indicador.id} indicador={indicador} />
          ))}
        </View>
        <Text style={s.avisoRodape}>Os cartões são informativos. O filtro acima é o controle acionável.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F8FAFC" },
  conteudo: { width: "100%", maxWidth: 760, alignSelf: "center", padding: 20, paddingBottom: 36 },
  cabecalho: { flexDirection: "row", alignItems: "center", gap: 16 },
  imagem: { width: 64, height: 64, borderRadius: 12 },
  cabecalhoTexto: { flex: 1, minWidth: 0 },
  marca: { color: "#B91C1C", fontSize: 12, fontWeight: "700", letterSpacing: 0.8 },
  titulo: { color: "#166534", fontSize: 30, fontWeight: "800", marginTop: 6 },
  introducao: { color: "#334155", fontSize: 16, lineHeight: 23, marginTop: 8 },
  aviso: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 12 },
  controles: { alignItems: "center", flexDirection: "row", flexWrap: "wrap", gap: 12, marginTop: 20 },
  botao: { minHeight: 48, justifyContent: "center", backgroundColor: "#FFFFFF", borderColor: "#166534", borderRadius: 999, borderWidth: 2, paddingHorizontal: 16, paddingVertical: 10 },
  botaoAtivo: { backgroundColor: "#166534" },
  textoBotao: { color: "#166534", fontSize: 14, fontWeight: "700" },
  textoBotaoAtivo: { color: "#FFFFFF" },
  pressionado: { opacity: 0.75, transform: [{ scale: 0.98 }] },
  contagem: { color: "#334155", fontSize: 14, fontWeight: "700" },
  lista: { marginTop: 16 },
  avisoRodape: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 6 },
});
