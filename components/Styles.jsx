import { Pressable } from "react-native";

import { InfoIcon, HomeIcon, NextIcon } from "../components/Icons";

export function IconInfoPressable({ size = 24, color = "white", onPress }) {
  return (
    <Pressable onPress={onPress} className="p-2 rounded-full active:opacity-70">
      <InfoIcon size={size} color={color} />
    </Pressable>
  );
}

export function IconHomePressable({ size = 24, color = "white", onPress }) {
  return (
    <Pressable onPress={onPress} className="p-2 rounded-full active:opacity-70">
      <HomeIcon size={size} color={color} />
    </Pressable>
  );
}

export function IconNextPressable({ size = 24, color = "white", onPress }) {
  return (
    <Pressable onPress={onPress} className="p-2 rounded-full active:opacity-70">
      <NextIcon size={size} color={color} />
    </Pressable>
  );
}
