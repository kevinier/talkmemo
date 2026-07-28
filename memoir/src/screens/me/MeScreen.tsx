import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme, spacing, radius } from '../../theme';
import { useUserStore } from '../../store';
import type { MeStackParamList } from '../../navigation';
import Icon from '../../components/Icon';
import type { IconName } from '../../components/Icon';

type NavigationProp = NativeStackNavigationProp<MeStackParamList, 'Me'>;

const menuItems: { icon: IconName; label: string; key: string; sublabel?: string }[] = [
  { icon: 'book-open', label: '我的回忆集', key: 'collections' },
  { icon: 'mic', label: '录音管理', key: 'audio' },
  { icon: 'hard-drive', label: '存储空间', key: 'storage', sublabel: '已用 1.2 GB' },
  { icon: 'bell', label: '通知设置', key: 'settings' },
  { icon: 'info', label: '关于我们', key: 'about' },
  { icon: 'help-circle', label: '帮助与反馈', key: 'help' },
];

export default function MeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { user } = useUserStore();

  const handleMenuItemPress = (key: string) => {
    switch (key) {
      case 'storage':
        navigation.navigate('Storage');
        break;
      case 'settings':
        navigation.navigate('Settings');
        break;
      default:
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>我的</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.nickname?.charAt(0) || '用'}
            </Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>
              {user?.nickname || '用户'}
            </Text>
            <Text style={styles.profileSubtitle}>已记录 28 段回忆</Text>
          </View>
        </View>

        <View style={styles.menuList}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.key}
              style={[
                styles.menuItem,
                index === menuItems.length - 1 && styles.menuItemLast,
              ]}
              onPress={() => handleMenuItemPress(item.key)}
            >
              <View style={styles.menuIcon}>
                <Icon name={item.icon} size={20} color={theme.primary} />
              </View>
              <View style={styles.menuContent}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.sublabel && (
                  <Text style={styles.menuSublabel}>{item.sublabel}</Text>
                )}
              </View>
              <Icon name="chevron-right" size={20} color={theme.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>回忆录 v1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '600',
    color: theme.primaryForeground,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.textPrimary,
  },
  profileSubtitle: {
    fontSize: 14,
    color: theme.textSecondary,
    marginTop: 2,
  },
  menuList: {
    margin: spacing.lg,
    backgroundColor: theme.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: theme.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuContent: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 16,
    color: theme.textPrimary,
  },
  menuSublabel: {
    fontSize: 13,
    color: theme.textSecondary,
    marginTop: 2,
  },
  versionContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  versionText: {
    fontSize: 13,
    color: theme.textTertiary,
  },
});
