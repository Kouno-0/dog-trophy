export type DogSize = 'small' | 'medium' | 'large';

export interface BreedGroup {
  number: number;
  nameJa: string;
  nameEn: string;
}

export interface Breed {
  id: string;
  nameJa: string;
  nameEn: string;
  group: BreedGroup;
  size: DogSize;
  origin: string;
  description: string;
  popularity: number;
}
