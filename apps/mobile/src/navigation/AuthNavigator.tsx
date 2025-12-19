import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SplashScreen } from '../screens/auth/SplashScreen';
import { LoginChooserScreen } from '../screens/auth/LoginChooserScreen';

export type AuthStackParamList = {
  Splash: undefined;
  LoginChooser: undefined;
  // Login, SignUp, etc. to come
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="LoginChooser" component={LoginChooserScreen} />
    </Stack.Navigator>
  );
};

