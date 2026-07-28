import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';

import HomeStack from './HomeStack';
import CollectionsStack from './CollectionsStack';
import MeStack from './MeStack';
import { theme } from '../theme';
import Icon from '../components/Icon';

export type RootTabParamList = {
  HomeTab: undefined;
  CollectionsTab: undefined;
  MeTab: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: theme.primary,
          tabBarInactiveTintColor: theme.textTertiary,
          tabBarStyle: {
            backgroundColor: theme.background,
            borderTopColor: theme.border,
            borderTopWidth: 0.5,
            height: Platform.OS === 'ios' ? 84 : 60,
            paddingBottom: Platform.OS === 'ios' ? 28 : 8,
            paddingTop: 6,
          },
          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '500',
          },
          headerShown: false,
        }}
      >
        <Tab.Screen
          name="HomeTab"
          component={HomeStack}
          options={{
            tabBarLabel: '回忆',
            tabBarIcon: ({ color, size }) => (
              <Icon name="book-open" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="CollectionsTab"
          component={CollectionsStack}
          options={{
            tabBarLabel: '文集',
            tabBarIcon: ({ color, size }) => (
              <Icon name="library" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="MeTab"
          component={MeStack}
          options={{
            tabBarLabel: '我的',
            tabBarIcon: ({ color, size }) => (
              <Icon name="user" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
