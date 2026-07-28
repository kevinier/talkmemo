import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import type { HomeStackParamList } from '../../navigation';
import Icon from '../../components/Icon';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Record'>;

export default function RecordScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [isRecording, setIsRecording] = React.useState(true);
  const [duration, setDuration] = React.useState(0);

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isRecording) {
      interval = setInterval(() => {
        setDuration((d) => d + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatDuration = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleClose = () => {
    navigation.goBack();
  };

  const handlePauseResume = () => {
    setIsRecording(!isRecording);
  };

  const handleFinish = () => {
    if (duration < 3) {
      return;
    }
    navigation.replace('Transcribing', { id: 'demo-1' });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Icon name="x" size={24} color={theme.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.timeText}>{formatDuration(duration)}</Text>
        <View style={{ width: 44 }} />
      </View>

      <View style={styles.waveContainer}>
        <View style={styles.waveform}>
          {[...Array(40)].map((_, i) => (
            <View
              key={i}
              style={[
                styles.waveBar,
                {
                  height: isRecording
                    ? Math.random() * 60 + 20
                    : 20 + Math.sin(i * 0.5) * 10,
                  backgroundColor: isRecording ? theme.primary : theme.border,
                },
              ]}
            />
          ))}
        </View>
        <Text style={styles.durationText}>{formatDuration(duration)}</Text>
        <Text style={styles.tipText}>
          {isRecording ? '正在聆听...' : '已暂停'}
        </Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.secondaryButton} onPress={handlePauseResume}>
          <Text style={styles.secondaryButtonText}>
            {isRecording ? '暂停' : '继续'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.primaryButton, duration < 3 && styles.primaryButtonDisabled]}
          onPress={handleFinish}
          disabled={duration < 3}
        >
          <Text style={styles.primaryButtonText}>完成</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: 60,
    paddingBottom: spacing.md,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeText: {
    fontSize: 17,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  waveContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 120,
    gap: 4,
    marginBottom: spacing.xl,
  },
  waveBar: {
    width: 3,
    borderRadius: 2,
  },
  durationText: {
    fontSize: 48,
    fontWeight: '300',
    color: theme.textPrimary,
    letterSpacing: 2,
    marginBottom: spacing.md,
  },
  tipText: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingBottom: 60,
  },
  secondaryButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    backgroundColor: theme.primarySurface,
    minWidth: 100,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: theme.primary,
  },
  primaryButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    backgroundColor: theme.primary,
    minWidth: 100,
    alignItems: 'center',
  },
  primaryButtonDisabled: {
    opacity: 0.4,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.primaryForeground,
  },
});
