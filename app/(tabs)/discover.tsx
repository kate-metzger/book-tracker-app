import { ScrollView, StyleSheet } from "react-native";
import { Header } from "@/components/ui/header";
import { BookCard } from "@/components/ui/book-card";

export default function DiscoverScreen() {
  const trendingBooks = [
    { title: "Dune", author: "Frank Herbert" },
    { title: "Sapiens", author: "Yuval Noah Harari" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header title="Discover" />
      {trendingBooks.map((book, index) => (
        <BookCard key={index} title={book.title} author={book.author} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
