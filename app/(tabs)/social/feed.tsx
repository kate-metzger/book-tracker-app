import { View, Text, StyleSheet } from "react-native";

export default function SocialFeedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Social Feed</Text>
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
