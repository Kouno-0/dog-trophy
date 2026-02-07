import { StyleSheet, Text, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Colors } from '@/shared/constants/colors';
import { TrophyDisplayItem } from '@/features/trophy/hooks/useTrophies';

interface Props {
  item: TrophyDisplayItem;
}

const iconMap: Record<string, React.ComponentProps<typeof FontAwesome>['name']> = {
  paw: 'paw',
  trophy: 'trophy',
  star: 'star',
  book: 'book',
  crown: 'star',
  shield: 'shield',
  flame: 'fire',
};

export function TrophyCard({ item }: Props) {
  const { definition, earned, unlockedAt } = item;
  const iconName = iconMap[definition.icon] ?? 'trophy';

  return (
    <View style={[styles.container, !earned && styles.containerLocked]}>
      <View style={[styles.iconCircle, earned ? styles.iconEarned : styles.iconLocked]}>
        <FontAwesome
          name={earned ? iconName : 'lock'}
          size={22}
          color={earned ? Colors.trophy.gold : Colors.trophy.locked}
        />
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, !earned && styles.nameLocked]}>
          {earned ? definition.nameJa : '???'}
        </Text>
        <Text style={styles.description}>
          {definition.descriptionJa}
        </Text>
        {earned && unlockedAt && (
          <Text style={styles.date}>
            {unlockedAt.toLocaleDateString('ja-JP')} 解除
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    marginHorizontal: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  containerLocked: {
    opacity: 0.55,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  iconEarned: {
    backgroundColor: '#FFF8E1',
  },
  iconLocked: {
    backgroundColor: Colors.surfaceVariant,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  nameLocked: {
    color: Colors.textSecondary,
  },
  description: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  date: {
    fontSize: 11,
    color: Colors.primary,
    marginTop: 4,
  },
});
