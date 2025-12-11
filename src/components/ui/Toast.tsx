// src/components/ui/Toast.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Toast({ message }: { message: string }) {
  const { theme } = useTheme();
  return (
    <View style={[styles.toast, { backgroundColor: theme.surface }]}>
      <Text style={{ color: theme.text }}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  toast: { position: 'absolute', top: 48, left: 16, right: 16, padding: 12, borderRadius: 10, elevation: 5 }
});
