import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { BREED_GROUPS } from '@/shared/constants/breedGroups';
import { Colors } from '@/shared/constants/colors';

interface Props {
  selectedGroup: number | null;
  onSelect: (group: number | null) => void;
}

export function BreedGroupFilter({ selectedGroup, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <TouchableOpacity
        style={[styles.chip, selectedGroup === null && styles.chipActive]}
        onPress={() => onSelect(null)}>
        <Text style={[styles.chipText, selectedGroup === null && styles.chipTextActive]}>
          すべて
        </Text>
      </TouchableOpacity>
      {BREED_GROUPS.map((group) => (
        <TouchableOpacity
          key={group.number}
          style={[styles.chip, selectedGroup === group.number && styles.chipActive]}
          onPress={() => onSelect(group.number)}>
          <Text
            style={[
              styles.chipText,
              selectedGroup === group.number && styles.chipTextActive,
            ]}
            numberOfLines={1}>
            {group.nameJa}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    backgroundColor: Colors.surfaceVariant,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  chipActive: {
    backgroundColor: Colors.primary,
  },
  chipText: {
    fontSize: 13,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  chipTextActive: {
    color: Colors.textOnPrimary,
  },
});
