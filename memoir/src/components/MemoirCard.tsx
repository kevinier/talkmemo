import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import { theme, spacing, radius } from '../theme';
import type { Memoir } from '../types';

interface MemoirCardProps {
  memoir: Memoir;
  onPress: () => void;
}

export default function MemoirCard({ memoir, onPress }: MemoirCardProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  };

  const displayDate = memoir.memoirDate || formatDate(memoir.recordedAt);
  const summary = memoir.content.slice(0, 80) + (memoir.content.length > 80 ? '...' : '');

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.cardHeader}>
        <Text style={styles.title} numberOfLines={1}>
          {memoir.title}
        </Text>
      </View>
      <View style={styles.metaRow}>
        <Text style={styles.date}>{displayDate}</Text>
        {memoir.eraTag && (
          <View style={styles.eraTag}>
            <Text style={styles.eraTagText}>{memoir.eraTag}</Text>
          </View>
        )}
      </View>
      <Text style={styles.summary} numberOfLines={2}>
        {summary}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.card,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: theme.border,
    marginVertical: spacing.sm,
  },
  cardHeader: {
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  date: {
    fontSize: 13,
    color: theme.textSecondary,
  },
  eraTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: radius.xs,
    backgroundColor: theme.primarySurface,
  },
  eraTagText: {
    fontSize: 11,
    color: theme.primary,
    fontWeight: '500',
  },
  summary: {
    fontSize: 14,
    color: theme.textSecondary,
    lineHeight: 20,
  },
});
