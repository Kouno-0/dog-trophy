import { Breed } from '@/shared/types/breed';

export function searchBreeds(query: string, breeds: Breed[]): Breed[] {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) return breeds;

  return breeds.filter((breed) => {
    const targets = [
      breed.nameJa,
      breed.nameEn.toLowerCase(),
      breed.group.nameJa,
    ];
    return targets.some((target) => target.includes(normalizedQuery));
  });
}
