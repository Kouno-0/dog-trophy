import {
  collection,
  query,
  where,
  getDocs,
  doc,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import { db } from '@/shared/services/firebase';
import { UserTrophy, TrophyDefinition } from '@/shared/types/trophy';
import { UserStats } from '@/shared/types/sighting';
import { checkNewTrophies } from '@/shared/utils/trophyCalculator';

export async function fetchUserTrophies(userId: string): Promise<UserTrophy[]> {
  const q = query(
    collection(db, 'userTrophies'),
    where('userId', '==', userId)
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() } as UserTrophy));
}

export async function checkAndAwardTrophies(
  userId: string,
  stats: UserStats
): Promise<TrophyDefinition[]> {
  const existingTrophies = await fetchUserTrophies(userId);
  const earnedIds = existingTrophies.map((t) => t.trophyId);
  const newTrophies = checkNewTrophies(stats, earnedIds);

  if (newTrophies.length === 0) return [];

  const batch = writeBatch(db);
  const now = Timestamp.now();

  for (const trophy of newTrophies) {
    const ref = doc(collection(db, 'userTrophies'));
    batch.set(ref, {
      userId,
      trophyId: trophy.id,
      unlockedAt: now,
      notified: false,
    });
  }

  await batch.commit();
  return newTrophies;
}

export async function markTrophyNotified(trophyDocId: string): Promise<void> {
  const { updateDoc } = await import('firebase/firestore');
  const ref = doc(db, 'userTrophies', trophyDocId);
  await updateDoc(ref, { notified: true });
}
