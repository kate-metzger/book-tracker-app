// src/components/ui/Divider.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { View } from 'react-native';

export default function Divider({ style }: { style?: any }) {
  const { theme } = useTheme();
  return <View style={[{ height: 1, backgroundColor: theme.border, width: '100%' }, style]} />;
}
