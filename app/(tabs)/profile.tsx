import { ScrollView, StyleSheet, Text } from "react-native";
import { Header } from "@/components/ui/header";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      <Header title="Profile" />
      <Avatar uri="https://via.placeholder.com/80" size={80} />
      <Text style={styles.name}>Katherine Metzger</Text>
      <Button title="Edit Profile" onPress={() => alert("Edit Profile pressed")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  name: { fontSize: 20, fontWeight: "600", marginVertical: 12 },
});
