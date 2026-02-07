import { useState, useMemo } from 'react';
import { BREEDS, getBreedsSortedByPopularity } from '@/data/breeds';
import { searchBreeds } from '@/shared/utils/breedSearch';
import { useSightingStore } from '@/shared/stores/sightingStore';
import { Breed } from '@/shared/types/breed';

export function useBreedSearch() {
  const [query, setQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const recentBreedIds = useSightingStore((s) => s.recentBreedIds);

  const sortedBreeds = useMemo(() => getBreedsSortedByPopularity(), []);

  const recentBreeds = useMemo(() => {
    return recentBreedIds
      .map((id) => BREEDS.find((b) => b.id === id))
      .filter((b): b is Breed => b !== undefined);
  }, [recentBreedIds]);

  const filteredBreeds = useMemo(() => {
    let results = searchBreeds(query, sortedBreeds);
    if (selectedGroup !== null) {
      results = results.filter((b) => b.group.number === selectedGroup);
    }
    return results;
  }, [query, selectedGroup, sortedBreeds]);

  return {
    query,
    setQuery,
    selectedGroup,
    setSelectedGroup,
    recentBreeds,
    filteredBreeds,
  };
}
