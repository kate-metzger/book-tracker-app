import { View, Text, StyleSheet } from "react-native";

export default function SocialBuddyReadsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buddy Reads</Text>
    </View>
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
