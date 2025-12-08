import { Image, StyleSheet } from "react-native";

type AvatarProps = {
  uri: string;
  size?: number;
};

export function Avatar({ uri, size = 50 }: AvatarProps) {
  return <Image source={{ uri }} style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]} />;
}

const styles = StyleSheet.create({
  avatar: {
    borderWidth: 1,
    borderColor: "#ccc",
  },
});
