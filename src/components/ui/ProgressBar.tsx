// src/components/ui/ProgressBar.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { View } from 'react-native';

export default function ProgressBar({ value }: { value: number }) {
  const { theme } = useTheme();
  const pct = Math.max(0, Math.min(100, value));
  return (
    <View style={{ height: 8, backgroundColor: theme.border, borderRadius: 8, overflow: 'hidden' }}>
      <View style={{ width: `${pct}%`, height: '100%', backgroundColor: theme.primary }} />
    </View>
  );
}
