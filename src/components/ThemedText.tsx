import { useTheme } from '@/hooks/useTheme';
import React from 'react';
import { StyleProp, Text, TextProps, TextStyle } from 'react-native';

export type ThemedTextProps = TextProps & {
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
  style?: StyleProp<TextStyle>;
};

export function ThemedText({ type = 'default', style, ...rest }: ThemedTextProps) {
  const { theme } = useTheme();
  let textStyle: TextStyle = { color: theme.text };

  switch (type) {
    case 'title':
      textStyle = { ...textStyle, fontSize: 32, fontWeight: 'bold', lineHeight: 32 };
      break;
    case 'defaultSemiBold':
      textStyle = { ...textStyle, fontSize: 16, fontWeight: '600', lineHeight: 24 };
      break;
    case 'subtitle':
      textStyle = { ...textStyle, fontSize: 20, fontWeight: 'bold' };
      break;
    case 'link':
      textStyle = { ...textStyle, fontSize: 16, lineHeight: 30, color: theme.primary };
      break;
    case 'default':
    default:
      textStyle = { ...textStyle, fontSize: 16, lineHeight: 24 };
      break;
  }

  return <Text style={[textStyle, style]} {...rest} />;
}
