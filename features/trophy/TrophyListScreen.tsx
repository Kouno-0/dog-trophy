import { StyleSheet, Text, View, SectionList } from 'react-native';
import { Colors } from '@/shared/constants/colors';
import { useTrophies, TrophyDisplayItem } from '@/features/trophy/hooks/useTrophies';
import { TrophyCard } from '@/features/trophy/components/TrophyCard';
import { TrophyCategory } from '@/shared/types/trophy';

const categoryLabels: Record<TrophyCategory, string> = {
  total: '目撃回数',
  unique: '犬種発見',
  group: 'グループ制覇',
  streak: '連続記録',
  special: 'スペシャル',
};

export function TrophyListScreen() {
  const { groupedByCategory, earnedCount, totalCount, isLoading } = useTrophies();

  const sections = (Object.entries(groupedByCategory) as [TrophyCategory, TrophyDisplayItem[]][])
    .filter(([, items]) => items.length > 0)
    .map(([category, items]) => ({
      title: categoryLabels[category],
      data: items,
      earnedCount: items.filter((i) => i.earned).length,
    }));

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.definition.id}
        renderItem={({ item }) => <TrophyCard item={item} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>
              {section.earnedCount} / {section.data.length}
            </Text>
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.summary}>
            <Text style={styles.summaryValue}>
              {earnedCount} / {totalCount}
            </Text>
            <Text style={styles.summaryLabel}>トロフィー獲得</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingBottom: 24,
  },
  summary: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  summaryValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.trophy.gold,
  },
  summaryLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionCount: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
  },
});
