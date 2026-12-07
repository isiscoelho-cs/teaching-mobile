import { useRef, useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAcoes } from "../../src/acoes-context";

export default function NovaAcao() {
  const { registrarAcao } = useAcoes();
  const [titulo, setTitulo] = useState("");
  const [resumo, setResumo] = useState("");
  const [erroTitulo, setErroTitulo] = useState("");
  const [erroResumo, setErroResumo] = useState("");
  const [enviando, setEnviando] = useState(false);
  const enviandoRef = useRef(false);

  function salvar() {
    if (enviandoRef.current) return;
    const tituloLimpo = titulo.trim();
    const resumoLimpo = resumo.trim();
    const novoErroTitulo = tituloLimpo.length < 3 ? "O título precisa ter pelo menos 3 caracteres." : "";
    const novoErroResumo = resumoLimpo.length < 10 ? "O resumo precisa ter pelo menos 10 caracteres." : "";
    setErroTitulo(novoErroTitulo);
    setErroResumo(novoErroResumo);
    if (novoErroTitulo || novoErroResumo) return;

    enviandoRef.current = true;
    setEnviando(true);
    const nova = registrarAcao(tituloLimpo, resumoLimpo);
    router.replace({ pathname: "/acoes/[id]", params: { id: String(nova.id) } });
  }

  function voltar() {
    if (router.canGoBack()) router.back();
    else router.replace("/acoes");
  }

  return (
    <SafeAreaView style={s.tela}>
      <ScrollView contentContainerStyle={s.conteudo} keyboardShouldPersistTaps="handled">
        <Text style={s.marca}>IFMA · AULA 06</Text>
        <Text accessibilityRole="header" style={s.titulo}>Registrar ação de apoio</Text>
        <Text style={s.texto}>Preencha os dois campos. Os dados são fictícios e ficam somente na memória do aplicativo.</Text>

        <View style={s.campo}>
          <Text style={s.rotulo}>Título (mínimo 3 caracteres)</Text>
          <TextInput
            accessibilityLabel="Título da ação"
            accessibilityState={{ disabled: enviando }}
            value={titulo}
            onChangeText={(valor) => { setTitulo(valor); setErroTitulo(""); }}
            editable={!enviando}
            style={[s.input, erroTitulo ? s.inputErro : null]}
            returnKeyType="next"
          />
          {erroTitulo ? <Text accessibilityRole="alert" style={s.erro}>{erroTitulo}</Text> : null}
        </View>

        <View style={s.campo}>
          <Text style={s.rotulo}>Resumo (mínimo 10 caracteres)</Text>
          <TextInput
            accessibilityLabel="Resumo da ação"
            value={resumo}
            onChangeText={(valor) => { setResumo(valor); setErroResumo(""); }}
            editable={!enviando}
            multiline
            textAlignVertical="top"
            style={[s.input, s.multilinha, erroResumo ? s.inputErro : null]}
          />
          {erroResumo ? <Text accessibilityRole="alert" style={s.erro}>{erroResumo}</Text> : null}
        </View>

        <Pressable accessibilityRole="button" accessibilityState={{ disabled: enviando }} disabled={enviando} onPress={salvar} style={({ pressed }) => [s.botao, pressed && s.pressionado, enviando && s.desabilitado]}>
          <Text style={s.botaoTexto}>{enviando ? "Registrando..." : "Registrar ação"}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" disabled={enviando} onPress={voltar} style={({ pressed }) => [s.botaoSecundario, pressed && s.pressionado]}>
          <Text style={s.botaoSecundarioTexto}>Cancelar</Text>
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
  texto: { color: "#40566B", fontSize: 15, lineHeight: 23, marginTop: 10, marginBottom: 12 },
  campo: { marginTop: 14 },
  rotulo: { color: "#174B78", fontSize: 14, fontWeight: "800", marginBottom: 7 },
  input: { minHeight: 48, paddingHorizontal: 13, paddingVertical: 11, backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#9BB6D0", borderRadius: 8, color: "#172B3A", fontSize: 15 },
  multilinha: { minHeight: 120 },
  inputErro: { borderColor: "#A32020", borderWidth: 2 },
  erro: { color: "#A32020", fontSize: 13, fontWeight: "700", marginTop: 6 },
  botao: { minHeight: 48, justifyContent: "center", alignItems: "center", backgroundColor: "#145DA0", borderRadius: 8, padding: 13, marginTop: 22 },
  botaoTexto: { color: "#FFFFFF", fontWeight: "800" },
  botaoSecundario: { minHeight: 48, justifyContent: "center", alignItems: "center", borderWidth: 1, borderColor: "#145DA0", borderRadius: 8, padding: 13, marginTop: 10 },
  botaoSecundarioTexto: { color: "#145DA0", fontWeight: "800" },
  pressionado: { opacity: 0.75 },
  desabilitado: { opacity: 0.55 },
});
