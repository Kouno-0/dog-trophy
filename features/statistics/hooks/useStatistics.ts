import { useState, useEffect, useCallback } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/shared/services/firebase';
import { useAuthStore } from '@/shared/stores/authStore';
import { MonthlySummary } from '@/shared/types/sighting';
import { getBreedById } from '@/data/breeds';

export interface MonthlyDisplayData {
  yearMonth: string;
  displayLabel: string;
  totalSightings: number;
  uniqueBreeds: number;
  newBreeds: number;
  topBreedName: string;
}

export function useStatistics() {
  const user = useAuthStore((s) => s.user);
  const [monthlyData, setMonthlyData] = useState<MonthlyDisplayData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const q = query(
        collection(db, 'userMonthlySummaries'),
        where('userId', '==', user.uid),
        orderBy('yearMonth', 'desc')
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((d) => {
        const summary = d.data() as MonthlySummary;
        const [year, month] = summary.yearMonth.split('-');
        const topBreed = getBreedById(summary.topBreed);
        return {
          yearMonth: summary.yearMonth,
          displayLabel: `${year}年${parseInt(month)}月`,
          totalSightings: summary.totalSightings,
          uniqueBreeds: summary.uniqueBreeds,
          newBreeds: summary.newBreeds,
          topBreedName: topBreed?.nameJa ?? summary.topBreed,
        };
      });
      setMonthlyData(data);
    } catch {
      // Silently fail
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

  const totalAllTime = monthlyData.reduce((sum, m) => sum + m.totalSightings, 0);

  return { monthlyData, totalAllTime, isLoading, refresh: load };
}
