import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MeScreen from '../screens/me/MeScreen';
import SettingsScreen from '../screens/me/SettingsScreen';
import StorageScreen from '../screens/me/StorageScreen';
import { theme, typography } from '../theme';

export type MeStackParamList = {
  Me: undefined;
  Settings: undefined;
  Storage: undefined;
};

const Stack = createNativeStackNavigator<MeStackParamList>();

export default function MeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.background,
        },
        headerTintColor: theme.textPrimary,
        headerTitleStyle: {
          fontSize: typography.display.headline.fontSize,
          fontWeight: '600',
        },
        headerShadowVisible: false,
        contentStyle: {
          backgroundColor: theme.background,
        },
      }}
    >
      <Stack.Screen
        name="Me"
        component={MeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: '设置', headerBackTitle: '返回' }}
      />
      <Stack.Screen
        name="Storage"
        component={StorageScreen}
        options={{ title: '存储空间', headerBackTitle: '返回' }}
      />
    </Stack.Navigator>
  );
}
