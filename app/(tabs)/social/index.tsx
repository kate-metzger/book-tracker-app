import { ScrollView, StyleSheet } from "react-native";
import { Header } from "@/components/ui/header";
import { Avatar } from "@/components/ui/avatar";

export default function SocialScreen() {
  const friends = [
    { name: "Alice", avatar: "https://via.placeholder.com/50" },
    { name: "Bob", avatar: "https://via.placeholder.com/50" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header title="Social" />
      {friends.map((friend, index) => (
        <Avatar key={index} uri={friend.avatar} size={50} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
