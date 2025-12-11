import { Stack } from "expo-router";

export default function SocialLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Social" }} />
      <Stack.Screen name="feed-tab" options={{ title: "Feed" }} />
      <Stack.Screen name="friends-tab" options={{ title: "Friends" }} />
      <Stack.Screen name="buddy-reads-tab" options={{ title: "Buddy Reads" }} />
      <Stack.Screen name="book-clubs-tab" options={{ title: "Book Clubs" }} />
    </Stack>
  );
}
