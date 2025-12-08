import { ScrollView, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";

export default function FriendsScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedText type="title">Friends</ThemedText>
      <ThemedText>Your friend list and requests go here.</ThemedText>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});
