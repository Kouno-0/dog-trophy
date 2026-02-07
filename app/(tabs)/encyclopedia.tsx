import { StyleSheet, Text, View, SectionList } from 'react-native';
import { Colors } from '@/shared/constants/colors';
import { useEncyclopedia, BreedGroupData } from '@/features/encyclopedia/hooks/useEncyclopedia';
import { BreedCard } from '@/features/encyclopedia/components/BreedCard';
import { Breed } from '@/shared/types/breed';

export default function EncyclopediaScreen() {
  const { groupedBreeds, totalSeen, totalBreeds, completionPercent } = useEncyclopedia();

  const sections = groupedBreeds.map((g) => ({
    title: g.group.nameJa,
    seenCount: g.seenCount,
    totalCount: g.totalCount,
    data: g.breeds,
  }));

  return (
    <View style={styles.container}>
      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BreedCard breed={item} />}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>
              {section.seenCount} / {section.totalCount}
            </Text>
          </View>
        )}
        ListHeaderComponent={
          <View style={styles.summaryContainer}>
            <Text style={styles.summaryTitle}>図鑑コンプリート率</Text>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: `${completionPercent}%` }]} />
            </View>
            <Text style={styles.summaryText}>
              {totalSeen} / {totalBreeds} 犬種 ({completionPercent}%)
            </Text>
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
  summaryContainer: {
    padding: 20,
    alignItems: 'center',
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  progressBarBg: {
    width: '100%',
    height: 12,
    backgroundColor: Colors.surfaceVariant,
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },
  summaryText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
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
