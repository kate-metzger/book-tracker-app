import { ScrollView, StyleSheet } from "react-native";
import { Header } from "@/components/ui/header";
import { BookCard } from "@/components/ui/book-card";
import { Avatar } from "@/components/ui/avatar";

export default function HomeScreen() {
  const recentBooks = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", coverUri: "https://via.placeholder.com/80x120" },
    { title: "1984", author: "George Orwell", coverUri: "https://via.placeholder.com/80x120" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Header title="Welcome Back!" />
      {recentBooks.map((book, index) => (
        <BookCard key={index} title={book.title} author={book.author} coverUri={book.coverUri} />
      ))}

      <Avatar uri="https://via.placeholder.com/50" size={50} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
});
