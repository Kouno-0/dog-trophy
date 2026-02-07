import { TROPHY_DEFINITIONS } from '@/shared/constants/trophyDefinitions';
import { TrophyDefinition } from '@/shared/types/trophy';
import { UserStats } from '@/shared/types/sighting';
import { BREEDS } from '@/data/breeds';

export function checkNewTrophies(
  stats: UserStats,
  earnedTrophyIds: string[]
): TrophyDefinition[] {
  const newTrophies: TrophyDefinition[] = [];

  for (const trophy of TROPHY_DEFINITIONS) {
    if (earnedTrophyIds.includes(trophy.id)) continue;

    if (isTrophyEarned(trophy, stats)) {
      newTrophies.push(trophy);
    }
  }

  return newTrophies;
}

function isTrophyEarned(trophy: TrophyDefinition, stats: UserStats): boolean {
  const { condition } = trophy;

  switch (condition.type) {
    case 'totalSightings':
      return stats.totalSightings >= condition.count;

    case 'uniqueBreeds':
      return stats.uniqueBreeds >= condition.count;

    case 'groupComplete': {
      const groupBreeds = BREEDS.filter(
        (b) => b.group.number === condition.groupNumber
      );
      return groupBreeds.every((b) => stats.seenBreedIds.includes(b.id));
    }

    case 'streak':
      return stats.streak >= condition.days || stats.longestStreak >= condition.days;

    case 'special':
      return false; // Special trophies handled elsewhere

    default:
      return false;
  }
}
