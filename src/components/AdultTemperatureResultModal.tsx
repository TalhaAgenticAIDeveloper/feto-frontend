import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { AdultTemperatureReading } from '../lib/api';
import {
  getStatusColor,
  getStatusBackgroundColor,
  formatConfidence,
} from '../lib/utils/healthMetrics';

interface AdultTemperatureResultModalProps {
  visible: boolean;
  onClose: () => void;
  adultTempResult: AdultTemperatureReading | null;
}

const AdultTemperatureResultModal: React.FC<AdultTemperatureResultModalProps> = ({
  visible,
  onClose,
  adultTempResult,
}) => {
  const { theme: Theme } = useTheme();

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
              style={{ backgroundColor: '#8B5CF6' + '20' }}>
              <Text className="text-2xl">🌡️</Text>
            </View>
            <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
              Adult Temperature Result
            </Text>
          </View>

          {adultTempResult && (
            <View>
              <View
                className="mb-4 rounded-2xl p-4"
                style={{
                  backgroundColor:
                    adultTempResult.predicted_class === 'Normal'
                      ? 'rgba(34, 197, 94, 0.1)'
                      : 'rgba(239, 68, 68, 0.1)',
                }}>
                <Text
                  className="text-center text-4xl font-bold"
                  style={{ color: Theme.colors.text.secondary }}>
                  {adultTempResult.adult_temp}°C
                </Text>
              </View>

              <View
                className="mb-4 rounded-xl p-4"
                style={{
                  backgroundColor: getStatusBackgroundColor(
                    adultTempResult.adult_temp_classification
                  ),
                  borderLeftWidth: 4,
                  borderLeftColor: getStatusColor(adultTempResult.adult_temp_classification),
                }}>
                <Text
                  className="text-base font-bold"
                  style={{ color: getStatusColor(adultTempResult.adult_temp_classification) }}>
                  {adultTempResult.adult_temp_classification}
                </Text>
                <Text
                  className="mt-1 text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  Confidence: {formatConfidence(adultTempResult.adult_temp_confidence)}
                </Text>
                <Text className="mt-2 text-sm" style={{ color: Theme.colors.text.secondary }}>
                  Status: {adultTempResult.predicted_class || 'Unknown'}
                </Text>
              </View>
            </View>
          )}

          <TouchableOpacity
            className="w-full rounded-2xl py-4"
            style={{
              backgroundColor: '#8B5CF6',
              ...Theme.shadows.medium,
            }}
            onPress={onClose}>
            <Text
              className="text-center text-base font-semibold"
              style={{ color: Theme.colors.text.primary }}>
              Got it!
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default AdultTemperatureResultModal;
