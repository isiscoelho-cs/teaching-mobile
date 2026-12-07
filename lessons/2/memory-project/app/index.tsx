import { useState } from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { CartaoMemoria } from "../components/CartaoMemoria";
import { MEMORIAS } from "../src/dominio";

export default function Index() {
  const [idSelecionada, setIdSelecionada] = useState<number | null>(null);
  const memoriaSelecionada = MEMORIAS.find((memoria) => memoria.id === idSelecionada);

  function alternarSelecao(id: number): void {
    setIdSelecionada((atual) => (atual === id ? null : id));
  }

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <View style={s.cabecalho}>
          <Image source={require("../assets/icon.png")} style={s.imagem} resizeMode="contain" accessible={false} />
          <View style={s.cabecalhoTexto}>
            <Text style={s.marca}>IFMA · PROTÓTIPO DIDÁTICO</Text>
            <Text accessibilityRole="header" style={s.titulo}>Memórias Quilombolas</Text>
            <Text style={s.introducao}>Selecione um registro fictício para visualizar seus detalhes.</Text>
          </View>
        </View>

        <View style={s.lista}>
          {MEMORIAS.map((memoria) => (
            <CartaoMemoria
              key={memoria.id}
              memoria={memoria}
              selecionada={memoria.id === idSelecionada}
              aoSelecionar={alternarSelecao}
            />
          ))}
        </View>

        {memoriaSelecionada ? (
          <View style={s.detalhes} accessibilityLiveRegion="polite">
            <Text style={s.rotuloDetalhes}>MEMÓRIA SELECIONADA</Text>
            <Text style={s.tituloDetalhes}>{memoriaSelecionada.titulo}</Text>
            <Text style={s.textoDetalhes}>{memoriaSelecionada.resumo}</Text>
            {memoriaSelecionada.ano !== undefined ? (
              <Text style={s.textoDetalhes}>Ano: {memoriaSelecionada.ano}</Text>
            ) : null}
          </View>
        ) : (
          <Text accessibilityLiveRegion="polite" style={s.vazio}>Nenhuma memória selecionada.</Text>
        )}

        <Text style={s.aviso}>Dados fictícios: não representam comunidades ou acontecimentos reais.</Text>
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
  titulo: { color: "#166534", fontSize: 28, fontWeight: "800", marginTop: 6 },
  introducao: { color: "#334155", fontSize: 15, lineHeight: 22, marginTop: 8 },
  lista: { marginTop: 20 },
  detalhes: { backgroundColor: "#166534", borderRadius: 12, marginTop: 8, padding: 18 },
  rotuloDetalhes: { color: "#DCFCE7", fontSize: 12, fontWeight: "700", letterSpacing: 0.7 },
  tituloDetalhes: { color: "#FFFFFF", fontSize: 20, fontWeight: "800", marginTop: 5 },
  textoDetalhes: { color: "#F0FDF4", fontSize: 15, lineHeight: 22, marginTop: 8 },
  vazio: { color: "#334155", fontSize: 15, marginTop: 10, textAlign: "center" },
  aviso: { color: "#64748B", fontSize: 12, lineHeight: 18, marginTop: 20, textAlign: "center" },
});
