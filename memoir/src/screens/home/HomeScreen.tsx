import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { theme, spacing, radius } from '../../theme';
import { useMemoirStore } from '../../store';
import type { HomeStackParamList } from '../../navigation';
import MemoirCard from '../../components/MemoirCard';
import SegmentedControl from '../../components/SegmentedControl';
import Icon from '../../components/Icon';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { memoirs, sortMode, setSortMode } = useMemoirStore();
  const [refreshing, setRefreshing] = React.useState(false);

  const sortedMemoirs = React.useMemo(() => {
    const sorted = [...memoirs];
    if (sortMode === 'entry_date') {
      sorted.sort((a, b) => new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime());
    } else {
      sorted.sort((a, b) => {
        if (!a.memoirDate && !b.memoirDate) return 0;
        if (!a.memoirDate) return 1;
        if (!b.memoirDate) return -1;
        return new Date(b.memoirDate).getTime() - new Date(a.memoirDate).getTime();
      });
    }
    return sorted;
  }, [memoirs, sortMode]);

  const handleRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  }, []);

  const handleMemoirPress = (id: string) => {
    navigation.navigate('MemoirDetail', { id });
  };

  const handleSearch = () => {
    navigation.navigate('Search');
  };

  const handleRecord = () => {
    navigation.navigate('Record');
  };

  const isEmpty = memoirs.length === 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>回忆</Text>
        <TouchableOpacity style={styles.iconButton} onPress={handleSearch}>
          <Icon name="search" size={22} color={theme.textPrimary} />
        </TouchableOpacity>
      </View>

      <View style={styles.segmentContainer}>
        <SegmentedControl
          values={['录入时间', '回忆时间']}
          selectedIndex={sortMode === 'entry_date' ? 0 : 1}
          onChange={(index) => setSortMode(index === 0 ? 'entry_date' : 'memoir_date')}
        />
      </View>

      {isEmpty ? (
        <ScrollView
          contentContainerStyle={styles.emptyContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          <View style={styles.emptyIconArea}>
            <Icon name="notebook-pen" size={56} color={theme.primaryLight} />
          </View>
          <Text style={styles.emptyTitle}>还没有回忆</Text>
          <Text style={styles.emptySubtitle}>按下麦克风，开始你的第一段回忆</Text>
          <TouchableOpacity style={styles.micLargeBtn} onPress={handleRecord}>
            <Icon name="mic" size={32} color={theme.primaryForeground} />
          </TouchableOpacity>
          <Text style={styles.micLabel}>开始第一段回忆</Text>
        </ScrollView>
      ) : (
        <ScrollView
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
        >
          {sortedMemoirs.map((memoir, index) => (
            <View key={memoir.id} style={styles.cardWrapper}>
              <MemoirCard
                memoir={memoir}
                onPress={() => handleMemoirPress(memoir.id)}
              />
              {index < sortedMemoirs.length - 1 && (
                <View style={styles.timelineDot}>
                  <View style={styles.timelineLine} />
                </View>
              )}
            </View>
          ))}
          <View style={{ height: 100 }} />
        </ScrollView>
      )}

      {!isEmpty && (
        <TouchableOpacity style={styles.fab} onPress={handleRecord}>
          <Icon name="mic" size={28} color={theme.primaryForeground} />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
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
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  cardWrapper: {
    position: 'relative',
  },
  timelineDot: {
    position: 'absolute',
    left: -8,
    top: 0,
    bottom: 0,
    width: 2,
    alignItems: 'center',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: theme.borderLight,
    marginTop: spacing.lg,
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
  },
  micLargeBtn: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 40,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },
  micLabel: {
    fontSize: 14,
    color: theme.primary,
    fontWeight: '500',
    marginTop: spacing.md,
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
