import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { theme, spacing, radius } from '../../theme';
import { useCollectionStore } from '../../store';
import type { CollectionsStackParamList } from '../../navigation';
import Icon from '../../components/Icon';

type NavigationProp = NativeStackNavigationProp<CollectionsStackParamList, 'Collections'>;

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;

export default function CollectionsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { collections } = useCollectionStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const handleRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleCollectionPress = (id: string) => {
    navigation.navigate('CollectionDetail', { id });
  };

  const handleCreate = () => {
    navigation.navigate('CollectionEdit', {});
  };

  const isEmpty = collections.length === 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>文集</Text>
      </View>

      {isEmpty ? (
        <ScrollView
          contentContainerStyle={styles.emptyContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={styles.emptyIconArea}>
            <Icon name="book-open" size={56} color={theme.primaryLight} />
          </View>
          <Text style={styles.emptyTitle}>将回忆编成文集</Text>
          <Text style={styles.emptySubtitle}>
            把相关的回忆整理成集，方便翻阅和分享
          </Text>
          <TouchableOpacity style={styles.createButton} onPress={handleCreate}>
            <Text style={styles.createButtonText}>创建第一本文集</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={styles.gridContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={styles.grid}>
            {collections.map((collection) => (
              <TouchableOpacity
                key={collection.id}
                style={styles.card}
                onPress={() => handleCollectionPress(collection.id)}
              >
                <View style={styles.coverContainer}>
                  {collection.coverUrl ? (
                    <Image
                      source={{ uri: collection.coverUrl }}
                      style={styles.cover}
                    />
                  ) : (
                    <View style={[styles.cover, styles.coverPlaceholder]}>
                      <Icon name="book-open" size={36} color={theme.textTertiary} />
                    </View>
                  )}
                </View>
                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {collection.title}
                  </Text>
                  <Text style={styles.cardCount}>
                    {collection.memoirCount} 段回忆
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      {!isEmpty && (
        <TouchableOpacity style={styles.fab} onPress={handleCreate}>
          <Icon name="plus" size={28} color={theme.primaryForeground} />
        </TouchableOpacity>
      )}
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
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: 30,
    fontWeight: '600',
    color: theme.textPrimary,
    letterSpacing: -0.5,
  },
  gridContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  card: {
    width: cardWidth,
    borderRadius: radius.lg,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    overflow: 'hidden',
  },
  coverContainer: {
    width: '100%',
    aspectRatio: 1,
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
  cardContent: {
    padding: spacing.md,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: 4,
  },
  cardCount: {
    fontSize: 13,
    color: theme.textTertiary,
  },
  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing['2xl'],
  },
  emptyIconArea: {
    width: 120,
    height: 120,
    borderRadius: radius.full,
    backgroundColor: theme.primarySurface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.textPrimary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 260,
    marginBottom: spacing.xl,
  },
  createButton: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.full,
    backgroundColor: theme.primary,
  },
  createButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.primaryForeground,
  },
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
    width: 56,
    height: 56,
    borderRadius: radius.full,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
});
