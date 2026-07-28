import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import { useMemoirStore } from '../../store';
import type { HomeStackParamList } from '../../navigation';
import Icon from '../../components/Icon';

type Props = NativeStackScreenProps<HomeStackParamList, 'MemoirDetail'>;

export default function MemoirDetailScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { getMemoirById } = useMemoirStore();
  const memoir = getMemoirById(route.params.id);

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [showTranscript, setShowTranscript] = React.useState(false);

  React.useEffect(() => {
    navigation.setOptions({
      title: memoir?.title || '回忆详情',
      headerRight: () => (
        <TouchableOpacity onPress={() => {}}>
          <Icon name="more-horizontal" size={20} color={theme.textPrimary} />
        </TouchableOpacity>
      ),
    });
  }, [navigation, memoir?.title]);

  if (!memoir) {
    return (
      <View style={styles.container}>
        <Text>加载中...</Text>
      </View>
    );
  }

  const formatDuration = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={styles.title}>{memoir.title}</Text>

        <View style={styles.metaRow}>
          {memoir.memoirDate && (
            <Text style={styles.dateText}>{memoir.memoirDate}</Text>
          )}
          {memoir.eraTag && (
            <View style={styles.eraTag}>
              <Text style={styles.eraTagText}>{memoir.eraTag}</Text>
            </View>
          )}
        </View>

        <Text style={styles.contentText}>{memoir.content}</Text>
      </View>

      <View style={styles.audioSection}>
        <Text style={styles.sectionLabel}>录音回放</Text>
        <View style={styles.audioPlayer}>
          <TouchableOpacity
            style={styles.playButton}
            onPress={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? (
              <Icon name="pause" size={20} color={theme.primaryForeground} />
            ) : (
              <Icon name="play" size={20} color={theme.primaryForeground} />
            )}
          </TouchableOpacity>
          <View style={styles.audioProgress}>
            <View style={styles.audioProgressBar}>
              <View style={[styles.audioProgressFill, { width: '35%' }]} />
            </View>
            <View style={styles.audioTimeRow}>
              <Text style={styles.audioTimeText}>1:23</Text>
              <Text style={styles.audioTimeText}>
                {formatDuration(memoir.durationSeconds)}
              </Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={styles.transcriptToggle}
          onPress={() => setShowTranscript(!showTranscript)}
        >
          <Text style={styles.transcriptToggleText}>查看原始转写文本</Text>
          <Icon
            name="chevron-down"
            size={16}
            color={theme.textTertiary}
            // @ts-ignore
            style={{ transform: [{ rotate: showTranscript ? '180deg' : '0deg' }] }}
          />
        </TouchableOpacity>

        {showTranscript && memoir.rawTranscript && (
          <View style={styles.transcriptBox}>
            <Text style={styles.transcriptText}>{memoir.rawTranscript}</Text>
          </View>
        )}
      </View>

      <View style={styles.tagsSection}>
        <Text style={styles.sectionLabel}>标签</Text>
        <View style={styles.tagList}>
          {['童年记忆', '家乡', '夏天'].map((tag, index) => (
            <View key={index} style={styles.tagChip}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.textPrimary,
    lineHeight: 36,
    letterSpacing: -0.3,
    marginBottom: spacing.md,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  dateText: {
    fontSize: 15,
    color: theme.textSecondary,
  },
  eraTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.xs,
    backgroundColor: theme.primarySurface,
  },
  eraTagText: {
    fontSize: 12,
    color: theme.primary,
    fontWeight: '500',
  },
  contentText: {
    fontSize: 16,
    color: theme.textPrimary,
    lineHeight: 28,
  },
  audioSection: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.borderLight,
  },
  sectionLabel: {
    fontSize: 13,
    color: theme.textTertiary,
    marginBottom: spacing.md,
    fontWeight: '500',
  },
  audioPlayer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: theme.card,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: theme.border,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  audioProgress: {
    flex: 1,
  },
  audioProgressBar: {
    height: 4,
    backgroundColor: theme.borderLight,
    borderRadius: 2,
    marginBottom: spacing.sm,
  },
  audioProgressFill: {
    height: '100%',
    backgroundColor: theme.primary,
    borderRadius: 2,
  },
  audioTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  audioTimeText: {
    fontSize: 12,
    color: theme.textTertiary,
  },
  transcriptToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.md,
    gap: spacing.xs,
  },
  transcriptToggleText: {
    fontSize: 13,
    color: theme.textTertiary,
  },
  transcriptBox: {
    marginTop: spacing.md,
    padding: spacing.md,
    backgroundColor: theme.muted,
    borderRadius: radius.sm,
  },
  transcriptText: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 22,
  },
  tagsSection: {
    padding: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.borderLight,
  },
  tagList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    backgroundColor: theme.primarySurface,
  },
  tagText: {
    fontSize: 13,
    color: theme.primary,
    fontWeight: '500',
  },
});
