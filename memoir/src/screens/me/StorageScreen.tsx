import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

import { theme, spacing, radius } from '../../theme';

const storageCategories = [
  { label: '录音文件', size: 850, unit: 'MB', color: theme.primary },
  { label: '照片视频', size: 320, unit: 'MB', color: theme.primaryLight },
  { label: '其他缓存', size: 50, unit: 'MB', color: theme.muted },
];

export default function StorageScreen() {
  const totalUsed = 1.2;
  const totalLimit = 5;
  const percent = (totalUsed / totalLimit) * 100;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.overviewSection}>
        <View style={styles.ringContainer}>
          <View style={styles.ringOuter}>
            <View style={[styles.ringProgress, { width: `${percent}%` }]} />
          </View>
          <View style={styles.ringInner}>
            <Text style={styles.usedText}>{totalUsed} GB</Text>
            <Text style={styles.totalText}> / {totalLimit} GB</Text>
          </View>
        </View>
        <Text style={styles.overviewLabel}>存储空间使用情况</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>分类明细</Text>
        <View style={styles.group}>
          {storageCategories.map((cat, index) => (
            <View
              key={cat.label}
              style={[
                styles.categoryRow,
                index === storageCategories.length - 1 && styles.categoryRowLast,
              ]}
            >
              <View style={styles.categoryInfo}>
                <View
                  style={[styles.categoryDot, { backgroundColor: cat.color }]}
                />
                <Text style={styles.categoryLabel}>{cat.label}</Text>
              </View>
              <Text style={styles.categorySize}>
                {cat.size} {cat.unit}
              </Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.group}>
          <TouchableOpacity style={[styles.actionRow, styles.actionRowLast]}>
            <Text style={styles.actionLabel}>清理缓存</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.upgradeSection}>
        <TouchableOpacity style={styles.upgradeButton}>
          <Text style={styles.upgradeText}>升级存储空间</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  overviewSection: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  ringContainer: {
    width: 160,
    height: 160,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  ringOuter: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: theme.muted,
  },
  ringProgress: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    backgroundColor: theme.primary,
    borderRadius: 80,
  },
  ringInner: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  usedText: {
    fontSize: 28,
    fontWeight: '700',
    color: theme.textPrimary,
  },
  totalText: {
    fontSize: 14,
    color: theme.textTertiary,
    marginTop: 2,
  },
  overviewLabel: {
    fontSize: 15,
    color: theme.textSecondary,
  },
  section: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  sectionHeader: {
    fontSize: 13,
    color: theme.textTertiary,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  group: {
    backgroundColor: theme.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  categoryRowLast: {
    borderBottomWidth: 0,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  categoryDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  categoryLabel: {
    fontSize: 16,
    color: theme.textPrimary,
  },
  categorySize: {
    fontSize: 15,
    color: theme.textSecondary,
  },
  actionRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  actionRowLast: {
    borderBottomWidth: 0,
  },
  actionLabel: {
    fontSize: 16,
    color: theme.primary,
    textAlign: 'center',
    fontWeight: '500',
  },
  upgradeSection: {
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  upgradeButton: {
    backgroundColor: theme.primary,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    alignItems: 'center',
  },
  upgradeText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.primaryForeground,
  },
});
