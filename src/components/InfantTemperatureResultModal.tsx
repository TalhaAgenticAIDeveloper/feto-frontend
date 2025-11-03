import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { InfantTemperatureReading } from '../lib/api';
import {
  getStatusColor,
  getStatusBackgroundColor,
  formatConfidence,
} from '../lib/utils/healthMetrics';

interface InfantTemperatureResultModalProps {
  visible: boolean;
  onClose: () => void;
  infantTempResult: InfantTemperatureReading | null;
}

const InfantTemperatureResultModal: React.FC<InfantTemperatureResultModalProps> = ({
  visible,
  onClose,
  infantTempResult,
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
              style={{ backgroundColor: '#06B6D4' + '20' }}>
              <Text className="text-2xl">👶</Text>
            </View>
            <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
              Infant Temperature Result
            </Text>
          </View>

          {infantTempResult && (
            <View>
              <View
                className="mb-4 rounded-2xl p-4"
                style={{
                  backgroundColor:
                    infantTempResult.predicted_class === 'Normal'
                      ? 'rgba(34, 197, 94, 0.1)'
                      : 'rgba(239, 68, 68, 0.1)',
                }}>
                <Text
                  className="text-center text-4xl font-bold"
                  style={{ color: Theme.colors.text.secondary }}>
                  {infantTempResult.infant_temp}°C
                </Text>
                {infantTempResult.infant_age_months !== undefined && (
                  <Text
                    className="mt-1 text-center text-sm"
                    style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                    Age: {infantTempResult.infant_age_months} months
                  </Text>
                )}
              </View>

              <View
                className="mb-4 rounded-xl p-4"
                style={{
                  backgroundColor: getStatusBackgroundColor(
                    infantTempResult.infant_temp_classification
                  ),
                  borderLeftWidth: 4,
                  borderLeftColor: getStatusColor(infantTempResult.infant_temp_classification),
                }}>
                <Text
                  className="text-base font-bold"
                  style={{ color: getStatusColor(infantTempResult.infant_temp_classification) }}>
                  {infantTempResult.infant_temp_classification}
                </Text>
                <Text
                  className="mt-1 text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  Confidence: {formatConfidence(infantTempResult.infant_temp_confidence)}
                </Text>
                <Text className="mt-2 text-sm" style={{ color: Theme.colors.text.secondary }}>
                  Status: {infantTempResult.predicted_class || 'Unknown'}
                </Text>
              </View>
            </View>
          )}

          <TouchableOpacity
            className="w-full rounded-2xl py-4"
            style={{
              backgroundColor: '#06B6D4',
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

export default InfantTemperatureResultModal;
