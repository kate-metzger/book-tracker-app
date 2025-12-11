// src/components/ui/UserAvatar.tsx
import React from 'react';
import { View, Image, Text } from 'react-native';

export default function UserAvatar({ uri, size = 40, initials }: { uri?: string; size?: number; initials?: string }) {
  if (uri) return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: size / 2 }} />;
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: '#ddd', alignItems: 'center', justifyContent: 'center' }}>
      <Text>{initials ?? 'U'}</Text>
    </View>
  );
}
