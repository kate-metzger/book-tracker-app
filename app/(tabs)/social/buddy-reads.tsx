import { ScrollView, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";

export default function BuddyReadsScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedText type="title">Buddy Reads</ThemedText>
      <ThemedText>Shared reading sessions appear here.</ThemedText>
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
