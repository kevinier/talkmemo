import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { theme, spacing, radius } from '../../theme';
import { useCollectionStore } from '../../store';
import type { CollectionsStackParamList } from '../../navigation';
import MemoirCard from '../../components/MemoirCard';
import Icon from '../../components/Icon';

type Props = NativeStackScreenProps<CollectionsStackParamList, 'CollectionDetail'>;

export default function CollectionDetailScreen() {
  const route = useRoute<Props['route']>();
  const navigation = useNavigation<Props['navigation']>();
  const { collections } = useCollectionStore();

  const collection = collections.find((c) => c.id === route.params.id);

  React.useEffect(() => {
    navigation.setOptions({
      title: collection?.title || '文集详情',
      headerRight: () => (
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('CollectionEdit', { id: route.params.id })
          }
        >
          <Icon name="edit-3" size={20} color={theme.primary} />
        </TouchableOpacity>
      ),
    });
  }, [navigation, collection?.title, route.params.id]);

  if (!collection) {
    return (
      <View style={styles.container}>
        <Text>加载中...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.headerSection}>
        <View style={styles.coverContainer}>
          {collection.coverUrl ? (
            <Image
              source={{ uri: collection.coverUrl }}
              style={styles.cover}
            />
          ) : (
            <View style={[styles.cover, styles.coverPlaceholder]}>
              <Icon name="book-open" size={48} color={theme.textTertiary} />
            </View>
          )}
        </View>
        <Text style={styles.title}>{collection.title}</Text>
        {collection.description && (
          <Text style={styles.description}>{collection.description}</Text>
        )}
        <Text style={styles.count}>{collection.memoirCount} 段回忆</Text>
      </View>

      <View style={styles.listSection}>
        {/* 回忆列表将在这里展示 */}
        <View style={styles.emptyList}>
          <Text style={styles.emptyListText}>文集中暂无回忆</Text>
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
  headerSection: {
    padding: spacing.lg,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: theme.borderLight,
  },
  coverContainer: {
    width: 120,
    height: 160,
    borderRadius: radius.md,
    overflow: 'hidden',
    marginBottom: spacing.lg,
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  coverPlaceholder: {
    backgroundColor: theme.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.textPrimary,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  description: {
    fontSize: 15,
    color: theme.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  count: {
    fontSize: 14,
    color: theme.textTertiary,
  },
  listSection: {
    padding: spacing.lg,
  },
  emptyList: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyListText: {
    fontSize: 14,
    color: theme.textTertiary,
  },
});
