import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme, spacing, radius } from '../../theme';
import type { HomeStackParamList } from '../../navigation';
import Icon from '../../components/Icon';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Search'>;

const hotTags = ['童年记忆', '家乡', '校园时光', '工作经历', '旅行', '家人'];

export default function SearchScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [query, setQuery] = React.useState('');
  const inputRef = React.useRef<TextInput>(null);

  React.useEffect(() => {
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  const hasQuery = query.trim().length > 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={22} color={theme.textPrimary} />
        </TouchableOpacity>
        <View style={styles.searchInputContainer}>
          <TextInput
            ref={inputRef}
            style={styles.searchInput}
            placeholder="搜索回忆"
            placeholderTextColor={theme.textTertiary}
            value={query}
            onChangeText={setQuery}
            returnKeyType="search"
          />
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {!hasQuery && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>热门标签</Text>
            <View style={styles.tagCloud}>
              {hotTags.map((tag, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.tagChip}
                  onPress={() => setQuery(tag)}
                >
                  <Text style={styles.tagText}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {hasQuery && (
          <View style={styles.emptyResult}>
            <Text style={styles.emptyResultText}>未找到相关回忆</Text>
            <Text style={styles.emptyResultHint}>建议检查关键词或换个说法</Text>
          </View>
        )}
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInputContainer: {
    flex: 1,
    backgroundColor: theme.muted,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  searchInput: {
    fontSize: 16,
    color: theme.textPrimary,
    padding: 0,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: spacing.md,
  },
  tagCloud: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: radius.full,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
  },
  tagText: {
    fontSize: 14,
    color: theme.textSecondary,
  },
  emptyResult: {
    alignItems: 'center',
    paddingTop: spacing['2xl'],
  },
  emptyResultText: {
    fontSize: 16,
    color: theme.textSecondary,
    marginBottom: spacing.xs,
  },
  emptyResultHint: {
    fontSize: 14,
    color: theme.textTertiary,
  },
});
