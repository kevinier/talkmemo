import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import type { HomeStackParamList } from '../../navigation';
import Icon from '../../components/Icon';

type Props = NativeStackScreenProps<HomeStackParamList, 'Error'>;

export default function ErrorScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { type, message } = route.params;

  const getErrorMessage = () => {
    switch (type) {
      case 'microphone_permission':
        return '麦克风权限被拒绝，请在系统设置中允许访问麦克风';
      case 'network':
        return '网络连接异常，请检查网络后重试';
      case 'transcribe_failed':
        return '语音转写失败，请重试';
      default:
        return message || '出现了一些问题';
    }
  };

  const handleRetry = () => {
    navigation.goBack();
  };

  const handleGoHome = () => {
    navigation.popToTop();
  };

  return (
    <View style={styles.container}>
      <View style={styles.iconArea}>
        <Icon name="alert-circle" size={64} color={theme.error} />
      </View>
      <Text style={styles.title}>出错了</Text>
      <Text style={styles.message}>{getErrorMessage()}</Text>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.primaryButton} onPress={handleRetry}>
          <Icon name="rotate-ccw" size={18} color={theme.primaryForeground} />
          <Text style={styles.primaryButtonText}>重试</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} onPress={handleGoHome}>
          <Icon name="home" size={18} color={theme.primary} />
          <Text style={styles.secondaryButtonText}>返回首页</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  iconArea: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: theme.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: spacing.sm,
  },
  message: {
    fontSize: 15,
    color: theme.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.xl,
    maxWidth: 280,
  },
  buttons: {
    width: '100%',
    gap: spacing.md,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: theme.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.primaryForeground,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: theme.card,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: theme.border,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.primary,
  },
});
