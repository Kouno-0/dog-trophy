import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Colors } from '@/shared/constants/colors';
import { UserStats } from '@/shared/types/sighting';

interface Props {
  stats: UserStats;
}

export function TrophyOverview({ stats }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>今日も犬を探しに行こう！</Text>
      <View style={styles.statsRow}>
        <StatCard
          icon="eye"
          label="目撃回数"
          value={stats.totalSightings}
          color={Colors.accent}
        />
        <StatCard
          icon="book"
          label="発見犬種"
          value={stats.uniqueBreeds}
          color={Colors.secondary}
        />
        <StatCard
          icon="fire"
          label="連続日数"
          value={stats.streak}
          color={Colors.warning}
        />
      </View>
    </View>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  value: number;
  color: string;
}) {
  return (
    <View style={styles.statCard}>
      <FontAwesome name={icon} size={20} color={color} />
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  greeting: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 16,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
