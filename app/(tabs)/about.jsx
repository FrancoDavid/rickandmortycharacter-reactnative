import { ScrollView, Text } from "react-native";
import { Link } from "expo-router";

import { IconHomePressable } from "../../components/Styles";

export default function About() {
  return (
    <ScrollView className="flex-1 bg-green-700 p-4">
      <Link href="/" asChild>
        <IconHomePressable size={24} color="yellow" />
      </Link>

      <Text className="text-yellow-300 text-[22px] font-extrabold mb-5">
        About
      </Text>

      <Text className="text-emerald-950 text-[20px] mb-2">
        This is the about page of the application.
      </Text>
      <Text className="text-emerald-950 text-[20px] mb-10">
        Here you can find more information about the app.
      </Text>
      <Text className="text-black font-bold text-[18px] mb-10">
        Version: 1.0.0
      </Text>
    </ScrollView>
  );
}
