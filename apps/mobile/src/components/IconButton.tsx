import React from 'react';
import { TouchableOpacity, TouchableOpacityProps, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';

export interface IconButtonProps extends TouchableOpacityProps {
  icon: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'ghost' | 'filled' | 'outlined';
  accessibilityLabel: string;
}

export const IconButton = ({
  icon,
  size = 'md',
  variant = 'ghost',
  accessibilityLabel,
  style,
  disabled,
  ...props
}: IconButtonProps) => {
  const theme = useTheme();

  const sizeMap = {
    sm: 32,
    md: 44,
    lg: 48,
  };
  
  const dimension = sizeMap[size];

  const getBackgroundColor = () => {
    if (variant === 'filled') return theme.fillSubtle;
    return 'transparent';
  };

  const getBorderColor = () => {
    if (variant === 'outlined') return theme.border;
    return 'transparent';
  };

  const baseStyle: ViewStyle = {
    width: dimension,
    height: dimension,
    borderRadius: dimension / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: getBackgroundColor(),
    borderWidth: variant === 'outlined' ? 1 : 0,
    borderColor: getBorderColor(),
    opacity: disabled ? 0.5 : 1,
  };

  return (
    <TouchableOpacity
      style={[baseStyle, style]}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      disabled={disabled}
      activeOpacity={0.7}
      {...props}
    >
      {icon}
    </TouchableOpacity>
  );
};

