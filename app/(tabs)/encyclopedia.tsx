import { StyleSheet, Text, View } from 'react-native';
import { Colors } from '@/shared/constants/colors';

export default function EncyclopediaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>ずかん画面（実装予定）</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  text: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
});
