import { useState } from 'react';
import { Breed } from '@/shared/types/breed';
import { TrophyDefinition } from '@/shared/types/trophy';
import { recordSighting } from '@/features/sighting/services/sightingService';
import { checkAndAwardTrophies } from '@/features/trophy/services/trophyService';
import { useAuthStore } from '@/shared/stores/authStore';
import { useSightingStore } from '@/shared/stores/sightingStore';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/shared/services/firebase';

export function useRecordSighting() {
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newTrophies, setNewTrophies] = useState<TrophyDefinition[]>([]);
  const user = useAuthStore((s) => s.user);
  const { addSighting, addRecentBreedId } = useSightingStore();

  const record = async (
    breed: Breed,
    location: { latitude: number; longitude: number } | null
  ) => {
    if (!user) {
      setError('ログインが必要です');
      return null;
    }

    setIsRecording(true);
    setError(null);
    setNewTrophies([]);
    try {
      const sighting = await recordSighting({
        userId: user.uid,
        breed,
        location,
      });
      addSighting(sighting);
      addRecentBreedId(breed.id);

      // Check for new trophies after recording
      try {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        if (userDoc.exists()) {
          const awarded = await checkAndAwardTrophies(user.uid, userDoc.data().stats);
          if (awarded.length > 0) {
            setNewTrophies(awarded);
          }
        }
      } catch {
        // Trophy check failure is non-critical
      }

      return sighting;
    } catch (e: any) {
      setError('記録に失敗しました。もう一度お試しください');
      return null;
    } finally {
      setIsRecording(false);
    }
  };

  return { record, isRecording, error, newTrophies, clearNewTrophies: () => setNewTrophies([]) };
}
