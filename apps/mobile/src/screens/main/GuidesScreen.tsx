import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '../../theme/ThemeProvider';

export const GuidesScreen = () => {
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: theme.textPrimary }}>Guides Screen</Text>
    </View>
  );
};

