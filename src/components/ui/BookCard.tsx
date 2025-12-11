// src/components/ui/BookCard.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  title: string;
  author?: string;
  coverUri?: string;
  onPress?: () => void;
  small?: boolean;
}

export default function BookCard({ title, author, coverUri, onPress, small }: Props) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', padding: theme.spacing.sm, backgroundColor: theme.surface, borderRadius: theme.radii.md }}>
      {coverUri ? <Image source={{ uri: coverUri }} style={{ width: small ? 48 : 64, height: small ? 72 : 96, borderRadius: 8, marginRight: theme.spacing.md }} /> : null}
      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: '700', color: theme.text }}>{title}</Text>
        {author ? <Text style={{ color: theme.muted, fontSize: 12 }}>{author}</Text> : null}
      </View>
    </TouchableOpacity>
  );
}
