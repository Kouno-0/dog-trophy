import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Breed } from '@/shared/types/breed';
import { Colors } from '@/shared/constants/colors';

interface Props {
  breed: Breed & { seen: boolean };
}

export function BreedCard({ breed }: Props) {
  return (
    <View style={[styles.container, !breed.seen && styles.containerUnseen]}>
      <FontAwesome
        name={breed.seen ? 'check-circle' : 'question-circle'}
        size={20}
        color={breed.seen ? Colors.success : Colors.trophy.locked}
      />
      <Text
        style={[styles.name, !breed.seen && styles.nameUnseen]}
        numberOfLines={1}>
        {breed.seen ? breed.nameJa : '？？？'}
      </Text>
      {breed.seen && (
        <Text style={styles.detail} numberOfLines={1}>
          {breed.nameEn}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    marginBottom: 6,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  containerUnseen: {
    opacity: 0.5,
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  nameUnseen: {
    color: Colors.textSecondary,
  },
  detail: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
});
