import { TopNavBar } from '@/components/ui/TopNavBar';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";
import BookClubsTab from './book-clubs-tab';
import BuddyReadsTab from './buddy-reads-tab';
import FeedTab from './feed-tab';
import FriendsTab from './friends-tab';

interface SocialProps {
  isDarkMode: boolean;
}

export default function Social({ isDarkMode }: SocialProps) {
  const [activeTab, setActiveTab] = useState<'friends' | 'buddy-reads' | 'clubs' | 'feed'>('friends');

  const tabs = [
    { key: 'friends', label: 'Friends' },
    { key: 'buddy-reads', label: 'Buddy Reads' },
    { key: 'clubs', label: 'Book Clubs' },
    { key: 'feed', label: 'Feed' }
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDarkMode ? '#2C2C2C' : '#FFF' }}>
      <TopNavBar title="Social" showSearch />

      <ScrollView horizontal contentContainerStyle={{ padding: 10 }}>
        {tabs.map((tab) => (
          <Button
            key={tab.key}
            onPress={() => setActiveTab(tab.key as any)}
            variant={activeTab === tab.key ? 'primary' : 'secondary'}
            isDarkMode={isDarkMode}
          >
            {tab.label}
          </Button>
        ))}
      </ScrollView>

      <View style={{ flex: 1 }}>
        {activeTab === 'friends' && <FriendsTab isDarkMode={isDarkMode} />}
        {activeTab === 'buddy-reads' && <BuddyReadsTab isDarkMode={isDarkMode} />}
        {activeTab === 'clubs' && <BookClubsTab isDarkMode={isDarkMode} />}
        {activeTab === 'feed' && <FeedTab isDarkMode={isDarkMode} />}
      </View>
    </SafeAreaView>
  );
}
