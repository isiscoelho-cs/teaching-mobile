import { StyleSheet, Text, View } from "react-native";
import { formatarValor, type IndicadorEDA } from "../src/dominio";

type CartaoIndicadorProps = { indicador: IndicadorEDA };

export function CartaoIndicador({ indicador }: CartaoIndicadorProps) {
  const emAtencao = indicador.situacao === "atencao";
  return (
    <View style={[s.cartao, emAtencao && s.cartaoAtencao]}>
      <View style={s.linhaTitulo}>
        <Text style={s.titulo}>{indicador.titulo}</Text>
        <Text style={[s.situacao, emAtencao && s.situacaoAtencao]}>
          {emAtencao ? "ATENÇÃO" : "ADEQUADO"}
        </Text>
      </View>
      <Text style={s.valor}>{formatarValor(indicador.valor, indicador.unidade)}</Text>
      <Text style={s.meta}>Meta didática: {formatarValor(indicador.meta, indicador.unidade)}</Text>
    </View>
  );
}

const s = StyleSheet.create({
  cartao: { width: "100%", backgroundColor: "#FFFFFF", borderColor: "#BBF7D0", borderLeftWidth: 6, borderRadius: 12, marginBottom: 12, padding: 16 },
  cartaoAtencao: { borderColor: "#B91C1C" },
  linhaTitulo: { flexDirection: "row", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: 8 },
  titulo: { color: "#0F172A", flex: 1, minWidth: 180, fontSize: 17, fontWeight: "700" },
  situacao: { color: "#166534", fontSize: 11, fontWeight: "800" },
  situacaoAtencao: { color: "#B91C1C" },
  valor: { color: "#166534", fontSize: 30, fontWeight: "800", marginTop: 12 },
  meta: { color: "#64748B", fontSize: 14, marginTop: 4 },
});
