import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  Switch,
} from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Breed } from '@/shared/types/breed';
import { Colors } from '@/shared/constants/colors';
import { useRecordSighting } from '@/features/sighting/hooks/useRecordSighting';
import { useLocation } from '@/shared/hooks/useLocation';

interface Props {
  breed: Breed | null;
  visible: boolean;
  onClose: () => void;
  onRecorded: () => void;
}

export function RecordConfirmSheet({ breed, visible, onClose, onRecorded }: Props) {
  const [locationEnabled, setLocationEnabled] = useState(false);
  const { record, isRecording, error, newTrophies, clearNewTrophies } = useRecordSighting();
  const { location, isLoading: locationLoading, requestLocation, clearLocation } = useLocation();

  const handleLocationToggle = async (value: boolean) => {
    setLocationEnabled(value);
    if (value) {
      await requestLocation();
    } else {
      clearLocation();
    }
  };

  const handleRecord = async () => {
    if (!breed) return;
    const result = await record(breed, locationEnabled ? location : null);
    if (result) {
      setLocationEnabled(false);
      clearLocation();
      onRecorded();
    }
  };

  const handleClose = () => {
    setLocationEnabled(false);
    clearLocation();
    clearNewTrophies();
    onClose();
  };

  if (!breed) return null;

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.sheet}>
          <View style={styles.handle} />

          <Text style={styles.title}>目撃を記録</Text>

          <View style={styles.breedInfo}>
            <Text style={styles.breedName}>{breed.nameJa}</Text>
            <Text style={styles.breedDetail}>
              {breed.nameEn} / {breed.group.nameJa}
            </Text>
          </View>

          <View style={styles.locationRow}>
            <View style={styles.locationLabel}>
              <FontAwesome name="map-marker" size={18} color={Colors.secondary} />
              <Text style={styles.locationText}>位置情報を記録する</Text>
            </View>
            <Switch
              value={locationEnabled}
              onValueChange={handleLocationToggle}
              trackColor={{ false: Colors.border, true: Colors.secondaryLight }}
              thumbColor={locationEnabled ? Colors.secondary : '#f4f3f4'}
            />
          </View>

          {locationEnabled && locationLoading && (
            <Text style={styles.locationStatus}>位置情報を取得中...</Text>
          )}
          {locationEnabled && location && (
            <Text style={styles.locationStatus}>
              位置情報を取得しました
            </Text>
          )}

          {error && <Text style={styles.errorText}>{error}</Text>}

          <TouchableOpacity
            style={[styles.recordButton, isRecording && styles.buttonDisabled]}
            onPress={handleRecord}
            disabled={isRecording || (locationEnabled && locationLoading)}>
            {isRecording ? (
              <ActivityIndicator color={Colors.textOnPrimary} />
            ) : (
              <Text style={styles.recordButtonText}>記録する</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelButton} onPress={handleClose}>
            <Text style={styles.cancelText}>キャンセル</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: Colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 20,
  },
  breedInfo: {
    alignItems: 'center',
    marginBottom: 24,
    padding: 16,
    backgroundColor: Colors.background,
    borderRadius: 12,
  },
  breedName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  breedDetail: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  locationLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    fontSize: 15,
    color: Colors.text,
  },
  locationStatus: {
    fontSize: 13,
    color: Colors.secondary,
    marginBottom: 8,
    marginLeft: 26,
  },
  errorText: {
    color: Colors.error,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 12,
  },
  recordButton: {
    backgroundColor: Colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  recordButtonText: {
    color: Colors.textOnPrimary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
    marginTop: 12,
    alignItems: 'center',
    paddingVertical: 12,
  },
  cancelText: {
    color: Colors.textSecondary,
    fontSize: 15,
  },
});
