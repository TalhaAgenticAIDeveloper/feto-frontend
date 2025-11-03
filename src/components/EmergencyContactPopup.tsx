import React from 'react';
import { View, Text, TouchableOpacity, Alert, Modal } from 'react-native';
import { Linking } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

interface EmergencyContactPopupProps {
  visible: boolean;
  onClose: () => void;
  abnormalReading: any;
  emergencyContacts: { name: string; phone: string }[];
}

const EmergencyContactPopup: React.FC<EmergencyContactPopupProps> = ({
  visible,
  onClose,
  abnormalReading,
  emergencyContacts,
}) => {
  const { theme: Theme } = useTheme();

  const callEmergencyContact = async (phoneNumber: string) => {
    // Clean the phone number: remove spaces, dashes, parentheses, but keep + for international numbers
    const cleanedNumber = phoneNumber.replace(/[^\d+]/g, '');
    const url = `tel:${cleanedNumber}`;

    try {
      // Note: Linking.canOpenURL doesn't work reliably for tel: URLs on Android
      // So we try to open it directly and handle any errors
      await Linking.openURL(url);
    } catch (error) {
      console.error('Failed to open dialer:', error);
      Alert.alert(
        'Unable to Make Call',
        'Phone dialing is not available on this device or the phone number format is invalid.',
        [{ text: 'OK' }]
      );
    }
  };

  // Get the most relevant classification for display
  const getClassificationInfo = (reading: any) => {
    const classifications = [
      { key: 'bp_classification', label: 'Blood Pressure' },
      { key: 'fetal_heartrate_classification', label: 'Heart Rate' },
      { key: 'adult_temp_classification', label: 'Temperature' },
      { key: 'infant_temp_classification', label: 'Infant Temperature' },
    ];

    for (const { key, label } of classifications) {
      if (reading[key]) {
        return {
          title: `${reading[key]} Detected`,
          message: `Your ${label.toLowerCase()} reading indicates ${reading[key].toLowerCase()}. Consider contacting emergency services.`,
        };
      }
    }

    // Fallback if no specific classification found
    return {
      title: 'Abnormal Reading Detected',
      message:
        'Your recent health reading shows abnormal values. Consider contacting emergency services.',
    };
  };

  const classificationInfo = abnormalReading
    ? getClassificationInfo(abnormalReading)
    : {
        title: 'Abnormal Reading Detected',
        message:
          'Your recent health reading shows abnormal values. Consider contacting emergency services.',
      };

  if (!visible) return null;

  return (
    <Modal visible={visible} animationType="slide" transparent={true} onRequestClose={onClose}>
      <View
        className="flex-1 items-center justify-center"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
        <View
          className="mx-6 rounded-3xl p-6"
          style={{
            backgroundColor: Theme.colors.card,
            ...Theme.shadows.medium,
            maxWidth: 400,
            width: '90%',
          }}>
          {/* Header */}
          <View className="mb-6 items-center">
            <Text className="mb-2 text-4xl">🚨</Text>
            <Text
              className="mb-2 text-center text-xl font-bold"
              style={{ color: Theme.colors.text.secondary }}>
              {classificationInfo.title}
            </Text>
            <Text className="text-center text-sm" style={{ color: Theme.colors.text.tertiary }}>
              {classificationInfo.message}
            </Text>
          </View>

          {/* Reading Details */}
          {abnormalReading && (
            <View
              className="mb-6 rounded-xl p-4"
              style={{
                backgroundColor: Theme.colors.status.errorBg,
                borderLeftWidth: 4,
                borderLeftColor: Theme.colors.status.error,
              }}>
              <Text className="mb-1 font-semibold" style={{ color: Theme.colors.status.error }}>
                Reading Details:
              </Text>
              <Text className="text-sm" style={{ color: Theme.colors.text.secondary }}>
                {abnormalReading.heartbeat && `Heart Rate: ${abnormalReading.heartbeat} BPM`}
                {abnormalReading.blood_pressure &&
                  `Blood Pressure: ${abnormalReading.blood_pressure}`}
                {abnormalReading.adult_temp && `Temperature: ${abnormalReading.adult_temp}°C`}
                {abnormalReading.infant_temp &&
                  `Infant Temperature: ${abnormalReading.infant_temp}°C`}
              </Text>
              <Text className="mt-1 text-xs" style={{ color: Theme.colors.text.tertiary }}>
                {new Date().toLocaleString()}
              </Text>
              {abnormalReading.fetal_heartrate_classification && (
                <Text className="mt-1 text-xs" style={{ color: Theme.colors.text.tertiary }}>
                  Classification: {abnormalReading.fetal_heartrate_classification}
                </Text>
              )}
              {abnormalReading.bp_classification && (
                <Text className="mt-1 text-xs" style={{ color: Theme.colors.text.tertiary }}>
                  Classification: {abnormalReading.bp_classification}
                </Text>
              )}
              {abnormalReading.adult_temp_classification && (
                <Text className="mt-1 text-xs" style={{ color: Theme.colors.text.tertiary }}>
                  Classification: {abnormalReading.adult_temp_classification}
                </Text>
              )}
              {abnormalReading.infant_temp_classification && (
                <Text className="mt-1 text-xs" style={{ color: Theme.colors.text.tertiary }}>
                  Classification: {abnormalReading.infant_temp_classification}
                </Text>
              )}
            </View>
          )}

          {/* Emergency Contacts */}
          {emergencyContacts.length > 0 ? (
            <View className="mb-6">
              <Text
                className="mb-3 text-lg font-semibold"
                style={{ color: Theme.colors.text.secondary }}>
                Emergency Contacts
              </Text>
              {emergencyContacts.map((contact, index) => (
                <TouchableOpacity
                  key={index}
                  className="mb-2 flex-row items-center justify-between rounded-xl p-3"
                  style={{ backgroundColor: Theme.colors.panel }}
                  onPress={() => callEmergencyContact(contact.phone)}>
                  <View>
                    <Text className="font-semibold" style={{ color: Theme.colors.text.secondary }}>
                      {contact.name}
                    </Text>
                    <Text className="text-sm" style={{ color: Theme.colors.text.tertiary }}>
                      {contact.phone}
                    </Text>
                  </View>
                  <View
                    className="rounded-full px-3 py-2"
                    style={{ backgroundColor: Theme.colors.status.error }}>
                    <Text className="text-xs font-semibold text-white">Call</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View
              className="mb-6 items-center rounded-xl p-4"
              style={{ backgroundColor: Theme.colors.panel }}>
              <Text className="text-center text-sm" style={{ color: Theme.colors.text.tertiary }}>
                No emergency contacts saved. Please add emergency contacts in your profile.
              </Text>
            </View>
          )}

          {/* Action Buttons */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              className="flex-1 items-center rounded-xl py-3"
              style={{ backgroundColor: Theme.colors.panel }}
              onPress={onClose}>
              <Text className="font-semibold" style={{ color: Theme.colors.text.secondary }}>
                Ignore
              </Text>
            </TouchableOpacity>

            {emergencyContacts.length === 0 && (
              <TouchableOpacity
                className="flex-1 items-center rounded-xl py-3"
                style={{ backgroundColor: Theme.colors.primary }}
                onPress={() => {
                  onClose();
                  Alert.alert(
                    'Add Emergency Contact',
                    'Please go to your Profile and add emergency contacts.',
                    [{ text: 'OK' }]
                  );
                }}>
                <Text className="font-semibold text-white">Add Contact</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EmergencyContactPopup;
