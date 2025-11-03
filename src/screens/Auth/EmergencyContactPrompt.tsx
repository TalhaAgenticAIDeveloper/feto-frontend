import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useEmergencyContacts } from '../../contexts/EmergencyContactsContext';

const EmergencyContactPrompt: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { addContact } = useEmergencyContacts();
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validatePhone = (phoneNumber: string) => {
    // Basic phone number validation - adjust as needed
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phoneNumber.replace(/[\s\-\(\)]/g, ''));
  };

  const saveEmergencyContact = async () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a name for the emergency contact.');
      return;
    }

    if (!phone.trim()) {
      Alert.alert('Error', 'Please enter a phone number for the emergency contact.');
      return;
    }

    if (!validatePhone(phone)) {
      Alert.alert('Error', 'Please enter a valid phone number.');
      return;
    }

    setIsLoading(true);
    try {
      const contact = { name: name.trim(), phone: phone.trim() };
      await addContact(contact);

      // Navigate to main app
      navigation.reset({
        index: 0,
        routes: [{ name: 'Tabs' as never }],
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to save emergency contact. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: 'center',
          padding: 24,
          backgroundColor: theme.colors.background,
        }}>
        <View
          style={{
            backgroundColor: theme.colors.card,
            borderRadius: 24,
            padding: 32,
            ...theme.shadows.medium,
          }}>
          {/* Header */}
          <View style={{ alignItems: 'center', marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 32,
                marginBottom: 16,
                color: theme.colors.primary,
              }}>
              🚨
            </Text>
            <Text
              style={{
                fontSize: 24,
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: 8,
                color: theme.colors.text.secondary,
              }}>
              Emergency Contact Required
            </Text>
            <Text
              style={{
                fontSize: 16,
                textAlign: 'center',
                lineHeight: 24,
                color: theme.colors.text.tertiary,
              }}>
              For your safety, we require at least one emergency contact before you can use the app.
              This information stays on your device and is never shared.
            </Text>
          </View>

          {/* Form */}
          <View style={{ marginBottom: 32 }}>
            <Text
              style={{
                fontSize: 18,
                fontWeight: '600',
                marginBottom: 16,
                color: theme.colors.text.secondary,
              }}>
              Add Emergency Contact
            </Text>

            <TextInput
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              placeholderTextColor={theme.colors.text.tertiary}
              style={{
                backgroundColor: theme.colors.input,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: theme.colors.border,
                padding: 16,
                marginBottom: 16,
                fontSize: 16,
                color: theme.colors.text.secondary,
              }}
              autoCapitalize="words"
              autoComplete="name"
            />

            <TextInput
              placeholder="Phone Number"
              value={phone}
              onChangeText={setPhone}
              placeholderTextColor={theme.colors.text.tertiary}
              style={{
                backgroundColor: theme.colors.input,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: theme.colors.border,
                padding: 16,
                marginBottom: 24,
                fontSize: 16,
                color: theme.colors.text.secondary,
              }}
              keyboardType="phone-pad"
              autoComplete="tel"
            />

            <TouchableOpacity
              onPress={saveEmergencyContact}
              disabled={isLoading}
              style={{
                backgroundColor: theme.colors.primary,
                borderRadius: 16,
                paddingVertical: 16,
                alignItems: 'center',
                opacity: isLoading ? 0.7 : 1,
                ...theme.shadows.medium,
              }}>
              <Text
                style={{
                  color: 'white',
                  fontSize: 18,
                  fontWeight: 'bold',
                }}>
                {isLoading ? 'Saving...' : 'Save Emergency Contact'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <Text
            style={{
              fontSize: 14,
              textAlign: 'center',
              color: theme.colors.text.tertiary,
              lineHeight: 20,
            }}>
            You can add more emergency contacts later from the Profile section.
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default EmergencyContactPrompt;
