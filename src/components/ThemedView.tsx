import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { StyleProp, View, ViewProps, ViewStyle } from 'react-native';

export type ThemedViewProps = ViewProps & {
  style?: StyleProp<ViewStyle>;
  surface?: boolean; // optional: use surface color instead of background
};

export function ThemedView({ style, surface = false, ...props }: ThemedViewProps) {
  const { theme } = useTheme();

  return (
    <View
      style={[{ backgroundColor: surface ? theme.surface : theme.background }, style]}
      {...props}
    />
  );
}
