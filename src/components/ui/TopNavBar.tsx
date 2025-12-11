import { useTheme } from '@/hooks/useTheme';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface TopNavBarProps {
  title: string;
  showSearch?: boolean;
  onBackPress?: () => void;
  onSearchPress?: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  title,
  showSearch = false,
  onBackPress,
  onSearchPress,
}) => {
  const { theme, isDark } = useTheme();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: theme.background,
        borderBottomWidth: 1,
        borderBottomColor: isDark ? '#404040' : '#E0E0E0',
      }}
    >
      <TouchableOpacity onPress={onBackPress}>
        <Feather
          name="arrow-left"
          size={24}
          color={theme.text}
        />
      </TouchableOpacity>

      <Text
        style={{
          flex: 1,
          textAlign: 'center',
          fontSize: 18,
          fontWeight: 'bold',
          color: theme.text,
        }}
      >
        {title}
      </Text>

      {showSearch ? (
        <TouchableOpacity onPress={onSearchPress}>
          <Feather
            name="search"
            size={24}
            color={theme.text}
          />
        </TouchableOpacity>
      ) : (
        <View style={{ width: 24 }} /> // placeholder to balance the layout
      )}
    </View>
  );
};