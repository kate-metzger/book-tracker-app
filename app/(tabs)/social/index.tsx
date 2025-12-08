import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { Header } from "@/components/ui/header";
import { Avatar } from "@/components/ui/avatar";
import { router } from "expo-router";

export default function SocialScreen() {
  const screens = [
    { name: "Feed", route: "feed" },
    { name: "Friends", route: "friends" },
    { name: "Buddy Reads", route: "buddy-reads" },
    { name: "Book Clubs", route: "book-clubs" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header title="Social" />

      {screens.map((s, index) => (
        <TouchableOpacity
          key={index}
          onPress={() => router.push(`/social/${s.route}`)}
          style={styles.row}
        >
          <Avatar uri="https://via.placeholder.com/50" size={50} />
          <Header title={s.name} />
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 20,
  },
});
