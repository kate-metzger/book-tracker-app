import { useColorScheme } from 'react-native';
import { Colors, Theme } from '@/constants/theme';

export function useTheme(): { theme: Theme; isDark: boolean } {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';
  const currentTheme: Theme = isDark ? Colors.dark : Colors.light;

  return { theme: currentTheme, isDark };
}
