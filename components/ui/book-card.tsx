import { View, Text, Image, StyleSheet } from "react-native";

type BookCardProps = {
  title: string;
  author: string;
  coverUri?: string;
};

export function BookCard({ title, author, coverUri }: BookCardProps) {
  return (
    <View style={styles.card}>
      {coverUri && <Image source={{ uri: coverUri }} style={styles.cover} />}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.author}>{author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginVertical: 6,
  },
  cover: {
    width: 80,
    height: 120,
    marginBottom: 8,
  },
  title: {
    fontWeight: "600",
    fontSize: 16,
  },
  author: {
    color: "#555",
  },
});
