import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal } from 'react-native';
import { Linking } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { ReadingResponse } from '../lib/api';
import {
  formatOverallStatus,
  getStatusColor,
  getStatusBackgroundColor,
  formatConfidence,
} from '../lib/utils/healthMetrics';

interface ResultsModalProps {
  visible: boolean;
  onClose: () => void;
  latestReading: ReadingResponse | null;
  emergencyContacts: { name: string; phone: string }[];
}

const ResultsModal: React.FC<ResultsModalProps> = ({
  visible,
  onClose,
  latestReading,
  emergencyContacts,
}) => {
  const { theme: Theme } = useTheme();

  if (!visible) return null;

  const callEmergencyContact = async (phoneNumber: string) => {
    const url = `tel:${phoneNumber}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        console.log('Phone calls are not supported on this device');
      }
    } catch (error) {
      console.error('Failed to make phone call:', error);
    }
  };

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
          <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 600 }}>
            {/* Overall Status */}
            {latestReading?.overall_status && (
              <View className="mb-6">
                <View
                  className="rounded-2xl p-4"
                  style={{
                    backgroundColor: formatOverallStatus(latestReading.overall_status)
                      .backgroundColor,
                  }}>
                  <View className="flex-row items-center justify-center">
                    <Text className="mr-2 text-3xl">
                      {formatOverallStatus(latestReading.overall_status).emoji}
                    </Text>
                    <Text
                      className="text-xl font-bold"
                      style={{ color: formatOverallStatus(latestReading.overall_status).color }}>
                      {formatOverallStatus(latestReading.overall_status).text}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            {/* Abnormal Indicators */}
            {latestReading?.abnormal_indicators && latestReading.abnormal_indicators.length > 0 && (
              <View className="mb-6">
                <Text
                  className="mb-3 text-base font-bold"
                  style={{ color: Theme.colors.text.secondary }}>
                  ⚠️ Issues Detected:
                </Text>
                {latestReading.abnormal_indicators.map((indicator, index) => (
                  <View
                    key={index}
                    className="mb-2 rounded-xl p-3"
                    style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
                    <Text style={{ color: '#EF4444', fontSize: 14 }}>• {indicator}</Text>
                  </View>
                ))}
              </View>
            )}

            <Text className="mb-4 text-lg font-bold" style={{ color: Theme.colors.text.secondary }}>
              Detailed Analysis
            </Text>

            {/* Adult Temperature */}
            {latestReading?.adult_temp_classification && (
              <View className="mb-4">
                <View className="mb-2 flex-row items-center">
                  <Text className="mr-2 text-xl">🌡️</Text>
                  <Text className="font-semibold" style={{ color: Theme.colors.text.secondary }}>
                    Adult Temperature
                  </Text>
                </View>
                <View
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: getStatusBackgroundColor(
                      latestReading.adult_temp_classification
                    ),
                    borderLeftWidth: 4,
                    borderLeftColor: getStatusColor(latestReading.adult_temp_classification),
                  }}>
                  <Text
                    className="text-base font-bold"
                    style={{ color: Theme.colors.text.secondary }}>
                    {latestReading.adult_temp}°C
                  </Text>
                  <Text
                    className="mt-1 text-sm font-semibold"
                    style={{ color: getStatusColor(latestReading.adult_temp_classification) }}>
                    {latestReading.adult_temp_classification}
                  </Text>
                  {latestReading.adult_temp_confidence && (
                    <Text
                      className="mt-1 text-xs"
                      style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                      Confidence: {formatConfidence(latestReading.adult_temp_confidence)}
                    </Text>
                  )}
                </View>
              </View>
            )}

            {/* Blood Pressure */}
            {latestReading?.bp_classification && (
              <View className="mb-4">
                <View className="mb-2 flex-row items-center">
                  <Text className="mr-2 text-xl">💓</Text>
                  <Text className="font-semibold" style={{ color: Theme.colors.text.secondary }}>
                    Blood Pressure
                  </Text>
                </View>
                <View
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: getStatusBackgroundColor(
                      latestReading.bp_rule_based_classification || latestReading.bp_classification
                    ),
                    borderLeftWidth: 4,
                    borderLeftColor: getStatusColor(
                      latestReading.bp_rule_based_classification || latestReading.bp_classification
                    ),
                  }}>
                  <Text
                    className="text-base font-bold"
                    style={{ color: Theme.colors.text.secondary }}>
                    {latestReading.blood_pressure} mmHg
                  </Text>
                  <Text
                    className="mt-1 text-sm font-semibold"
                    style={{
                      color: getStatusColor(
                        latestReading.bp_rule_based_classification ||
                          latestReading.bp_classification
                      ),
                    }}>
                    {latestReading.bp_rule_based_classification || latestReading.bp_classification}
                  </Text>
                  {latestReading.bp_confidence && (
                    <Text
                      className="mt-1 text-xs"
                      style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                      Confidence: {formatConfidence(latestReading.bp_confidence)}
                    </Text>
                  )}
                </View>
              </View>
            )}

            {/* Fetal Heart Rate */}
            {latestReading?.fetal_heartrate_classification && (
              <View className="mb-4">
                <View className="mb-2 flex-row items-center">
                  <Text className="mr-2 text-xl">❤️</Text>
                  <Text className="font-semibold" style={{ color: Theme.colors.text.secondary }}>
                    Fetal Heart Rate
                  </Text>
                </View>
                <View
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: getStatusBackgroundColor(
                      latestReading.fetal_heartrate_classification
                    ),
                    borderLeftWidth: 4,
                    borderLeftColor: getStatusColor(latestReading.fetal_heartrate_classification),
                  }}>
                  <Text
                    className="text-base font-bold"
                    style={{ color: Theme.colors.text.secondary }}>
                    {latestReading.heartbeat} BPM
                  </Text>
                  <Text
                    className="mt-1 text-sm font-semibold"
                    style={{
                      color: getStatusColor(latestReading.fetal_heartrate_classification),
                    }}>
                    {latestReading.fetal_heartrate_classification}
                  </Text>
                  {latestReading.fetal_heartrate_confidence && (
                    <Text
                      className="mt-1 text-xs"
                      style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                      Confidence: {formatConfidence(latestReading.fetal_heartrate_confidence)}
                    </Text>
                  )}
                </View>
              </View>
            )}

            {/* Infant Temperature */}
            {latestReading?.infant_temp_classification && (
              <View className="mb-4">
                <View className="mb-2 flex-row items-center">
                  <Text className="mr-2 text-xl">👶</Text>
                  <Text className="font-semibold" style={{ color: Theme.colors.text.secondary }}>
                    Infant Temperature
                  </Text>
                </View>
                <View
                  className="rounded-xl p-3"
                  style={{
                    backgroundColor: getStatusBackgroundColor(
                      latestReading.infant_temp_classification
                    ),
                    borderLeftWidth: 4,
                    borderLeftColor: getStatusColor(latestReading.infant_temp_classification),
                  }}>
                  <Text
                    className="text-base font-bold"
                    style={{ color: Theme.colors.text.secondary }}>
                    {latestReading.infant_temp}°C
                  </Text>
                  <Text
                    className="mt-1 text-sm font-semibold"
                    style={{ color: getStatusColor(latestReading.infant_temp_classification) }}>
                    {latestReading.infant_temp_classification}
                  </Text>
                  {latestReading.infant_temp_confidence && (
                    <Text
                      className="mt-1 text-xs"
                      style={{ color: Theme.colors.text.secondary, opacity: 0.6 }}>
                      Confidence: {formatConfidence(latestReading.infant_temp_confidence)}
                    </Text>
                  )}
                </View>
              </View>
            )}

            {/* Close Button */}
            <TouchableOpacity
              className="mt-4 w-full rounded-2xl py-4"
              style={{
                backgroundColor: Theme.colors.primary,
                ...Theme.shadows.medium,
              }}
              onPress={onClose}>
              <Text
                className="text-center text-base font-semibold"
                style={{ color: Theme.colors.text.primary }}>
                Got it!
              </Text>
            </TouchableOpacity>
            {latestReading?.abnormal_indicators &&
              latestReading.abnormal_indicators.length > 0 &&
              emergencyContacts.length > 0 && (
                <TouchableOpacity
                  className="mt-2 w-full rounded-2xl py-4"
                  style={{
                    backgroundColor: '#EF4444',
                    ...Theme.shadows.medium,
                  }}
                  onPress={() => {
                    const phone = emergencyContacts[0].phone;
                    if (phone) {
                      callEmergencyContact(phone);
                    }
                  }}>
                  <Text
                    className="text-center text-base font-semibold"
                    style={{ color: Theme.colors.text.primary }}>
                    Call Emergency Contact
                  </Text>
                </TouchableOpacity>
              )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default ResultsModal;
