import { Text } from "react-native";

type TabBarIconProps = {
  name: string;
  color?: string;
};

export function TabBarIcon({ name, color = "#000" }: TabBarIconProps) {
  return <Text style={{ color }}>{name}</Text>;
}
