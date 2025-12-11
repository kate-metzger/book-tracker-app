import BookCard from "@/components/ui/BookCard";
import { Button } from "@/components/ui/Button";
import { Header } from "@/components/ui/Header";
import { ScrollView, StyleSheet } from "react-native";

interface BookDetailsScreenProps {
  isDarkMode: boolean;
}

export default function BookDetailsScreen({ isDarkMode }: BookDetailsScreenProps) {
  const book = {
    title: "Dune",
    author: "Frank Herbert",
    coverUri: "https://via.placeholder.com/80x120",
  };

  return (
    <ScrollView style={styles.container}>
      <Header title="Book Details" />
      <BookCard title={book.title} author={book.author} coverUri={book.coverUri} />
      <Button
        variant="primary"
        isDarkMode={isDarkMode}
        onPress={() => console.log("Add to Library pressed")}
      >
        Add to Library
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
