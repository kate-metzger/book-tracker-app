import { ScrollView, StyleSheet, Text } from "react-native";
import { Header } from "@/components/ui/header";
import { BookCard } from "@/components/ui/book-card";
import { Button } from "@/components/ui/button";

export default function BookDetailsScreen() {
  const book = {
    title: "Dune",
    author: "Frank Herbert",
    coverUri: "https://via.placeholder.com/80x120",
  };

  return (
    <ScrollView style={styles.container}>
      <Header title="Book Details" />
      <BookCard title={book.title} author={book.author} coverUri={book.coverUri} />
      <Button title="Add to Library" onPress={() => alert("Added!")} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
});
