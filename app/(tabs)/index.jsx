import { View, Text } from "react-native";
import { Link } from "expo-router";

import Main from "../../components/Main";
import { IconInfoPressable } from "../../components/Styles";

export default function Home() {
  return (
    <View className="flex-1 bg-green-700 p-4">
      {/* Header */}
      <View className="flex-row items-center justify-center gap-2 mb-4">
        <Text className="text-yellow-300 text-[22px] font-extrabold">
          Characters
        </Text>
        <Link href="/about" asChild>
          <IconInfoPressable size={24} color="yellow" />
        </Link>
      </View>

      {/* Lista */}
      <View className="flex-1">
        <Main />
      </View>
    </View>
  );
}
