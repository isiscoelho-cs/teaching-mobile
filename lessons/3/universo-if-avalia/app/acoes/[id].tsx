import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAcoes } from "../../src/acoes-context";

export default function DetalheAcao() {
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const { acoes } = useAcoes();
  const acao = acoes.find((item) => String(item.id) === String(id));

  function voltar() {
    if (router.canGoBack()) router.back();
    else router.replace("/acoes");
  }

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <Text style={s.marca}>IFMA · AULA 06</Text>
        <Text accessibilityRole="header" style={s.titulo}>{acao?.titulo ?? "Registro não encontrado"}</Text>
        <Text style={s.texto}>{acao?.resumo ?? "Este identificador não corresponde a uma ação disponível."}</Text>
        {acao ? <Text style={s.id}>Identificador: {String(acao.id)}</Text> : null}
        <Pressable accessibilityRole="button" onPress={voltar} style={({ pressed }) => [s.botao, pressed && s.pressionado]}>
          <Text style={s.botaoTexto}>Voltar à lista</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: "#F3F7FC" },
  conteudo: { width: "100%", maxWidth: 760, alignSelf: "center", padding: 20, paddingBottom: 40 },
  marca: { color: "#145DA0", fontSize: 12, fontWeight: "800", letterSpacing: 1 },
  titulo: { color: "#123D63", fontSize: 26, fontWeight: "800", marginTop: 8 },
  texto: { color: "#40566B", fontSize: 16, lineHeight: 25, marginTop: 16 },
  id: { color: "#64748B", fontSize: 13, marginTop: 16 },
  botao: { minHeight: 48, justifyContent: "center", alignItems: "center", backgroundColor: "#145DA0", borderRadius: 8, padding: 13, marginTop: 24 },
  botaoTexto: { color: "#FFFFFF", fontWeight: "800" },
  pressionado: { opacity: 0.75 },
});
