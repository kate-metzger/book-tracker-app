import { Stack } from "expo-router";

export default function SocialLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Social", headerShown: false }} />
      <Stack.Screen name="feed-tab" options={{ title: "Feed", headerShown: false }} />
      <Stack.Screen name="friends-tab" options={{ title: "Friends", headerShown: false }} />
      <Stack.Screen name="buddy-reads-tab" options={{ title: "Buddy Reads", headerShown: false }} />
      <Stack.Screen name="book-clubs-tab" options={{ title: "Book Clubs", headerShown: false }} />
    </Stack>
  );
}
