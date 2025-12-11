// src/components/ui/ModalSheet.tsx
import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  title?: string;
}

export default function ModalSheet({ visible, onClose, children, title }: Props) {
  const { theme } = useTheme();
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.backdrop}>
        <View style={[{ backgroundColor: theme.card, padding: theme.spacing.md, borderRadius: theme.radii.lg }, styles.sheet]}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.sm }}>
            <Text style={{ fontWeight: '700', color: theme.text }}>{title}</Text>
            <TouchableOpacity onPress={onClose}><Text style={{ color: theme.muted }}>Close</Text></TouchableOpacity>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { borderTopLeftRadius: 16, borderTopRightRadius: 16 },
});
