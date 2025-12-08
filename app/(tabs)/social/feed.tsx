import { ScrollView, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";

export default function FeedScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedText type="title">Feed</ThemedText>
      <ThemedText>This is where activity from friends will appear.</ThemedText>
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
