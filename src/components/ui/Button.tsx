import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

interface ButtonProps {
  children?: React.ReactNode;       // text or custom node
  iconLeft?: React.ReactNode;       // left icon
  iconRight?: React.ReactNode;      // right icon
  isDarkMode?: boolean;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  style?: any;
}

export function Button({
  children,
  iconLeft,
  iconRight,
  isDarkMode = false,
  onPress,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  isLoading = false,
  style,
}: ButtonProps) {
  const bg =
    variant === 'primary'
      ? isDarkMode
        ? '#4A90E2'
        : '#007AFF'
      : variant === 'secondary'
      ? isDarkMode
        ? '#333'
        : '#E5E5E5'
      : 'transparent';

  const color =
    variant === 'primary'
      ? '#FFF'
      : isDarkMode
      ? '#FFF'
      : '#000';

  const padding = size === 'sm' ? 8 : size === 'lg' ? 14 : 10;
  const opacity = disabled || isLoading ? 0.6 : 1;

  return (
    <TouchableOpacity
      disabled={disabled || isLoading}
      onPress={onPress}
      style={[
        styles.button,
        {
          backgroundColor: bg,
          padding,
          width: fullWidth ? '100%' : undefined,
          opacity,
        },
        style,
      ]}
    >
      <View style={styles.content}>

        {/* Left icon */}
        {iconLeft && !isLoading && (
          <View style={styles.iconLeft}>{iconLeft}</View>
        )}

        {/* Loading Spinner */}
        {isLoading ? (
          <ActivityIndicator size="small" color={color} />
        ) : typeof children === 'string' ? (
          <Text style={[styles.text, { color }]}>{children}</Text>
        ) : (
          children
        )}

        {/* Right icon */}
        {iconRight && !isLoading && (
          <View style={styles.iconRight}>{iconRight}</View>
        )}

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  iconLeft: {
    marginRight: 4,
  },
  iconRight: {
    marginLeft: 4,
  },
  text: {
    fontWeight: '600',
    fontSize: 14,
  },
});
