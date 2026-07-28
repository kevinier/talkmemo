import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import type { HomeStackParamList } from '../../navigation';

type Props = NativeStackScreenProps<HomeStackParamList, 'Transcribing'>;

const stages = ['语音转写中...', 'AI 整理中...'];

export default function TranscribingScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const [progress, setProgress] = React.useState(0);
  const [stageIndex, setStageIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 5 + 1;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            navigation.replace('MemoirDetail', { id: route.params.id });
          }, 1000);
          return 100;
        }
        if (next > 50 && stageIndex === 0) {
          setStageIndex(1);
        }
        return next;
      });
    }, 300);
    return () => clearInterval(interval);
  }, [navigation, route.params.id, stageIndex]);

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={styles.indicatorWrapper}>
          <ActivityIndicator size="large" color={theme.primary} />
        </View>

        <Text style={styles.percentText}>{Math.round(progress)}%</Text>
        <Text style={styles.stageText}>{stages[stageIndex]}</Text>

        <View style={styles.progressBarBg}>
          <View
            style={[styles.progressBarFill, { width: `${progress}%` }]}
          />
        </View>

        {progress > 70 && (
          <View style={styles.previewContainer}>
            <Text style={styles.previewLabel}>预览片段</Text>
            <Text style={styles.previewText} numberOfLines={3}>
              记得那是一个夏天的午后，我和小伙伴们一起去村头的小河边玩耍...
            </Text>
          </View>
        )}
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
    paddingHorizontal: spacing.xl,
  },
  progressContainer: {
    alignItems: 'center',
    width: '100%',
  },
  indicatorWrapper: {
    marginBottom: spacing.xl,
  },
  percentText: {
    fontSize: 48,
    fontWeight: '300',
    color: theme.textPrimary,
    marginBottom: spacing.sm,
  },
  stageText: {
    fontSize: 18,
    color: theme.textSecondary,
    marginBottom: spacing.lg,
  },
  progressBarBg: {
    width: '100%',
    height: 6,
    backgroundColor: theme.borderLight,
    borderRadius: 3,
    marginBottom: spacing.xl,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: theme.primary,
    borderRadius: 3,
  },
  previewContainer: {
    width: '100%',
    backgroundColor: theme.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: theme.border,
  },
  previewLabel: {
    fontSize: 13,
    color: theme.textTertiary,
    marginBottom: spacing.sm,
  },
  previewText: {
    fontSize: 15,
    color: theme.textPrimary,
    lineHeight: 22,
  },
});
