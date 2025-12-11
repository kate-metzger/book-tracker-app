// src/components/ui/BookListItem.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function BookListItem({ title, author, coverUri, onPress }: { title: string; author?: string; coverUri?: string; onPress?: () => void }) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', paddingVertical: theme.spacing.sm, alignItems: 'center' }}>
      {coverUri ? <Image source={{ uri: coverUri }} style={{ width: 48, height: 72, borderRadius: 8, marginRight: theme.spacing.md }} /> : null}
      <View style={{ flex: 1 }}>
        <Text style={{ color: theme.text, fontWeight: '600' }}>{title}</Text>
        {author ? <Text style={{ color: theme.muted, fontSize: 12 }}>{author}</Text> : null}
      </View>
    </TouchableOpacity>
  );
}
