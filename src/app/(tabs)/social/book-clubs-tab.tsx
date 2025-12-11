import { Button } from '@/components/ui/Button';
import { Feather } from '@expo/vector-icons';
import { FlatList, Image, Text, View } from 'react-native';

interface Club {
  name: string;
  members: number;
  currentBook: string;
  cover: string;
  type: 'public' | 'private';
  nextMeeting: string;
}

interface Props {
  isDarkMode: boolean;
}

const bookClubs: Club[] = [
  {
    name: 'Fantasy Fanatics',
    members: 234,
    currentBook: 'The Name of the Wind',
    cover: 'https://images.unsplash.com/photo-1711185892790-4cabb6701cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    type: 'public',
    nextMeeting: 'Dec 12'
  },
  {
    name: 'Romance Readers Club',
    members: 156,
    currentBook: 'The Seven Husbands',
    cover: 'https://images.unsplash.com/photo-1739521949473-a703e0536ddf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    type: 'private',
    nextMeeting: 'Dec 15'
  },
  {
    name: 'Sci-Fi Explorers',
    members: 189,
    currentBook: 'Project Hail Mary',
    cover: 'https://images.unsplash.com/photo-1759234008322-70456fcf6aec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
    type: 'public',
    nextMeeting: 'Dec 18'
  }
];

export default function BookClubsTab({ isDarkMode }: Props) {
  return (
    <FlatList
      data={bookClubs}
      keyExtractor={(item) => item.name}
      contentContainerStyle={{ padding: 16 }}
      ListHeaderComponent={() => (
        <Button variant="primary" fullWidth isDarkMode={isDarkMode} onPress={() => {}}>
          + Create New Club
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
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                <Text style={{ color: isDarkMode ? '#FFF' : '#000', fontWeight: 'bold' }}>{item.name}</Text>
                {item.type === 'private' ? (
                  <Feather name="lock" size={14} color="#A0A0A0" style={{ marginLeft: 4 }} />
                ) : (
                  <Feather name="globe" size={14} color="#4A90E2" style={{ marginLeft: 4 }} />
                )}
              </View>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Feather name="users" size={14} color="#A0A0A0" />
                <Text style={{ color: '#A0A0A0', fontSize: 12 }}>{item.members} members · Next: {item.nextMeeting}</Text>
              </View>
            </View>
          </View>

          <View style={{ flexDirection: 'row', marginBottom: 8 }}>
            <Image source={{ uri: item.cover }} style={{ width: 48, height: 72, borderRadius: 8, marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 10, color: '#A0A0A0', marginBottom: 2 }}>CURRENTLY READING</Text>
              <Text style={{ color: isDarkMode ? '#FFF' : '#000', fontSize: 12 }}>{item.currentBook}</Text>
            </View>
          </View>

          <Button variant="secondary" fullWidth size="sm" isDarkMode={isDarkMode} onPress={() => {}}>
            View Club
          </Button>
        </View>
      )}
      ListFooterComponent={() => (
        <Button variant="secondary" fullWidth size="sm" isDarkMode={isDarkMode} onPress={() => {}}>
          Browse All Clubs
        </Button>
      )}
    />
  );
}

