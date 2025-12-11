// src/components/ui/ListItem.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  title: string;
  subtitle?: string;
  avatarUri?: string;
  onPress?: () => void;
  right?: React.ReactNode;
}

export default function ListItem({ title, subtitle, avatarUri, onPress, right }: Props) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: theme.spacing.sm }}>
      {avatarUri ? <Image source={{ uri: avatarUri }} style={{ width: 40, height: 40, borderRadius: 8, marginRight: theme.spacing.md }} /> : null}
      <View style={{ flex: 1 }}>
        <Text style={{ color: theme.text, fontWeight: '600' }}>{title}</Text>
        {subtitle ? <Text style={{ color: theme.muted, fontSize: 12 }}>{subtitle}</Text> : null}
      </View>
      {right}
    </TouchableOpacity>
  );
}
