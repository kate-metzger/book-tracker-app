/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform } from 'react-native';

export const Colors = {
  light: {
    background: '#FFFFFF',
    surface: '#F5F5F5',
    text: '#111827',
    muted: '#6B7280',
    primary: '#007AFF',
    primaryStrong: '#0064DB',
    success: '#00C48C',
    danger: '#FF4D4F',
    border: '#E5E7EB',
    card: '#FFFFFF',
    icon: '#111827',
    spacing: {
        xs: 6,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
      },
      radii: {
        sm: 6,
        md: 10,
        lg: 14,
      },
      shadows: {
        small: { elevation: 2 },
        medium: { elevation: 4 },
        large: { elevation: 8 },
      },
  },

  dark: {
    background: '#0B0F12',
    surface: '#111316',
    text: '#F3F4F6',
    muted: '#9CA3AF',
    primary: '#4A90E2',
    primaryStrong: '#2C6FB2',
    success: '#00C48C',
    danger: '#FF6B6B',
    border: '#1F2937',
    card: '#0F1720',
    icon: '#F3F4F6',
    spacing: {
        xs: 6,
        sm: 8,
        md: 12,
        lg: 16,
        xl: 24,
      },
      radii: {
        sm: 6,
        md: 10,
        lg: 14,
      },
      shadows: {
        small: { elevation: 2 },
        medium: { elevation: 4 },
        large: { elevation: 8 },
      },
  },
};

export type Theme = typeof Colors.light;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
