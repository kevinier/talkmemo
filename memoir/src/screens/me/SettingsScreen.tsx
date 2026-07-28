import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';

import { theme, spacing, radius } from '../../theme';

export default function SettingsScreen() {
  const [transcribeNotif, setTranscribeNotif] = React.useState(true);
  const [dailyReminder, setDailyReminder] = React.useState(false);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionHeader}>通知设置</Text>
        <View style={styles.group}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>转写完成通知</Text>
            <Switch
              value={transcribeNotif}
              onValueChange={setTranscribeNotif}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor="#fff"
            />
          </View>
          <View style={[styles.row, styles.rowLast]}>
            <Text style={styles.rowLabel}>每日回忆提醒</Text>
            <Switch
              value={dailyReminder}
              onValueChange={setDailyReminder}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor="#fff"
            />
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionHeader}>通用</Text>
        <View style={styles.group}>
          <TouchableOpacity style={styles.row}>
            <Text style={styles.rowLabel}>语言</Text>
            <View style={styles.rowValue}>
              <Text style={styles.rowValueText}>简体中文</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.row, styles.rowLast]}>
            <Text style={styles.rowLabel}>清除缓存</Text>
            <View style={styles.rowValue}>
              <Text style={styles.rowValueText}>25.6 MB</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.group}>
          <TouchableOpacity style={[styles.row, styles.rowLast]}>
          <Text style={[styles.rowLabel, styles.logoutText]}>退出登录</Text>
        </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowLabel: {
    fontSize: 16,
    color: theme.textPrimary,
  },
  rowValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  rowValueText: {
    fontSize: 15,
    color: theme.textTertiary,
  },
  logoutText: {
    color: theme.error,
    textAlign: 'center',
    flex: 1,
  },
});
