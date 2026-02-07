import { useState } from 'react';
import { Breed } from '@/shared/types/breed';
import { recordSighting } from '@/features/sighting/services/sightingService';
import { useAuthStore } from '@/shared/stores/authStore';
import { useSightingStore } from '@/shared/stores/sightingStore';

export function useRecordSighting() {
  const [isRecording, setIsRecording] = useState(false);
  const [error, setError] = useState<string | null>(null);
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
    try {
      const sighting = await recordSighting({
        userId: user.uid,
        breed,
        location,
      });
      addSighting(sighting);
      addRecentBreedId(breed.id);
      return sighting;
    } catch (e: any) {
      setError('記録に失敗しました。もう一度お試しください');
      return null;
    } finally {
      setIsRecording(false);
    }
  };

  return { record, isRecording, error };
}
