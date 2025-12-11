// src/components/ui/Card.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';

export default function Card({ children, style, ...rest }: ViewProps) {
  const { theme } = useTheme();
  return (
    <View style={[{ backgroundColor: theme.card, borderRadius: theme.radii.md, padding: theme.spacing.md }, styles.shadow, style]} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: { shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
});
