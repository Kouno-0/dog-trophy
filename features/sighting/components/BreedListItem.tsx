import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Breed } from '@/shared/types/breed';
import { Colors } from '@/shared/constants/colors';

interface Props {
  breed: Breed;
  onPress: (breed: Breed) => void;
}

const sizeLabel: Record<string, string> = {
  small: '小型',
  medium: '中型',
  large: '大型',
};

export function BreedListItem({ breed, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.container} onPress={() => onPress(breed)}>
      <View style={styles.info}>
        <Text style={styles.name}>{breed.nameJa}</Text>
        <Text style={styles.detail}>
          {breed.nameEn} / {sizeLabel[breed.size]}
        </Text>
      </View>
      <View style={styles.groupBadge}>
        <Text style={styles.groupText}>G{breed.group.number}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 16,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  detail: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  groupBadge: {
    backgroundColor: Colors.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  groupText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryDark,
  },
});
