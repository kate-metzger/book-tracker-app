import BookCard from "@/components/ui/BookCard";
import { Header } from "@/components/ui/Header";
import { SearchBar } from "@/components/ui/SearchBar";
import { ScrollView, StyleSheet } from "react-native";

export default function LibraryScreen() {
  const books = [
    { title: "Moby Dick", author: "Herman Melville" },
    { title: "Pride and Prejudice", author: "Jane Austen" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header title="Library" />
      <SearchBar value="" onChangeText={() => {}} placeholder="Search your library..." />
      {books.map((book, index) => (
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
