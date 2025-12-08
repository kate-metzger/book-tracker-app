import { ScrollView, StyleSheet } from "react-native";
import { ThemedText } from "@/components/themed-text";

export default function SocialBookClubsScreen() {
  return (
    <ScrollView style={styles.container}>
      <ThemedText type="title">Book Clubs</ThemedText>
      <ThemedText>Join or create book clubs here.</ThemedText>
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
