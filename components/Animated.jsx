import { useEffect, useRef } from "react";
import { Animated } from "react-native";

import { Card } from "./Card";

export function AnimatedItem({ item, index }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      delay: index * 300,
      useNativeDriver: true,
    }).start();
  }, [opacity, index]);

  return (
    <Animated.View style={{ opacity }}>
      <Card character={item} />
    </Animated.View>
  );
}
