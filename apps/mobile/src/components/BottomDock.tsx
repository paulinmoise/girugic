import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme/ThemeProvider';
import { tokens } from '../theme/tokens';

export const BottomDock = ({ state, descriptors, navigation }: BottomTabBarProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { bottom: insets.bottom || 20 }]} pointerEvents="box-none">
      <BlurView 
        intensity={80} 
        tint={theme.mode === 'dark' ? 'dark' : 'light'} 
        style={[
            styles.dock, 
            { 
                backgroundColor: theme.mode === 'dark' ? 'rgba(3,34,81,0.5)' : 'rgba(254,254,254,0.5)',
                borderColor: theme.border
            }
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const Icon = options.tabBarIcon;
          
          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              style={styles.tab}
            >
              <View style={[
                  styles.iconContainer, 
                  isFocused && { backgroundColor: tokens.color.brand.navy }
              ]}>
                 {Icon && Icon({ 
                     focused: isFocused, 
                     color: isFocused ? tokens.color.brand.gold : (theme.mode === 'dark' ? tokens.color.brand.offWhite : tokens.color.brand.navy), 
                     size: 24 
                 })}
              </View>
            </TouchableOpacity>
          );
        })}
      </BlurView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  dock: {
    flexDirection: 'row',
    height: 64,
    borderRadius: tokens.radius.pill,
    paddingHorizontal: tokens.space[2],
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '90%', 
    maxWidth: 400,
    overflow: 'hidden', 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  }
});

