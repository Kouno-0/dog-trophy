import { StyleSheet, Text, View, FlatList, ActivityIndicator } from 'react-native';
import { Colors } from '@/shared/constants/colors';
import { useStatistics, MonthlyDisplayData } from '@/features/statistics/hooks/useStatistics';

export function StatisticsScreen() {
  const { monthlyData, totalAllTime, isLoading } = useStatistics();

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (monthlyData.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyText}>まだ統計データがありません</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={monthlyData}
        keyExtractor={(item) => item.yearMonth}
        renderItem={({ item }) => <MonthCard data={item} />}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>リザルト</Text>
            <Text style={styles.headerTotal}>累計 {totalAllTime} 回目撃</Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

function MonthCard({ data }: { data: MonthlyDisplayData }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardMonth}>{data.displayLabel}</Text>
      <View style={styles.cardStatsRow}>
        <View style={styles.cardStat}>
          <Text style={styles.cardStatValue}>{data.totalSightings}</Text>
          <Text style={styles.cardStatLabel}>目撃</Text>
        </View>
        <View style={styles.cardStat}>
          <Text style={styles.cardStatValue}>{data.uniqueBreeds}</Text>
          <Text style={styles.cardStatLabel}>犬種</Text>
        </View>
        <View style={styles.cardStat}>
          <Text style={styles.cardStatValue}>{data.newBreeds}</Text>
          <Text style={styles.cardStatLabel}>初見</Text>
        </View>
      </View>
      <Text style={styles.topBreed}>
        よく見た犬種: {data.topBreedName}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerTotal: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardMonth: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 14,
  },
  cardStatsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  cardStat: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  cardStatValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  cardStatLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  topBreed: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
});
