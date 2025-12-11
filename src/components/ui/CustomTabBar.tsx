// src/components/ui/CustomTabBar.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface Tab {
  key: string;
  label: string;
  icon?: React.ReactNode;
}

interface Props {
  tabs: Tab[];
  active: string;
  onChange: (key: string) => void;
}

export default function CustomTabBar({ tabs, active, onChange }: Props) {
  const { theme } = useTheme();
  return (
    <View style={{ flexDirection: 'row', padding: theme.spacing.sm, gap: 8 }}>
      {tabs.map(t => (
        <TouchableOpacity key={t.key} onPress={() => onChange(t.key)} style={{
          paddingVertical: theme.spacing.sm,
          paddingHorizontal: theme.spacing.md,
          borderRadius: theme.radii.md,
          backgroundColor: active === t.key ? theme.primary : theme.surface
        }}>
          <Text style={{ color: active === t.key ? '#fff' : theme.text }}>{t.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
