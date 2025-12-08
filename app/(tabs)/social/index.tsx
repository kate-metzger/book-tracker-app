import { ScrollView, StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Button } from '@/components/ui/button';

export default function SocialHome() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <ThemedText type="title">Social</ThemedText>

      <ThemedView>
        <Button title="Go to Feed" onPress={() => {}} />
        <Button title="Friends" onPress={() => {}} />
        <Button title="Buddy Reads" onPress={() => {}} />
        <Button title="Book Clubs" onPress={() => {}} />
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({ container: { padding: 16 } });
