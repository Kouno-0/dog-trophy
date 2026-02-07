import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Colors } from '@/shared/constants/colors';
import { useMapSightings } from '@/features/map/hooks/useMapSightings';
import { formatDisplayDate } from '@/shared/utils/dateUtils';

export default function MapScreen() {
  const { sightings, isLoading } = useMapSightings();

  if (isLoading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  if (sightings.length === 0) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.emptyIcon}>📍</Text>
        <Text style={styles.emptyTitle}>まだピンがありません</Text>
        <Text style={styles.emptySubtext}>
          記録時に位置情報をONにすると{'\n'}ここにピンが表示されます
        </Text>
      </View>
    );
  }

  // Map view placeholder - react-native-maps requires dev build
  // For now, show a list of location-tagged sightings
  return (
    <View style={styles.container}>
      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          マップ表示にはdev buildが必要です。{'\n'}
          位置情報付きの記録一覧を表示しています。
        </Text>
      </View>
      {sightings.map((s) => (
        <View key={s.id} style={styles.item}>
          <Text style={styles.itemBreed}>{s.breedNameJa}</Text>
          <Text style={styles.itemDetail}>
            {formatDisplayDate(s.timestamp.toDate())}
            {s.location && ` (${s.location.latitude.toFixed(4)}, ${s.location.longitude.toFixed(4)})`}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
    padding: 24,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  notice: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  noticeText: {
    fontSize: 13,
    color: Colors.primaryDark,
    textAlign: 'center',
    lineHeight: 20,
  },
  item: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  itemBreed: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  itemDetail: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
