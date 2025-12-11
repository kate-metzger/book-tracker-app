import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import BookCard from "@/components/ui/BookCard";
import { Button } from '@/components/ui/Button';
import { Image, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface HomeScreenProps {
  isDarkMode: boolean;
}

export default function HomeScreen({ isDarkMode }: HomeScreenProps) {
  const continueReading = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", coverUri: "https://via.placeholder.com/80x120" },
    { title: "1984", author: "George Orwell", coverUri: "https://via.placeholder.com/80x120" },
  ];

  const recommended = [
    { title: "Brave New World", author: "Aldous Huxley", coverUri: "https://via.placeholder.com/80x120" },
    { title: "To Kill a Mockingbird", author: "Harper Lee", coverUri: "https://via.placeholder.com/80x120" },
  ];

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <ThemedText type="title">Welcome Back!</ThemedText>
            <Image
              source={{ uri: "https://via.placeholder.com/40" }}
              style={styles.avatar}
            />
          </View>

          {/* Continue Reading Section */}
          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Continue Reading</ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              {continueReading.map((book, index) => (
                <BookCard key={index} title={book.title} author={book.author} coverUri={book.coverUri} />
              ))}
            </ScrollView>
          </View>

          {/* Recommended Section */}
          <View style={styles.section}>
            <ThemedText type="subtitle" style={styles.sectionTitle}>Recommended for You</ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
              {recommended.map((book, index) => (
                <BookCard key={index} title={book.title} author={book.author} coverUri={book.coverUri} />
              ))}
            </ScrollView>
          </View>

          {/* Add Book Button */}
          <View style={styles.section}>
            <Button
              variant="primary"
              isDarkMode={isDarkMode}
              onPress={() => console.log("Add Book pressed")}
            >
              Add a Book
            </Button>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  horizontalScroll: {
    paddingRight: 16, // gives space at end of horizontal scroll
  },
});
