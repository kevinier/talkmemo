import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import type { HomeStackParamList } from '../../navigation';
import Icon from '../../components/Icon';

type Props = NativeStackScreenProps<HomeStackParamList, 'Share'>;

const shareOptions = [
  { icon: 'link' as const, label: '生成分享链接', desc: '7天有效，可设密码' },
  { icon: 'file-text' as const, label: '导出为 PDF', desc: '适合打印和存档' },
  { icon: 'image' as const, label: '导出为长图', desc: '适合微信分享' },
  { icon: 'share-2' as const, label: '系统分享', desc: '分享到微信等应用' },
];

export default function ShareScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();

  return (
    <View style={styles.container}>
      <View style={styles.optionsList}>
        {shareOptions.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionItem}
            onPress={() => {}}
          >
            <View style={styles.optionIcon}>
              <Icon name={option.icon} size={22} color={theme.primary} />
            </View>
            <View style={styles.optionContent}>
              <Text style={styles.optionLabel}>{option.label}</Text>
              <Text style={styles.optionDesc}>{option.desc}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    padding: spacing.lg,
  },
  optionsList: {
    backgroundColor: theme.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    gap: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: theme.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionContent: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 16,
    color: theme.textPrimary,
    fontWeight: '500',
    marginBottom: 2,
  },
  optionDesc: {
    fontSize: 13,
    color: theme.textTertiary,
  },
});
