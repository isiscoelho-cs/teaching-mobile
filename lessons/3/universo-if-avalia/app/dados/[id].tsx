import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { dados, rotulo } from "../../../../aula-07-estado-filtros/projeto/src/dados.mjs";
import type { Registro, Trilha } from "../../../../aula-07-estado-filtros/projeto/src/tipos";

export default function DetalheDado() {
  const params = useLocalSearchParams<{ id?: string | string[]; trilha?: string | string[] }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const trilhaParam = Array.isArray(params.trilha) ? params.trilha[0] : params.trilha;
  const trilha: Trilha | null = trilhaParam === "eda" || trilhaParam === "memorias" ? trilhaParam : null;
  const base: Registro[] = trilha === "eda" ? dados.eda : trilha === "memorias" ? dados.memorias : [];
  const item = base.find((registro) => String(registro.id) === String(id));

  function voltar() {
    if (router.canGoBack()) router.back();
    else router.replace("/dados");
  }

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo}>
        <Text style={s.marca}>IFMA · AULA 07</Text>
        <Text accessibilityRole="header" style={s.titulo}>{item?.titulo ?? "Registro não encontrado"}</Text>
        <Text style={s.texto}>{item?.descricao ?? "Este ID não existe na coleção da trilha selecionada."}</Text>
        {item ? <>
          <Text style={s.texto}>Categoria: {rotulo(item.categoria)}</Text>
          <Text style={s.texto}>ID: {String(item.id)}</Text>
          {item.periodo ? <Text style={s.texto}>Período: {item.periodo}</Text> : null}
          {item.valor !== undefined ? <Text style={s.texto}>Valor: {item.valor} {item.unidade}</Text> : null}
        </> : null}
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
  texto: { color: "#40566B", fontSize: 15, lineHeight: 23, marginTop: 12 },
  botao: { minHeight: 48, justifyContent: "center", alignItems: "center", backgroundColor: "#145DA0", borderRadius: 8, padding: 13, marginTop: 24 },
  botaoTexto: { color: "#FFFFFF", fontWeight: "800" },
  pressionado: { opacity: 0.75 },
});
