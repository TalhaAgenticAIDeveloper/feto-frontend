import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Modal } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface BloodPressureModalProps {
  visible: boolean;
  onClose: () => void;
  systolic: string;
  setSystolic: (value: string) => void;
  diastolic: string;
  setDiastolic: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const BloodPressureModal: React.FC<BloodPressureModalProps> = ({
  visible,
  onClose,
  systolic,
  setSystolic,
  diastolic,
  setDiastolic,
  onSubmit,
  isLoading,
}) => {
  const { theme: Theme } = useTheme();

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <View
          className="mx-6 w-full max-w-md rounded-3xl p-6"
          style={{
            backgroundColor: Theme.colors.input,
            ...Theme.shadows.medium,
          }}>
          <View className="mb-4 flex-row items-center">
            <View
              className="mr-3 h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: '#F59E0B' + '20' }}>
              <Text className="text-2xl">💓</Text>
            </View>
            <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
              Blood Pressure
            </Text>
          </View>

          <View className="mb-6 flex-row gap-3">
            <View className="flex-1">
              <Text
                className="mb-2 text-sm"
                style={{ color: Theme.colors.text.secondary, opacity: 0.7 }}>
                Systolic
              </Text>
              <TextInput
                className="w-full rounded-xl px-4 py-3"
                placeholder="120"
                value={systolic}
                onChangeText={setSystolic}
                keyboardType="numeric"
                placeholderTextColor={Theme.colors.text.tertiary}
                style={{
                  backgroundColor: Theme.colors.background,
                  borderWidth: 1,
                  borderColor: Theme.colors.border,
                  color: Theme.colors.text.secondary,
                  fontSize: 16,
                }}
              />
            </View>
            <View className="flex-1">
              <Text
                className="mb-2 text-sm"
                style={{ color: Theme.colors.text.secondary, opacity: 0.7 }}>
                Diastolic
              </Text>
              <TextInput
                className="w-full rounded-xl px-4 py-3"
                placeholder="80"
                value={diastolic}
                onChangeText={setDiastolic}
                keyboardType="numeric"
                placeholderTextColor={Theme.colors.text.tertiary}
                style={{
                  backgroundColor: Theme.colors.background,
                  borderWidth: 1,
                  borderColor: Theme.colors.border,
                  color: Theme.colors.text.secondary,
                  fontSize: 16,
                }}
              />
            </View>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity
              className="flex-1 rounded-2xl py-4"
              style={{
                backgroundColor: Theme.colors.background,
                borderWidth: 1,
                borderColor: Theme.colors.border,
              }}
              onPress={onClose}>
              <Text
                className="text-center text-base font-semibold"
                style={{ color: Theme.colors.text.secondary }}>
                Cancel
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className="flex-1 rounded-2xl py-4"
              style={{
                backgroundColor: isLoading ? Theme.colors.border : '#F59E0B',
                ...Theme.shadows.medium,
              }}
              onPress={onSubmit}
              disabled={isLoading}>
              {isLoading ? (
                <ActivityIndicator color={Theme.colors.text.primary} />
              ) : (
                <Text
                  className="text-center text-base font-semibold"
                  style={{ color: Theme.colors.text.primary }}>
                  Save
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default BloodPressureModal;
