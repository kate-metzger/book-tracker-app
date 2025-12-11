// src/components/ui/Input.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

interface Props extends TextInputProps {
  label?: string;
  helper?: string;
  error?: string;
  iconLeft?: React.ReactNode;
}

export default function Input({ label, helper, error, iconLeft, style, ...rest }: Props) {
  const { theme } = useTheme();
  return (
    <View style={{ marginBottom: theme.spacing.md }}>
      {label ? <Text style={[styles.label, { color: theme.text }]}>{label}</Text> : null}
      <View style={[styles.row, { backgroundColor: theme.surface, borderColor: error ? theme.danger : theme.border }]}>
        {iconLeft ? <View style={styles.icon}>{iconLeft}</View> : null}
        <TextInput
          placeholderTextColor={theme.muted}
          style={[styles.input, { color: theme.text }, style]}
          {...rest}
        />
      </View>
      {error ? <Text style={[styles.error, { color: theme.danger }]}>{error}</Text> : helper ? <Text style={[styles.helper, { color: theme.muted }]}>{helper}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { marginBottom: 6, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 10, paddingHorizontal: 10 },
  icon: { marginRight: 8 },
  input: { flex: 1, paddingVertical: 10 },
  error: { marginTop: 6, fontSize: 12 },
  helper: { marginTop: 6, fontSize: 12 },
});
