import { Button } from '@/components/ui/Button';
import { Feather } from '@expo/vector-icons';
import { FlatList, Image, Text, View } from 'react-native';

interface BuddyRead {
  book: string;
  cover: string;
  partner: string;
  yourProgress: number;
  theirProgress: number;
  messages: number;
}

interface Props {
  isDarkMode: boolean;
}

const buddyReads: BuddyRead[] = [
  {
    book: 'Project Hail Mary',
    cover: 'https://images.unsplash.com/photo-1759234008322-70456fcf6aec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    partner: 'Emma Rodriguez',
    yourProgress: 67,
    theirProgress: 45,
    messages: 12
  },
  {
    book: 'The Way of Kings',
    cover: 'https://images.unsplash.com/photo-1711185892790-4cabb6701cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    partner: 'Alex Morgan',
    yourProgress: 23,
    theirProgress: 31,
    messages: 5
  }
];

export default function BuddyReadsTab({ isDarkMode }: Props) {
  return (
    <FlatList
      data={buddyReads}
      keyExtractor={(item) => item.book}
      contentContainerStyle={{ padding: 16 }}
      ListHeaderComponent={() => (
        <Button variant="primary" fullWidth isDarkMode={isDarkMode} onPress={() => {}}>
          + Start New Buddy Read
        </Button>
      )}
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
            <Image source={{ uri: item.cover }} style={{ width: 64, height: 96, borderRadius: 8, marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ color: isDarkMode ? '#FFF' : '#000', fontWeight: 'bold', marginBottom: 2 }}>{item.book}</Text>
              <Text style={{ color: '#A0A0A0', fontSize: 12, marginBottom: 4 }}>with {item.partner}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Feather name="message-circle" size={14} color="#4A90E2" />
                <Text style={{ color: '#4A90E2', fontSize: 12, marginLeft: 4 }}>{item.messages} messages</Text>
              </View>
            </View>
          </View>

          {/* Progress Bars */}
          <View style={{ marginBottom: 8 }}>
            <Text style={{ fontSize: 12, color: '#A0A0A0' }}>Your Progress: {item.yourProgress}%</Text>
            <View style={{ height: 6, backgroundColor: isDarkMode ? '#404040' : '#E0E0E0', borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
              <View style={{ width: `${item.yourProgress}%`, height: '100%', backgroundColor: '#4A90E2' }} />
            </View>
            <Text style={{ fontSize: 12, color: '#A0A0A0' }}>{item.partner}'s Progress: {item.theirProgress}%</Text>
            <View style={{ height: 6, backgroundColor: isDarkMode ? '#404040' : '#E0E0E0', borderRadius: 3, overflow: 'hidden' }}>
              <View style={{ width: `${item.theirProgress}%`, height: '100%', backgroundColor: '#00C48C' }} />
            </View>
          </View>
          <Button variant="primary" size="sm" fullWidth isDarkMode={isDarkMode} onPress={() => {}}>
            Open Chat
          </Button>
        </View>
      )}
    />
  );
}
