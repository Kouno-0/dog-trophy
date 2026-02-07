import { useMemo } from 'react';
import { useEffect, useState } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/shared/services/firebase';
import { useAuthStore } from '@/shared/stores/authStore';
import { BREEDS } from '@/data/breeds';
import { BREED_GROUPS } from '@/shared/constants/breedGroups';
import { Breed } from '@/shared/types/breed';

export interface BreedGroupData {
  group: { number: number; nameJa: string };
  breeds: Array<Breed & { seen: boolean }>;
  seenCount: number;
  totalCount: number;
}

export function useEncyclopedia() {
  const user = useAuthStore((s) => s.user);
  const [seenBreedIds, setSeenBreedIds] = useState<string[]>([]);

  useEffect(() => {
    if (!user) return;
    const unsubscribe = onSnapshot(doc(db, 'users', user.uid), (snapshot) => {
      if (snapshot.exists()) {
        setSeenBreedIds(snapshot.data().stats?.seenBreedIds ?? []);
      }
    });
    return unsubscribe;
  }, [user]);

  const groupedBreeds = useMemo((): BreedGroupData[] => {
    return BREED_GROUPS.map((group) => {
      const groupBreeds = BREEDS.filter((b) => b.group.number === group.number)
        .sort((a, b) => a.popularity - b.popularity)
        .map((breed) => ({
          ...breed,
          seen: seenBreedIds.includes(breed.id),
        }));

      return {
        group: { number: group.number, nameJa: group.nameJa },
        breeds: groupBreeds,
        seenCount: groupBreeds.filter((b) => b.seen).length,
        totalCount: groupBreeds.length,
      };
    }).filter((g) => g.totalCount > 0);
  }, [seenBreedIds]);

  const totalSeen = seenBreedIds.length;
  const totalBreeds = BREEDS.length;
  const completionPercent = totalBreeds > 0 ? Math.round((totalSeen / totalBreeds) * 100) : 0;

  return { groupedBreeds, totalSeen, totalBreeds, completionPercent };
}
