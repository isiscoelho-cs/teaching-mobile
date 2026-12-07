import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAcoes } from "../../src/acoes-context";

export default function ListaAcoes() {
  const { acoes } = useAcoes();

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <Text style={s.marca}>IFMA · AULA 06</Text>
        <Text accessibilityRole="header" style={s.titulo}>Ações de apoio</Text>
        <Text style={s.texto}>Registros fictícios de acompanhamento. As ações são independentes dos indicadores do painel.</Text>

        <Pressable accessibilityRole="button" onPress={() => router.push("/acoes/nova")} style={({ pressed }) => [s.botao, pressed && s.pressionado]}>
          <Text style={s.botaoTexto}>Registrar nova ação</Text>
        </Pressable>

        {acoes.map((acao) => (
          <Pressable
            key={acao.id}
            accessibilityRole="button"
            accessibilityLabel={`${acao.titulo}. Abrir detalhes`}
            accessibilityHint="Abre o registro selecionado"
            onPress={() => router.push({ pathname: "/acoes/[id]", params: { id: String(acao.id) } })}
            style={({ pressed }) => [s.cartao, pressed && s.pressionado]}
          >
            <Text style={s.tituloCartao}>{acao.titulo}</Text>
            <Text style={s.texto}>{acao.resumo}</Text>
            <Text style={s.link}>Ver detalhes →</Text>
          </Pressable>
        ))}

        <Pressable accessibilityRole="button" onPress={() => router.canGoBack() ? router.back() : router.replace("/")} style={({ pressed }) => [s.botaoSecundario, pressed && s.pressionado]}>
          <Text style={s.botaoSecundarioTexto}>Voltar ao projeto</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F3F7FC" },
  conteudo: { width: "100%", maxWidth: 760, alignSelf: "center", padding: 20, paddingBottom: 40 },
  marca: { color: "#145DA0", fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  titulo: { color: "#123D63", fontSize: 28, fontWeight: "800", marginTop: 8 },
  texto: { color: "#40566B", fontSize: 15, lineHeight: 23, marginTop: 8 },
  botao: { minHeight: 48, justifyContent: "center", alignItems: "center", backgroundColor: "#145DA0", borderRadius: 8, padding: 13, marginVertical: 16 },
  botaoTexto: { color: "#FFFFFF", fontWeight: "800" },
  cartao: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#D7E4F1", borderLeftWidth: 5, borderLeftColor: "#145DA0", borderRadius: 10, padding: 16, marginBottom: 12 },
  tituloCartao: { color: "#123D63", fontSize: 17, fontWeight: "800" },
  link: { color: "#145DA0", fontWeight: "800", marginTop: 10 },
  botaoSecundario: { minHeight: 48, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#145DA0", borderRadius: 8, padding: 12, marginTop: 8 },
  botaoSecundarioTexto: { color: "#145DA0", fontWeight: "800" },
  pressionado: { opacity: 0.75 },
});
