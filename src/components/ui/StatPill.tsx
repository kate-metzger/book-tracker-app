// src/components/ui/StatPill.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Text, View } from 'react-native';

export default function StatPill({ value, label }: { value: string; label?: string }) {
  const { theme } = useTheme();
  return (
    <View style={{ backgroundColor: theme.surface, padding: 8, borderRadius: 999, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: theme.text, fontWeight: '700' }}>{value}</Text>
      {label ? <Text style={{ color: theme.muted, fontSize: 12 }}>{label}</Text> : null}
    </View>
  );
}
