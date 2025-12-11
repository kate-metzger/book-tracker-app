import { Button } from '@/components/ui/Button';
import { Feather } from '@expo/vector-icons';
import { FlatList, Text, View } from 'react-native';

interface Friend {
  name: string;
  avatar: string;
  booksRead: number;
  currentBook: string;
  status: 'online' | 'offline' | 'reading';
}

interface Props {
  isDarkMode: boolean;
}

const friends: Friend[] = [
  { name: 'Emma Rodriguez', avatar: '👩', booksRead: 42, currentBook: 'The Midnight Library', status: 'online' },
  { name: 'Alex Morgan', avatar: '👨', booksRead: 31, currentBook: 'Circe', status: 'offline' },
  { name: 'Jordan Kim', avatar: '🧑', booksRead: 28, currentBook: 'The Night Circus', status: 'online' },
  { name: 'Taylor Swift', avatar: '👱‍♀️', booksRead: 56, currentBook: 'Daisy Jones & The Six', status: 'reading' }
];

export default function FriendsTab({ isDarkMode }: Props) {
  return (
    <FlatList
      data={friends}
      keyExtractor={(item) => item.name}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: isDarkMode ? '#1E1E1E' : '#F5F5F5',
            padding: 12,
            borderRadius: 12,
            marginBottom: 12
          }}
        >
          <View style={{ marginRight: 12 }}>
            <Text style={{ fontSize: 32 }}>{item.avatar}</Text>
            <View
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 12,
                height: 12,
                borderRadius: 6,
                borderWidth: 2,
                borderColor: isDarkMode ? '#1E1E1E' : '#F5F5F5',
                backgroundColor:
                  item.status === 'online' ? '#00C48C' :
                  item.status === 'reading' ? '#4A90E2' :
                  '#A0A0A0'
              }}
            />
          </View>

          <View style={{ flex: 1 }}>
            <Text style={{ color: isDarkMode ? '#FFF' : '#000', fontWeight: 'bold', marginBottom: 2 }}>{item.name}</Text>
            <Text style={{ color: '#A0A0A0', fontSize: 12, marginBottom: 2 }}>{item.booksRead} books read this year</Text>
            <Text style={{ color: '#4A90E2', fontSize: 12 }}>Reading: {item.currentBook}</Text>
          </View>

          <Button
            iconLeft={<Feather name="user-plus" size={16} color={isDarkMode ? '#FFF' : '#000'} />}
            isDarkMode={isDarkMode}
          >
            Add Friend
          </Button>
        </View>
      )}
    />
  );
}
