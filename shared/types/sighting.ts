import { GeoPoint, Timestamp } from 'firebase/firestore';

export interface Sighting {
  id: string;
  userId: string;
  breedId: string;
  breedNameJa: string;
  groupNumber: number;
  timestamp: Timestamp;
  date: string;       // "YYYY-MM-DD"
  yearMonth: string;  // "YYYY-MM"
  location: GeoPoint | null;
  locationName: string | null;
  createdAt: Timestamp;
}

export interface UserStats {
  totalSightings: number;
  uniqueBreeds: number;
  seenBreedIds: string[];
  completedGroups: number[];
  streak: number;
  longestStreak: number;
  lastSightingDate: string;
}

export interface UserProfile {
  displayName: string;
  email: string;
  photoURL: string | null;
  createdAt: Timestamp;
  lastActiveAt: Timestamp;
  stats: UserStats;
  settings: {
    locationEnabled: boolean;
  };
}

export interface MonthlySummary {
  userId: string;
  yearMonth: string;
  totalSightings: number;
  uniqueBreeds: number;
  newBreeds: number;
  breedCounts: Record<string, number>;
  topBreed: string;
}
