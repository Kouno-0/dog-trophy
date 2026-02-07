import { useState, useEffect, useCallback } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/shared/services/firebase';
import { useAuthStore } from '@/shared/stores/authStore';
import { useSightingStore } from '@/shared/stores/sightingStore';
import { fetchRecentSightings } from '@/features/sighting/services/sightingService';
import { UserStats } from '@/shared/types/sighting';

const initialStats: UserStats = {
  totalSightings: 0,
  uniqueBreeds: 0,
  seenBreedIds: [],
  completedGroups: [],
  streak: 0,
  longestStreak: 0,
  lastSightingDate: '',
};

export function useHomeData() {
  const user = useAuthStore((s) => s.user);
  const { recentSightings, setRecentSightings } = useSightingStore();
  const [stats, setStats] = useState<UserStats>(initialStats);
  const [isLoading, setIsLoading] = useState(true);

  // Real-time listener for user stats
  useEffect(() => {
    if (!user) return;
    const unsubscribe = onSnapshot(doc(db, 'users', user.uid), (snapshot) => {
      if (snapshot.exists()) {
        setStats(snapshot.data().stats as UserStats);
      }
      setIsLoading(false);
    });
    return unsubscribe;
  }, [user]);

  // Fetch recent sightings on mount
  const loadRecentSightings = useCallback(async () => {
    if (!user) return;
    try {
      const sightings = await fetchRecentSightings(user.uid, 10);
      setRecentSightings(sightings);
    } catch {
      // Silently fail - will show empty state
    }
  }, [user]);

  useEffect(() => {
    loadRecentSightings();
  }, [loadRecentSightings]);

  return { stats, recentSightings, isLoading, refresh: loadRecentSightings };
}
