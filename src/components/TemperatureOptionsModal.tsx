import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface TemperatureOptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectAdult: () => void;
  onSelectInfant: () => void;
}

const TemperatureOptionsModal: React.FC<TemperatureOptionsModalProps> = ({
  visible,
  onClose,
  onSelectAdult,
  onSelectInfant,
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
          <View className="mb-6 flex-row items-center">
            <View
              className="mr-3 h-12 w-12 items-center justify-center rounded-full"
              style={{ backgroundColor: '#8B5CF6' + '20' }}>
              <Text className="text-2xl">🌡️</Text>
            </View>
            <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
              Temperature
            </Text>
          </View>

          <Text
            className="mb-4 text-sm"
            style={{ color: Theme.colors.text.secondary, opacity: 0.7 }}>
            Choose who to record temperature for:
          </Text>

          <View className="gap-3">
            {/* Adult Option */}
            <TouchableOpacity
              className="rounded-2xl p-6"
              style={{
                backgroundColor: Theme.colors.background,
                borderWidth: 2,
                borderColor: '#8B5CF6',
                ...Theme.shadows.small,
              }}
              onPress={onSelectAdult}>
              <View className="flex-row items-center">
                <View
                  className="mr-4 h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: '#8B5CF6' + '20' }}>
                  <Text className="text-2xl">👤</Text>
                </View>
                <View className="flex-1">
                  <Text
                    className="text-lg font-bold"
                    style={{ color: Theme.colors.text.secondary }}>
                    Adult
                  </Text>
                  <Text
                    className="mt-1 text-sm"
                    style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                    Record adult temperature
                  </Text>
                </View>
                <Text className="text-xl" style={{ color: '#8B5CF6' }}>
                  →
                </Text>
              </View>
            </TouchableOpacity>

            {/* Infant Option */}
            <TouchableOpacity
              className="rounded-2xl p-6"
              style={{
                backgroundColor: Theme.colors.background,
                borderWidth: 2,
                borderColor: '#06B6D4',
                ...Theme.shadows.small,
              }}
              onPress={onSelectInfant}>
              <View className="flex-row items-center">
                <View
                  className="mr-4 h-14 w-14 items-center justify-center rounded-full"
                  style={{ backgroundColor: '#06B6D4' + '20' }}>
                  <Text className="text-2xl">👶</Text>
                </View>
                <View className="flex-1">
                  <Text
                    className="text-lg font-bold"
                    style={{ color: Theme.colors.text.secondary }}>
                    Infant
                  </Text>
                  <Text
                    className="mt-1 text-sm"
                    style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                    Record infant temperature
                  </Text>
                </View>
                <Text className="text-xl" style={{ color: '#06B6D4' }}>
                  →
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            className="mt-6 w-full rounded-2xl py-4"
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
        </View>
      </View>
    </Modal>
  );
};

export default TemperatureOptionsModal;
