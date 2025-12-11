// src/components/ui/Switch.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Switch as RNSwitch, Text, View } from 'react-native';

interface Props {
  value: boolean;
  onChange: (v: boolean) => void;
  label?: string;
}

export default function Toggle({ value, onChange, label }: Props) {
  const { theme } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginVertical: theme.spacing.sm }}>
      {label ? <Text style={{ color: theme.text }}>{label}</Text> : null}
      <RNSwitch value={value} onValueChange={onChange} trackColor={{ true: theme.primary }} thumbColor={value ? theme.primaryStrong : undefined} />
    </View>
  );
}
