import { create } from 'zustand';
import { Sighting } from '@/shared/types/sighting';

interface SightingState {
  recentSightings: Sighting[];
  recentBreedIds: string[];
  setRecentSightings: (sightings: Sighting[]) => void;
  addSighting: (sighting: Sighting) => void;
  addRecentBreedId: (breedId: string) => void;
}

const MAX_RECENT_BREEDS = 5;

export const useSightingStore = create<SightingState>((set) => ({
  recentSightings: [],
  recentBreedIds: [],
  setRecentSightings: (sightings) => set({ recentSightings: sightings }),
  addSighting: (sighting) =>
    set((state) => ({
      recentSightings: [sighting, ...state.recentSightings].slice(0, 20),
    })),
  addRecentBreedId: (breedId) =>
    set((state) => {
      const filtered = state.recentBreedIds.filter((id) => id !== breedId);
      return {
        recentBreedIds: [breedId, ...filtered].slice(0, MAX_RECENT_BREEDS),
      };
    }),
}));
