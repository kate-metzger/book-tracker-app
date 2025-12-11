// src/components/ui/Badge.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Text, View } from 'react-native';

export default function Badge({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  return (
    <View style={{ backgroundColor: theme.primary, paddingVertical: 4, paddingHorizontal: 8, borderRadius: 999 }}>
      <Text style={{ color: '#fff', fontSize: 12 }}>{children}</Text>
    </View>
  );
}
