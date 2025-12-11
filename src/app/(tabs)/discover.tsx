import BookCard from "@/components/ui/BookCard";
import { Header } from "@/components/ui/Header";
import { ScrollView, StyleSheet } from "react-native";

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
