// src/components/ui/Checkbox.tsx
import { useTheme } from '@/hooks/useTheme';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface Props {
  checked: boolean;
  onToggle: () => void;
  label?: string;
}

export default function Checkbox({ checked, onToggle, label }: Props) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onToggle} style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <View style={{
        width: 20, height: 20, borderRadius: 4,
        backgroundColor: checked ? theme.primary : 'transparent',
        borderWidth: 1, borderColor: checked ? theme.primary : theme.border,
        alignItems: 'center', justifyContent: 'center'
      }}>
        {checked ? <Feather name="check" size={14} color="#fff" /> : null}
      </View>
      {label ? <Text style={{ color: theme.text }}>{label}</Text> : null}
    </TouchableOpacity>
  );
}
