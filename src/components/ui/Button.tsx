import React, { useState } from "react";
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Platform,
} from "react-native";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children?: React.ReactNode;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  isDarkMode?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  onPress?: () => void;
}

export function Button({
  children,
  iconLeft,
  iconRight,
  variant = "primary",
  size = "md",
  disabled = false,
  isLoading = false,
  fullWidth = false,
  onPress,
}: ButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false); // for web only

  const getBackgroundColor = () => {
    if (disabled) return "#ccc";

    if (variant === "primary") return pressed ? "#0064DB" : "#007AFF";
    if (variant === "secondary") return pressed ? "#ddd" : "#eee";
    if (variant === "ghost") return "transparent";
    return "#007AFF";
  };

  const getTextColor = () => {
    if (variant === "primary") return "#fff";
    if (variant === "secondary") return "#000";
    if (variant === "ghost") return "#007AFF";
    return "#fff";
  };

  const padding = size === "sm" ? 8 : size === "lg" ? 14 : 10;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || isLoading}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          padding,
          width: fullWidth ? "100%" : undefined,
          opacity: disabled ? 0.6 : 1,
        },
      ]}
    >
      <View style={styles.content}>
        {iconLeft && !isLoading && <View style={styles.iconLeft}>{iconLeft}</View>}

        {isLoading ? (
          <ActivityIndicator color={getTextColor()} />
        ) : typeof children === "string" ? (
          <Text style={[styles.text, { color: getTextColor() }]}>{children}</Text>
        ) : (
          children
        )}

        {iconRight && !isLoading && <View style={styles.iconRight}>{iconRight}</View>}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    justifyContent: "center",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  iconLeft: { marginRight: 4 },
  iconRight: { marginLeft: 4 },
  text: { fontWeight: "600", fontSize: 14 },
});
