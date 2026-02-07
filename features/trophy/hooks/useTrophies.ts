import { useState, useEffect, useMemo } from 'react';
import { useAuthStore } from '@/shared/stores/authStore';
import { fetchUserTrophies } from '@/features/trophy/services/trophyService';
import { TROPHY_DEFINITIONS } from '@/shared/constants/trophyDefinitions';
import { UserTrophy, TrophyDefinition, TrophyCategory } from '@/shared/types/trophy';

export interface TrophyDisplayItem {
  definition: TrophyDefinition;
  earned: boolean;
  unlockedAt?: Date;
}

export function useTrophies() {
  const user = useAuthStore((s) => s.user);
  const [userTrophies, setUserTrophies] = useState<UserTrophy[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    loadTrophies();
  }, [user]);

  const loadTrophies = async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const trophies = await fetchUserTrophies(user.uid);
      setUserTrophies(trophies);
    } catch {
      // Silently fail
    } finally {
      setIsLoading(false);
    }
  };

  const trophyItems = useMemo((): TrophyDisplayItem[] => {
    const earnedMap = new Map(userTrophies.map((t) => [t.trophyId, t]));

    return TROPHY_DEFINITIONS.map((def) => {
      const earned = earnedMap.get(def.id);
      return {
        definition: def,
        earned: !!earned,
        unlockedAt: earned?.unlockedAt?.toDate(),
      };
    });
  }, [userTrophies]);

  const groupedByCategory = useMemo(() => {
    const groups: Record<TrophyCategory, TrophyDisplayItem[]> = {
      total: [],
      unique: [],
      group: [],
      streak: [],
      special: [],
    };
    for (const item of trophyItems) {
      groups[item.definition.category].push(item);
    }
    return groups;
  }, [trophyItems]);

  const earnedCount = userTrophies.length;
  const totalCount = TROPHY_DEFINITIONS.length;

  return { trophyItems, groupedByCategory, earnedCount, totalCount, isLoading, refresh: loadTrophies };
}
