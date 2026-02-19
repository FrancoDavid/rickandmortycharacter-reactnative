import { StyleSheet, Text, View, Image } from "react-native";
import { Link } from "expo-router";

import { IconNextPressable } from "./Styles";

export function Card({ character }) {
  return (
    <View key={character.id} className="flex-row p-4 gap-4 mb-10">
      <Image source={{ uri: character.image }} style={styles.image} />
      <View>
        <Text style={styles.title} className="text-emerald-950">
          {character.name}
        </Text>
        <Text style={styles.subtitle} className="text-emerald-900">
          {character.status}
        </Text>
        <Text style={styles.description} className="text-emerald-800">
          {character.species}
        </Text>
        <Link
          href={`/details/${character.id}`}
          className="flex-row p-4 gap-4 mb-10"
          asChild
        >
          <IconNextPressable size={24} color="white" />
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 104,
    height: 147,
    borderRadius: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 18,
  },
  description: {
    fontSize: 16,
  },
});
