import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import CollectionsScreen from '../screens/collections/CollectionsScreen';
import CollectionDetailScreen from '../screens/collections/CollectionDetailScreen';
import CollectionEditScreen from '../screens/collections/CollectionEditScreen';
import { theme, typography } from '../theme';

export type CollectionsStackParamList = {
  Collections: undefined;
  CollectionDetail: { id: string };
  CollectionEdit: { id?: string };
};

const Stack = createNativeStackNavigator<CollectionsStackParamList>();

export default function CollectionsStack() {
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
        name="Collections"
        component={CollectionsScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CollectionDetail"
        component={CollectionDetailScreen}
        options={{ title: '文集详情', headerBackTitle: '返回' }}
      />
      <Stack.Screen
        name="CollectionEdit"
        component={CollectionEditScreen}
        options={{ title: '编辑文集', headerBackTitle: '取消' }}
      />
    </Stack.Navigator>
  );
}
