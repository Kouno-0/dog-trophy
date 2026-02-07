import {
  doc,
  collection,
  runTransaction,
  Timestamp,
  GeoPoint,
  query,
  where,
  orderBy,
  limit,
  getDocs,
} from 'firebase/firestore';
import { db } from '@/shared/services/firebase';
import { Breed } from '@/shared/types/breed';
import { Sighting, UserStats } from '@/shared/types/sighting';
import { toDateString, toYearMonth } from '@/shared/utils/dateUtils';

interface RecordSightingParams {
  userId: string;
  breed: Breed;
  location: { latitude: number; longitude: number } | null;
}

export async function recordSighting(params: RecordSightingParams): Promise<Sighting> {
  const { userId, breed, location } = params;
  const now = new Date();
  const dateStr = toDateString(now);
  const yearMonthStr = toYearMonth(now);
  const timestamp = Timestamp.fromDate(now);
  const geoPoint = location ? new GeoPoint(location.latitude, location.longitude) : null;

  const sightingRef = doc(collection(db, 'sightings'));
  const userRef = doc(db, 'users', userId);
  const summaryId = `${userId}_${yearMonthStr}`;
  const summaryRef = doc(db, 'userMonthlySummaries', summaryId);

  const sightingData = {
    userId,
    breedId: breed.id,
    breedNameJa: breed.nameJa,
    groupNumber: breed.group.number,
    timestamp,
    date: dateStr,
    yearMonth: yearMonthStr,
    location: geoPoint,
    locationName: null,
    createdAt: timestamp,
  };

  await runTransaction(db, async (transaction) => {
    const userDoc = await transaction.get(userRef);
    const summaryDoc = await transaction.get(summaryRef);

    // Update user stats
    const currentStats: UserStats = userDoc.exists()
      ? userDoc.data().stats
      : {
          totalSightings: 0,
          uniqueBreeds: 0,
          seenBreedIds: [],
          completedGroups: [],
          streak: 0,
          longestStreak: 0,
          lastSightingDate: '',
        };

    const isNewBreed = !currentStats.seenBreedIds.includes(breed.id);
    const newSeenBreedIds = isNewBreed
      ? [...currentStats.seenBreedIds, breed.id]
      : currentStats.seenBreedIds;

    // Calculate streak
    const lastDate = currentStats.lastSightingDate;
    let newStreak = currentStats.streak;
    if (lastDate === dateStr) {
      // Same day, no change
    } else {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = toDateString(yesterday);
      if (lastDate === yesterdayStr) {
        newStreak = currentStats.streak + 1;
      } else {
        newStreak = 1;
      }
    }

    const updatedStats: UserStats = {
      totalSightings: currentStats.totalSightings + 1,
      uniqueBreeds: newSeenBreedIds.length,
      seenBreedIds: newSeenBreedIds,
      completedGroups: currentStats.completedGroups,
      streak: newStreak,
      longestStreak: Math.max(currentStats.longestStreak, newStreak),
      lastSightingDate: dateStr,
    };

    transaction.set(sightingRef, sightingData);
    transaction.update(userRef, { stats: updatedStats, lastActiveAt: timestamp });

    // Update monthly summary
    if (summaryDoc.exists()) {
      const summary = summaryDoc.data();
      const breedCounts = { ...summary.breedCounts };
      breedCounts[breed.id] = (breedCounts[breed.id] || 0) + 1;

      const topBreedId = Object.entries(breedCounts).sort(
        ([, a], [, b]) => (b as number) - (a as number)
      )[0][0];

      const existingBreedIds = Object.keys(summary.breedCounts);
      const isNewBreedThisMonth = !existingBreedIds.includes(breed.id);

      transaction.update(summaryRef, {
        totalSightings: summary.totalSightings + 1,
        uniqueBreeds: isNewBreedThisMonth
          ? summary.uniqueBreeds + 1
          : summary.uniqueBreeds,
        newBreeds: isNewBreed ? summary.newBreeds + 1 : summary.newBreeds,
        breedCounts,
        topBreed: topBreedId,
      });
    } else {
      transaction.set(summaryRef, {
        userId,
        yearMonth: yearMonthStr,
        totalSightings: 1,
        uniqueBreeds: 1,
        newBreeds: isNewBreed ? 1 : 0,
        breedCounts: { [breed.id]: 1 },
        topBreed: breed.id,
      });
    }
  });

  return {
    id: sightingRef.id,
    ...sightingData,
  } as Sighting;
}

export async function fetchRecentSightings(
  userId: string,
  count: number = 20
): Promise<Sighting[]> {
  const q = query(
    collection(db, 'sightings'),
    where('userId', '==', userId),
    orderBy('timestamp', 'desc'),
    limit(count)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Sighting));
}
