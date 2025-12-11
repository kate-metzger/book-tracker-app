import { TabBarIcon } from '@/components/ui/TabBarIcon';
import { Tabs } from 'expo-router';
import HomeIcon from "@/assets/icons/home-icon.svg";
import HomeActiveIcon from "@/assets/icons/home-active-icon.svg";
import LibraryIcon from "@/assets/icons/library-icon.svg";
import LibraryActiveIcon from "@/assets/icons/library-active-icon.svg";
import DiscoverIcon from "@/assets/icons/discover-icon.svg";
import DiscoverActiveIcon from "@/assets/icons/discover-active-icon.svg";
import SocialIcon from "@/assets/icons/social-icon.svg";
import SocialActiveIcon from "@/assets/icons/social-active-icon.svg";
import ProfileIcon from "@/assets/icons/profile-icon.svg";
import ProfileActiveIcon from "@/assets/icons/profile-active-icon.svg";
import LibraryScreen from './library';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) =>
            focused ? (
              <HomeActiveIcon width={24} height={24} />
            ) : (
              <HomeIcon width={24} height={24} />
            ),
        }}
      />
      <Tabs.Screen
        name="library"
        options={{
          title: 'Library',
          tabBarIcon: ({ focused }) =>
            focused ? (
              <LibraryActiveIcon width={24} height={24} />
            ) : (
              <LibraryIcon width={24} height={24} />
            ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
          tabBarIcon: ({ focused }) =>
            focused ? (
              <DiscoverActiveIcon width={24} height={24} />
            ) : (
              <DiscoverIcon width={24} height={24} />
            ),
        }}
      />
      <Tabs.Screen
        name="social"
        options={{
          title: 'Social',
          tabBarIcon: ({ focused }) =>
            focused ? (
              <SocialActiveIcon width={24} height={24} />
            ) : (
              <SocialIcon width={24} height={24} />
            ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) =>
            focused ? (
              <ProfileActiveIcon width={24} height={24} />
            ) : (
              <ProfileIcon width={24} height={24} />
            ),
        }}
      />
    </Tabs>
  );
}
