import { Stack } from "expo-router";
import { AcoesProvider } from "../src/acoes-context";

export default function RootLayout() {
  return (
    <AcoesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AcoesProvider>
  );
}
