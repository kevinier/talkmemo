import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/home/HomeScreen';
import SearchScreen from '../screens/home/SearchScreen';
import RecordScreen from '../screens/home/RecordScreen';
import TranscribingScreen from '../screens/home/TranscribingScreen';
import MemoirDetailScreen from '../screens/home/MemoirDetailScreen';
import EditMemoirScreen from '../screens/home/EditMemoirScreen';
import ShareScreen from '../screens/home/ShareScreen';
import MediaPreviewScreen from '../screens/home/MediaPreviewScreen';
import ErrorScreen from '../screens/home/ErrorScreen';
import { theme, typography } from '../theme';

export type HomeStackParamList = {
  Home: undefined;
  Search: undefined;
  Record: undefined;
  Transcribing: { id: string };
  MemoirDetail: { id: string };
  EditMemoir: { id: string };
  Share: { id: string };
  MediaPreview: { id: string; attachmentId: string };
  Error: { type: string; message?: string };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStack() {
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
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Search"
        component={SearchScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Record"
        component={RecordScreen}
        options={{ headerShown: false, presentation: 'fullScreenModal' }}
      />
      <Stack.Screen
        name="Transcribing"
        component={TranscribingScreen}
        options={{ title: '正在整理', headerBackTitle: '返回' }}
      />
      <Stack.Screen
        name="MemoirDetail"
        component={MemoirDetailScreen}
        options={{ title: '回忆详情', headerBackTitle: '返回' }}
      />
      <Stack.Screen
        name="EditMemoir"
        component={EditMemoirScreen}
        options={{ title: '编辑回忆', headerBackTitle: '取消' }}
      />
      <Stack.Screen
        name="Share"
        component={ShareScreen}
        options={{ title: '分享导出', headerBackTitle: '返回' }}
      />
      <Stack.Screen
        name="MediaPreview"
        component={MediaPreviewScreen}
        options={{ headerShown: false, presentation: 'fullScreenModal' }}
      />
      <Stack.Screen
        name="Error"
        component={ErrorScreen}
        options={{ title: '出错了', headerBackTitle: '返回' }}
      />
    </Stack.Navigator>
  );
}
