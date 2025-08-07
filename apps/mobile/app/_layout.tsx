import "react-native-get-random-values";
import { Stack } from "expo-router";

import "../utils/polyfills";
import Providers from "@/app/providers";

export default function RootLayout() {
  return (
    <Providers>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </Providers>
  );
}
