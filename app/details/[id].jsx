import { useLocalSearchParams, Link, router } from "expo-router";
import { ScrollView, Text, Image, View, ActivityIndicator } from "react-native";
import { useEffect, useState } from "react";

import { IconHomePressable } from "../../components/Styles";

import { getCharacter } from "../../services/rickandmorty";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    getCharacter({ id })
      .then((data) => {
        setCharacter(data || null);
      })
      .catch((error) => {
        console.error("Error fetching character:", error);
        router.back();
      });
  }, [id]);

  return (
    <View className="flex-1 bg-green-700 p-4">
      {character === null ? (
        <ActivityIndicator color="black" size="large" />
      ) : (
        <ScrollView>
          <Link href="/" asChild>
            <IconHomePressable size={24} color="yellow" />
          </Link>
          <Image
            source={{ uri: character?.image }}
            style={{
              width: 350,
              height: 300,
              borderRadius: 10,
              marginBottom: 20,
            }}
          />
          <Text className="text-yellow-300 text-[22px] font-extrabold mb-5">
            {character?.name}
          </Text>
          <Text className="text-emerald-950 text-[20px] mb-10">
            {character?.status} - {character?.species} - {character?.gender}
          </Text>
          <Text className="text-emerald-950 text-[20px] mb-3">
            Origin: {character?.origin?.name}
          </Text>
          <Text className="text-emerald-950 text-[20px] mb-10">
            Location: {character?.location?.name}
          </Text>
          <Text className="text-black font-bold text-[18px] mb-10">
            episode count: {character?.episode?.length}
          </Text>
        </ScrollView>
      )}
    </View>
  );
}
