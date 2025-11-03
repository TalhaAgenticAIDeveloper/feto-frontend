import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../contexts/ThemeContext';
import { authService } from '../../lib/api';

type RootStackParamList = {
  AuthChoose: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: { email: string };
  ForgotPassword: undefined;
  ResetPassword: { email: string };
};

type ForgotPasswordNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ForgotPassword'>;

const ForgotPassword = () => {
  const navigation = useNavigation<ForgotPasswordNavigationProp>();
  const { theme: Theme } = useTheme();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    try {
      if (!email.trim()) {
        Alert.alert('Error', 'Please enter your email address');
        return;
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Alert.alert('Error', 'Please enter a valid email address');
        return;
      }

      setLoading(true);

      const response = await authService.requestPasswordReset({ email: email.trim() });

      Alert.alert('Success', response.message || 'Reset OTP sent to your email!');

      // Navigate to reset password screen with OTP input
      navigation.navigate('ResetPassword', { email: email.trim() });
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message || 'Failed to send reset OTP. Please check your email and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ backgroundColor: Theme.colors.background }}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24 }}
        keyboardShouldPersistTaps="handled">
        <Text className="mb-4 text-2xl font-bold" style={{ color: Theme.colors.text.secondary }}>
          Reset Password
        </Text>

        <Text className="mb-8 text-center" style={{ color: Theme.colors.text.tertiary }}>
          Enter your email address and we&apos;ll send you an OTP to reset your password
        </Text>

        <TextInput
          className="mb-8 w-full rounded-2xl px-4 py-4"
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          editable={!loading}
          placeholderTextColor={Theme.colors.text.tertiary}
          style={{
            backgroundColor: Theme.colors.input,
            borderWidth: 1,
            borderColor: Theme.colors.border,
            color: Theme.colors.text.secondary,
          }}
        />

        <TouchableOpacity
          className="mb-4 w-full rounded-2xl py-5"
          style={{
            backgroundColor: Theme.colors.primary,
            ...Theme.shadows.medium,
            opacity: loading ? 0.7 : 1,
          }}
          onPress={handleResetPassword}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color={Theme.colors.text.primary} />
          ) : (
            <Text
              className="text-center text-xl font-semibold"
              style={{ color: Theme.colors.text.primary }}>
              Send Reset OTP
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.goBack()} disabled={loading}>
          <Text style={{ color: Theme.colors.primary, fontWeight: '600' }}>Back to Sign In</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ForgotPassword;
