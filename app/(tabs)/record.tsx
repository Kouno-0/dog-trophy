import { useState, useCallback } from 'react';
import { StyleSheet, Text, View, FlatList, Alert } from 'react-native';
import { Colors } from '@/shared/constants/colors';
import { Breed } from '@/shared/types/breed';
import { useBreedSearch } from '@/features/sighting/hooks/useBreedSearch';
import { BreedSearchBar } from '@/features/sighting/components/BreedSearchBar';
import { BreedGroupFilter } from '@/features/sighting/components/BreedGroupFilter';
import { BreedListItem } from '@/features/sighting/components/BreedListItem';
import { RecordConfirmSheet } from '@/features/sighting/components/RecordConfirmSheet';

export default function RecordScreen() {
  const {
    query,
    setQuery,
    selectedGroup,
    setSelectedGroup,
    recentBreeds,
    filteredBreeds,
  } = useBreedSearch();

  const [selectedBreed, setSelectedBreed] = useState<Breed | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleBreedPress = useCallback((breed: Breed) => {
    setSelectedBreed(breed);
    setShowConfirm(true);
  }, []);

  const handleRecorded = useCallback(() => {
    setShowConfirm(false);
    setSelectedBreed(null);
    Alert.alert('記録完了！', '犬の目撃を記録しました 🐾');
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: Breed }) => (
      <BreedListItem breed={item} onPress={handleBreedPress} />
    ),
    [handleBreedPress]
  );

  return (
    <View style={styles.container}>
      <BreedSearchBar value={query} onChangeText={setQuery} />
      <BreedGroupFilter selectedGroup={selectedGroup} onSelect={setSelectedGroup} />

      <FlatList
        data={filteredBreeds}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          recentBreeds.length > 0 && !query ? (
            <View style={styles.recentSection}>
              <Text style={styles.sectionTitle}>最近記録した犬種</Text>
              {recentBreeds.map((breed) => (
                <BreedListItem key={breed.id} breed={breed} onPress={handleBreedPress} />
              ))}
              <Text style={styles.sectionTitle}>すべての犬種</Text>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>該当する犬種が見つかりません</Text>
          </View>
        }
      />

      <RecordConfirmSheet
        breed={selectedBreed}
        visible={showConfirm}
        onClose={() => setShowConfirm(false)}
        onRecorded={handleRecorded}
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
  recentSection: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
  },
  emptyContainer: {
    alignItems: 'center',
    paddingTop: 40,
  },
  emptyText: {
    fontSize: 15,
    color: Colors.textSecondary,
  },
});
