import AntDesign from "@expo/vector-icons/AntDesign";

export function InfoIcon(props) {
  return (
    <AntDesign
      name="info-circle"
      size={props.size || 24}
      color={props.color || "white"}
      {...props}
    />
  );
}

export function HomeIcon(props) {
  return (
    <AntDesign
      name="home"
      size={props.size || 24}
      color={props.color || "white"}
      {...props}
    />
  );
}

export function NextIcon(props) {
  return (
    <AntDesign
      name="right"
      size={props.size || 24}
      color={props.color || "white"}
      {...props}
    />
  );
}
