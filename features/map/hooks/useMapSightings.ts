import { useState, useEffect, useCallback } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/shared/services/firebase';
import { useAuthStore } from '@/shared/stores/authStore';
import { Sighting } from '@/shared/types/sighting';

export function useMapSightings() {
  const user = useAuthStore((s) => s.user);
  const [sightings, setSightings] = useState<Sighting[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const q = query(
        collection(db, 'sightings'),
        where('userId', '==', user.uid),
        orderBy('timestamp', 'desc')
      );
      const snapshot = await getDocs(q);
      const withLocation = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() } as Sighting))
        .filter((s) => s.location !== null);
      setSightings(withLocation);
    } catch {
      // Silently fail
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  return { sightings, isLoading, refresh: load };
}
