import React from 'react';
import { TouchableOpacity, Text, ActivityIndicator, TouchableOpacityProps, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';

export interface ButtonProps extends TouchableOpacityProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
  title: string;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = ({
  variant = 'primary',
  title,
  loading = false,
  disabled,
  style,
  leftIcon,
  rightIcon,
  ...props
}: ButtonProps) => {
  const theme = useTheme();

  const isDisabled = disabled || loading;

  const getBackgroundColor = (): string => {
    if (variant === 'tertiary' || variant === 'secondary') return 'transparent';
    if (isDisabled) return theme.fillSubtle; 
    if (variant === 'primary') return theme.primary;
    if (variant === 'danger') return theme.warning; 
    return theme.primary;
  };

  const getBorderColor = (): string => {
    if (variant === 'secondary') {
       return isDisabled ? theme.border : theme.primary;
    }
    return 'transparent';
  };

  const getTextColor = (): string => {
    if (isDisabled) return theme.textMuted;
    
    if (variant === 'primary') {
        // Dark mode: Sky fill -> Navy text
        // Light mode: Blue fill -> White text
        return theme.mode === 'dark' ? tokens.color.brand.navy : tokens.color.brand.offWhite;
    }

    if (variant === 'danger') {
        // Gold fill -> Navy text usually best contrast
        return tokens.color.brand.navy;
    }

    if (variant === 'secondary' || variant === 'tertiary') {
        return theme.primary;
    }
    
    return theme.textPrimary;
  };

  const baseStyle: ViewStyle = {
    height: 48,
    borderRadius: tokens.radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: tokens.space[4],
    backgroundColor: getBackgroundColor(),
    borderWidth: variant === 'secondary' ? 1 : 0,
    borderColor: getBorderColor(),
    opacity: isDisabled && variant !== 'secondary' && variant !== 'tertiary' ? 0.6 : 1, // Visual disable for filled
  };

  const textStyle: TextStyle = {
    color: getTextColor(),
    fontSize: tokens.type.body.size, // 14
    fontWeight: '600',
    marginLeft: leftIcon ? tokens.space[2] : 0,
    marginRight: rightIcon ? tokens.space[2] : 0,
  };

  return (
    <TouchableOpacity
      style={[baseStyle, style]}
      disabled={isDisabled}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} size="small" />
      ) : (
        <>
          {leftIcon}
          <Text style={textStyle}>{title}</Text>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};

