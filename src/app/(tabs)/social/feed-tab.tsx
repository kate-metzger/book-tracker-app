import { Button } from '@/components/ui/Button';
import { FlatList, Text, View } from 'react-native';

interface FeedItem {
  user: string;
  avatar: string;
  action: string;
  book: string;
  rating?: number;
  review?: string;
  time: string;
  likes: number;
  comments: number;
}

interface Props {
  isDarkMode: boolean;
}

const feedItems: FeedItem[] = [
  {
    user: 'Emma Rodriguez',
    avatar: '👩',
    action: 'finished reading',
    book: 'The Midnight Library',
    rating: 5,
    time: '2 hours ago',
    likes: 12,
    comments: 3
  },
  {
    user: 'Jordan Kim',
    avatar: '🧑',
    action: 'started reading',
    book: 'The Night Circus',
    time: '5 hours ago',
    likes: 8,
    comments: 1
  },
  {
    user: 'Alex Morgan',
    avatar: '👨',
    action: 'posted a review for',
    book: 'Circe',
    rating: 4.5,
    review: "Beautiful retelling of mythology. Miller's prose is stunning!",
    time: '1 day ago',
    likes: 24,
    comments: 7
  }
];

export default function FeedTab({ isDarkMode }: Props) {
  return (
    <FlatList
      data={feedItems}
      keyExtractor={(_, index) => index.toString()}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View
          style={{
            backgroundColor: isDarkMode ? '#1E1E1E' : '#F5F5F5',
            padding: 12,
            borderRadius: 12,
            marginBottom: 12
          }}
        >
          <View style={{ flexDirection: 'row', marginBottom: 8 }}>
            <Text style={{ fontSize: 24, marginRight: 8 }}>{item.avatar}</Text>
            <View style={{ flex: 1 }}>
              <Text style={{ color: isDarkMode ? '#FFF' : '#000' }}>
                <Text style={{ fontWeight: 'bold' }}>{item.user}</Text>{' '}
                <Text style={{ color: '#A0A0A0' }}>{item.action}</Text>{' '}
                <Text style={{ color: '#4A90E2' }}>{item.book}</Text>
              </Text>
              <Text style={{ fontSize: 10, color: '#A0A0A0' }}>{item.time}</Text>
            </View>
          </View>

          {item.review && (
            <Text style={{ fontSize: 12, marginBottom: 8, color: isDarkMode ? '#E0E0E0' : '#666' }}>
              "{item.review}"
            </Text>
          )}

          <View style={{ flexDirection: 'row', gap: 16 }}>
            <Button variant="secondary" isDarkMode={isDarkMode} onPress={() => {}}>
              <Text style={{ color: isDarkMode ? '#FFF' : '#000' }}>👍 {item.likes}</Text>
            </Button>
            <Button variant="secondary" isDarkMode={isDarkMode} onPress={() => {}}>
              <Text style={{ color: isDarkMode ? '#FFF' : '#000' }}>💬 {item.comments}</Text>
            </Button>
          </View>
        </View>
      )}
      ListFooterComponent={() => (
        <Button variant="secondary" size="sm" isDarkMode={isDarkMode} onPress={() => {}}>
          Load More
        </Button>
      )}
    />
  );
}
