import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/main/HomeScreen';
import { GuidesScreen } from '../screens/main/GuidesScreen';
import { FoodScreen } from '../screens/main/FoodScreen';
import { EventsScreen } from '../screens/main/EventsScreen';
import { CommunityScreen } from '../screens/main/CommunityScreen';
import { BottomDock } from '../components/BottomDock';
import { FontAwesome6 } from '@expo/vector-icons';

export type MainTabParamList = {
  Home: undefined;
  Guides: undefined;
  Food: undefined;
  Events: undefined;
  Community: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

export const MainNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <BottomDock {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome6 name="house" color={color} size={size} />,
          tabBarAccessibilityLabel: 'Home Tab',
        }}
      />
      <Tab.Screen 
        name="Guides" 
        component={GuidesScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome6 name="book-open" color={color} size={size} />,
          tabBarAccessibilityLabel: 'Guides Tab',
        }}
      />
      <Tab.Screen 
        name="Food" 
        component={FoodScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome6 name="utensils" color={color} size={size} />,
          tabBarAccessibilityLabel: 'Food Tab',
        }}
      />
      <Tab.Screen 
        name="Events" 
        component={EventsScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome6 name="calendar-days" color={color} size={size} />,
          tabBarAccessibilityLabel: 'Events Tab',
        }}
      />
      <Tab.Screen 
        name="Community" 
        component={CommunityScreen}
        options={{
          tabBarIcon: ({ color, size }) => <FontAwesome6 name="users" color={color} size={size} />,
          tabBarAccessibilityLabel: 'Community Tab',
        }}
      />
    </Tab.Navigator>
  );
};

