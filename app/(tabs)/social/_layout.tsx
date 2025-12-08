import { Stack } from "expo-router";

export default function SocialLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Social" }} />
      <Stack.Screen name="feed" options={{ title: "Feed" }} />
      <Stack.Screen name="friends" options={{ title: "Friends" }} />
      <Stack.Screen name="buddy-reads" options={{ title: "Buddy Reads" }} />
      <Stack.Screen name="book-clubs" options={{ title: "Book Clubs" }} />
    </Stack>
  );
}
