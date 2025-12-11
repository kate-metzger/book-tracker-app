// src/components/ui/EmptyState.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';

export default function EmptyState({ title, subtitle, actionLabel, onAction }: { title: string; subtitle?: string; actionLabel?: string; onAction?: () => void }) {
  const { theme } = useTheme();
  return (
    <View style={{ alignItems: 'center', padding: theme.spacing.lg }}>
      <Image source={require('@/assets/images/empty-illustration.png')} style={{ width: 160, height: 120, marginBottom: theme.spacing.md }} />
      <Text style={{ fontWeight: '700', marginBottom: 6, color: theme.text }}>{title}</Text>
      {subtitle ? <Text style={{ color: theme.muted, textAlign: 'center', marginBottom: theme.spacing.md }}>{subtitle}</Text> : null}
      {actionLabel ? <TouchableOpacity onPress={onAction}><Text style={{ color: theme.primary }}>{actionLabel}</Text></TouchableOpacity> : null}
    </View>
  );
}
