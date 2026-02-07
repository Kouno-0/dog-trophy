import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/shared/constants/colors';
import { Sighting } from '@/shared/types/sighting';
import { formatDisplayDateTime } from '@/shared/utils/dateUtils';

interface Props {
  sightings: Sighting[];
}

export function RecentSightings({ sightings }: Props) {
  if (sightings.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>まだ記録がありません</Text>
        <Text style={styles.emptySubtext}>「きろく」タブから犬の目撃を記録しよう</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>最近の記録</Text>
      {sightings.map((sighting) => (
        <View key={sighting.id} style={styles.item}>
          <View style={styles.dot} />
          <View style={styles.itemContent}>
            <Text style={styles.breedName}>{sighting.breedNameJa}</Text>
            <Text style={styles.date}>
              {formatDisplayDateTime(sighting.timestamp.toDate())}
            </Text>
          </View>
          {sighting.location && (
            <Text style={styles.locationIcon}>📍</Text>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  breedName: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
  date: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  locationIcon: {
    fontSize: 16,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
