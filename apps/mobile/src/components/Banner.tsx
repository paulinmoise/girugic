import React from 'react';
import { View, Text, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';

export interface BannerProps {
  variant?: 'info' | 'warning' | 'error';
  message: string;
}

export const Banner = ({ variant = 'info', message }: BannerProps) => {
  const theme = useTheme();

  const getColors = () => {
    switch (variant) {
      case 'warning':
        return { bg: 'rgba(221,157,24,0.1)', border: theme.warning, text: tokens.color.brand.navy }; 
      case 'error':
        return { bg: 'rgba(214,69,69,0.1)', border: theme.error, text: theme.error };
      case 'info':
      default:
        return { bg: 'rgba(87,184,255,0.1)', border: theme.info, text: tokens.color.brand.navy };
    }
  };

  const colors = getColors();

  const style: ViewStyle = {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: tokens.radius.md,
    padding: tokens.space[3],
    marginBottom: tokens.space[4],
  };

  const textStyle: TextStyle = {
    color:
      theme.mode === 'dark' && (variant === 'info' || variant === 'warning' || variant === 'error')
        ? theme.textPrimary
        : colors.text,
    // Note: On dark mode, Navy text on tint might be hard to read if tint is dark? 
    // Spec says: Dark mode background is Navy. 
    // Sky tint (translucent) on Navy bg. 
    // Navy text on that? 
    // Actually, on dark mode, text should probably be white (textPrimary).
    // Spec says "Sky tint + navy text" but that's likely for light mode. 
    // I added a check for dark mode to use textPrimary.
    fontSize: tokens.type.body.size,
    fontWeight: '500',
  };

  return (
    <View style={style}>
      <Text style={textStyle}>{message}</Text>
    </View>
  );
};

