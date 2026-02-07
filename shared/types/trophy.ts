import { Timestamp } from 'firebase/firestore';

export type TrophyCategory = 'total' | 'unique' | 'group' | 'streak' | 'special';

export type TrophyCondition =
  | { type: 'totalSightings'; count: number }
  | { type: 'uniqueBreeds'; count: number }
  | { type: 'groupComplete'; groupNumber: number }
  | { type: 'streak'; days: number }
  | { type: 'special'; specialId: string };

export interface TrophyDefinition {
  id: string;
  nameJa: string;
  descriptionJa: string;
  icon: string;
  category: TrophyCategory;
  condition: TrophyCondition;
}

export interface UserTrophy {
  id: string;
  userId: string;
  trophyId: string;
  unlockedAt: Timestamp;
  notified: boolean;
}
