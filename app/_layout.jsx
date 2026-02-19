import { Stack } from "expo-router";
import { View } from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { Header } from "../components/Header";

import "../global.css";

function RootLayout() {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{ flex: 1, paddingTop: insets.top, paddingBottom: insets.bottom }}
    >
      <View style={{ flex: 1 }}>
        <Stack
          screenOptions={{
            header: () => (
              <View>
                <Header />
              </View>
            ),
          }}
        />
      </View>
    </View>
  );
}

export default function Layout() {
  return (
    <SafeAreaProvider>
      <RootLayout />
    </SafeAreaProvider>
  );
}
