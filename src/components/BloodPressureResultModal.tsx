import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { BloodPressureReading } from '../lib/api';
import {
  getStatusColor,
  getStatusBackgroundColor,
  formatConfidence,
} from '../lib/utils/healthMetrics';

interface BloodPressureResultModalProps {
  visible: boolean;
  onClose: () => void;
  bloodPressureResult: BloodPressureReading | null;
}

const BloodPressureResultModal: React.FC<BloodPressureResultModalProps> = ({
  visible,
  onClose,
  bloodPressureResult,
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
              style={{ backgroundColor: '#F59E0B' + '20' }}>
              <Text className="text-2xl">💓</Text>
            </View>
            <Text className="text-xl font-bold" style={{ color: Theme.colors.text.secondary }}>
              Blood Pressure Result
            </Text>
          </View>

          {bloodPressureResult && (
            <View>
              <View
                className="mb-4 rounded-2xl p-4"
                style={{
                  backgroundColor:
                    bloodPressureResult.predicted_class?.includes('Ideal') ||
                    bloodPressureResult.predicted_class?.includes('Normal') ||
                    bloodPressureResult.predicted_class?.includes('Considered Normal')
                      ? 'rgba(34, 197, 94, 0.1)'
                      : 'rgba(239, 68, 68, 0.1)',
                }}>
                <Text
                  className="text-center text-4xl font-bold"
                  style={{ color: Theme.colors.text.secondary }}>
                  {bloodPressureResult.blood_pressure}
                </Text>
                <Text
                  className="text-center text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  mmHg
                </Text>
              </View>

              <View
                className="mb-4 rounded-xl p-4"
                style={{
                  backgroundColor: getStatusBackgroundColor(
                    bloodPressureResult.bp_rule_based_classification ||
                      bloodPressureResult.bp_classification
                  ),
                  borderLeftWidth: 4,
                  borderLeftColor: getStatusColor(
                    bloodPressureResult.bp_rule_based_classification ||
                      bloodPressureResult.bp_classification
                  ),
                }}>
                <Text
                  className="text-base font-bold"
                  style={{
                    color: getStatusColor(
                      bloodPressureResult.bp_rule_based_classification ||
                        bloodPressureResult.bp_classification
                    ),
                  }}>
                  {bloodPressureResult.bp_rule_based_classification ||
                    bloodPressureResult.bp_classification}
                </Text>
                <Text
                  className="mt-1 text-sm"
                  style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                  Confidence: {formatConfidence(bloodPressureResult.bp_confidence)}
                </Text>
                <Text className="mt-2 text-sm" style={{ color: Theme.colors.text.secondary }}>
                  Status: {bloodPressureResult.predicted_class || 'Unknown'}
                </Text>
              </View>
            </View>
          )}

          <TouchableOpacity
            className="w-full rounded-2xl py-4"
            style={{
              backgroundColor: '#F59E0B',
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

export default BloodPressureResultModal;
