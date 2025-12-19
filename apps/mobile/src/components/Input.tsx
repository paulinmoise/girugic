import React from 'react';
import { TextInput, View, Text, TextInputProps, TextStyle, ViewStyle } from 'react-native';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';

export interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helper?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = ({
  label,
  error,
  helper,
  leftIcon,
  rightIcon,
  style,
  ...props
}: InputProps) => {
  const theme = useTheme();

  const containerStyle: ViewStyle = {
    marginBottom: tokens.space[4],
  };

  const labelStyle: TextStyle = {
    fontSize: tokens.type.caption.size,
    fontWeight: tokens.type.caption.weight as any,
    lineHeight: tokens.type.caption.lineHeight,
    color: theme.textMuted,
    marginBottom: tokens.space[1],
  };

  const inputContainerStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderRadius: tokens.radius.sm, // 12
    backgroundColor: theme.surface, // Use surface color for input bg
    borderWidth: 1,
    borderColor: error ? theme.error : theme.border,
    paddingHorizontal: tokens.space[3],
  };

  const inputStyle: TextStyle = {
    flex: 1,
    color: theme.textPrimary,
    fontSize: tokens.type.body.size,
    height: '100%',
    marginLeft: leftIcon ? tokens.space[2] : 0,
    marginRight: rightIcon ? tokens.space[2] : 0,
  };

  const helperStyle: TextStyle = {
    fontSize: tokens.type.caption.size,
    lineHeight: tokens.type.caption.lineHeight,
    color: error ? theme.error : theme.textMuted,
    marginTop: tokens.space[1],
  };

  return (
    <View style={containerStyle}>
      {label && <Text style={labelStyle}>{label}</Text>}
      <View style={inputContainerStyle}>
        {leftIcon}
        <TextInput
          style={[inputStyle, style]}
          placeholderTextColor={theme.textMuted}
          selectionColor={theme.primary}
          {...props}
        />
        {rightIcon}
      </View>
      {(error || helper) && (
        <Text style={helperStyle}>{error || helper}</Text>
      )}
    </View>
  );
};

