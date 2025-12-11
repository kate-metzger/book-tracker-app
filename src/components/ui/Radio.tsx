// src/components/ui/Radio.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface Props {
  selected: boolean;
  onPress: () => void;
  label?: string;
}

export default function Radio({ selected, onPress, label }: Props) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <View style={{
        width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: theme.border,
        alignItems: 'center', justifyContent: 'center'
      }}>
        {selected ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: theme.primary }} /> : null}
      </View>
      {label ? <Text style={{ color: theme.text }}>{label}</Text> : null}
    </TouchableOpacity>
  );
}
