import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/ui/Header";
import { ScrollView, StyleSheet, Text } from "react-native";

interface ProfileScreenProps {
  isDarkMode: boolean;
}

export default function ProfileScreen({ isDarkMode }: ProfileScreenProps) {
  return (
    <ScrollView style={styles.container}>
      <Header title="Profile" />
      <Avatar uri="https://via.placeholder.com/80" size={80} />
      <Text style={styles.name}>Kate Metzger</Text>
      <Button
          variant="primary"
          isDarkMode={isDarkMode}
          onPress={() => console.log("Edit Profile pressed")}
        >
          Edit Profile
        </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  name: { fontSize: 20, fontWeight: "600", marginVertical: 12 },
});
