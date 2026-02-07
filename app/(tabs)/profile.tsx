import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
  Modal,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Colors } from '@/shared/constants/colors';
import { useAuthStore } from '@/shared/stores/authStore';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { useTrophies } from '@/features/trophy/hooks/useTrophies';
import { TrophyListScreen } from '@/features/trophy/TrophyListScreen';
import { StatisticsScreen } from '@/features/statistics/StatisticsScreen';

type SubScreen = 'none' | 'trophies' | 'statistics';

export default function ProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const { handleLogOut } = useAuth();
  const { earnedCount, totalCount } = useTrophies();
  const [subScreen, setSubScreen] = useState<SubScreen>('none');

  const onLogOut = () => {
    Alert.alert('ログアウト', 'ログアウトしますか？', [
      { text: 'キャンセル', style: 'cancel' },
      { text: 'ログアウト', style: 'destructive', onPress: handleLogOut },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.userSection}>
          <View style={styles.avatar}>
            <FontAwesome name="user-circle" size={64} color={Colors.primary} />
          </View>
          <Text style={styles.displayName}>
            {user?.displayName ?? 'ユーザー'}
          </Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.menuSection}>
          <MenuItem
            icon="trophy"
            label="トロフィー"
            detail={`${earnedCount} / ${totalCount}`}
            onPress={() => setSubScreen('trophies')}
          />
          <MenuItem
            icon="bar-chart"
            label="リザルト（統計）"
            onPress={() => setSubScreen('statistics')}
          />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={onLogOut}>
          <FontAwesome name="sign-out" size={18} color={Colors.error} />
          <Text style={styles.logoutText}>ログアウト</Text>
        </TouchableOpacity>
      </ScrollView>

      <Modal visible={subScreen !== 'none'} animationType="slide">
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={() => setSubScreen('none')}>
            <FontAwesome name="arrow-left" size={20} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>
            {subScreen === 'trophies' ? 'トロフィー' : 'リザルト'}
          </Text>
          <View style={{ width: 20 }} />
        </View>
        {subScreen === 'trophies' && <TrophyListScreen />}
        {subScreen === 'statistics' && <StatisticsScreen />}
      </Modal>
    </View>
  );
}

function MenuItem({
  icon,
  label,
  detail,
  onPress,
}: {
  icon: React.ComponentProps<typeof FontAwesome>['name'];
  label: string;
  detail?: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <FontAwesome name={icon} size={20} color={Colors.primary} style={styles.menuIcon} />
      <Text style={styles.menuLabel}>{label}</Text>
      {detail && <Text style={styles.menuDetail}>{detail}</Text>}
      <FontAwesome name="chevron-right" size={14} color={Colors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  userSection: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  avatar: {
    marginBottom: 12,
  },
  displayName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  menuSection: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIcon: {
    width: 28,
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  menuDetail: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginRight: 8,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
  },
  logoutText: {
    fontSize: 16,
    color: Colors.error,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
});
