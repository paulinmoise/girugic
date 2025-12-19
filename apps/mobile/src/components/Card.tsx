import React from 'react';
import { View, TouchableOpacity, Text, ViewStyle, ViewProps } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';

export interface CardProps extends ViewProps {
  variant?: 'default' | 'interactive' | 'info' | 'warning';
  onPress?: () => void;
  title?: string;
  children?: React.ReactNode;
}

export const Card = ({
  variant = 'default',
  onPress,
  title,
  children,
  style,
  ...props
}: CardProps) => {
  const theme = useTheme();

  const getBackgroundColor = () => {
    // Basic hex manipulation or hardcoded tints for now
    if (variant === 'info') return theme.mode === 'dark' ? 'rgba(87,184,255,0.15)' : 'rgba(87,184,255,0.08)';
    if (variant === 'warning') return theme.mode === 'dark' ? 'rgba(221,157,24,0.15)' : 'rgba(221,157,24,0.08)';
    return theme.surface;
  };
  
  const getBorderColor = () => {
      if (variant === 'info') return theme.info; // Sky
      if (variant === 'warning') return theme.warning; // Gold
      return theme.border;
  };

  const baseStyle: ViewStyle = {
    backgroundColor: getBackgroundColor(),
    borderRadius: tokens.radius.lg, // 24
    padding: tokens.space[4],
    borderWidth: 1,
    borderColor: getBorderColor(),
  };

  const Container = (onPress || variant === 'interactive') ? TouchableOpacity : View;

  return (
    <Container
      style={[baseStyle, style]}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      {...props}
    >
      {title && (
        <Text style={{ 
            fontSize: tokens.type.h3.size, 
            fontWeight: '700', 
            marginBottom: tokens.space[2],
            color: theme.textPrimary 
        }}>
          {title}
        </Text>
      )}
      {children}
    </Container>
  );
};

