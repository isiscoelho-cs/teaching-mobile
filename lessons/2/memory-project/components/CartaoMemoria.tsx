import { Pressable, StyleSheet, Text } from "react-native";
import { criarLegenda, type Memoria } from "../src/dominio";

type CartaoMemoriaProps = {
  memoria: Memoria;
  selecionada: boolean;
  aoSelecionar: (id: number) => void;
};

export function CartaoMemoria({ memoria, selecionada, aoSelecionar }: CartaoMemoriaProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${memoria.titulo}. ${criarLegenda(memoria)}`}
      accessibilityHint={selecionada ? "Fecha os detalhes desta memória" : "Abre os detalhes desta memória"}
      accessibilityState={{ selected: selecionada, expanded: selecionada }}
      hitSlop={6}
      onPress={() => aoSelecionar(memoria.id)}
      style={({ pressed }) => [s.cartao, selecionada && s.cartaoSelecionado, pressed && s.pressionado]}
    >
      <Text style={s.titulo}>{memoria.titulo}</Text>
      <Text style={s.legenda}>{criarLegenda(memoria)}</Text>
      <Text style={s.acao}>{selecionada ? "Toque para fechar" : "Toque para conhecer"}</Text>
    </Pressable>
  );
}

const s = StyleSheet.create({
  cartao: { minHeight: 64, justifyContent: "center", backgroundColor: "#FFFFFF", borderColor: "#CBD5E1", borderWidth: 2, borderRadius: 12, padding: 16, marginBottom: 12 },
  cartaoSelecionado: { backgroundColor: "#F0FDF4", borderColor: "#2F9E41" },
  titulo: { color: "#0F172A", fontSize: 18, fontWeight: "700" },
  legenda: { color: "#475569", fontSize: 14, marginTop: 5 },
  acao: { color: "#166534", fontSize: 14, fontWeight: "700", marginTop: 10 },
  pressionado: { opacity: 0.75, transform: [{ scale: 0.99 }] },
});
