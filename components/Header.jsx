import { View } from "react-native";

import { Logo } from "./Logo";

export function Header() {
  return (
    <View className="flex items-center justify-center gap-10 bg-green-700 p-0 m-0">
      <Logo />
    </View>
  );
}
