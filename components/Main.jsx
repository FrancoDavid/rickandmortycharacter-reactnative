import { ActivityIndicator, View, FlatList } from "react-native";
import { useEffect, useState } from "react";

import { AnimatedItem } from "../components/Animated";

import { getCharacters } from "../services/rickandmorty";

export default function Main() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    getCharacters()
      .then((data) => {
        setCharacters(data.results || []);
      })
      .catch((error) => {
        setCharacters([]);
      });
  }, []);

  return (
    <View className="flex-1 items-center justify-center">
      {characters.length === 0 ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" />
        </View>
      ) : (
        <FlatList
          data={characters}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item, index }) => (
            <AnimatedItem item={item} index={index} />
          )}
        />
      )}
    </View>
  );
}
