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
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../contexts/ThemeContext';
import { authService } from '../../lib/api';
import { useAuth } from '../../contexts/AuthContext';

type RootStackParamList = {
  AuthChoose: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: { email: string };
};

type OtpNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Otp'>;
type OtpRouteProp = RouteProp<RootStackParamList, 'Otp'>;

const Otp = () => {
  const navigation = useNavigation<OtpNavigationProp>();
  const route = useRoute<OtpRouteProp>();
  const { email } = route.params;
  const { checkAuth } = useAuth();
  const { theme: Theme } = useTheme();

  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async () => {
    try {
      if (otp.length !== 6) {
        Alert.alert('Error', 'Please enter a valid 6-digit OTP');
        return;
      }

      setLoading(true);

      const response = await authService.verifyOtp({
        email,
        otp,
      });

      Alert.alert('Success', response.message || 'Email verified successfully!');

      // If access token is returned, check auth and navigate automatically
      if (response.access_token) {
        await checkAuth();
        // Navigation will happen automatically due to auth state change
      } else {
        // If no token, navigate to login
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    } catch (error: any) {
      Alert.alert('Verification Error', error.message || 'Invalid OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);

      const response = await authService.resendOtp(email);

      Alert.alert('Success', response.message || 'OTP sent successfully!');
      setOtp('');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to resend OTP. Please try again.');
    } finally {
      setResending(false);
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
          Verify Email
        </Text>

        <Text className="mb-2 text-center" style={{ color: Theme.colors.text.tertiary }}>
          Enter the 6-digit code sent to
        </Text>

        <Text
          className="mb-8 text-center font-semibold"
          style={{ color: Theme.colors.text.secondary }}>
          {email}
        </Text>

        <TextInput
          className="mb-8 w-full rounded-2xl px-4 py-6 text-center text-2xl font-semibold"
          placeholder="000000"
          value={otp}
          onChangeText={setOtp}
          keyboardType="numeric"
          maxLength={6}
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
          onPress={handleVerify}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color={Theme.colors.text.primary} />
          ) : (
            <Text
              className="text-center text-xl font-semibold"
              style={{ color: Theme.colors.text.primary }}>
              Verify
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity className="mt-4" onPress={handleResendOtp} disabled={resending}>
          <Text
            className="text-center"
            style={{
              color: resending ? Theme.colors.text.tertiary : Theme.colors.primary,
              fontWeight: '600',
            }}>
            {resending ? 'Resending...' : "Didn't receive code? Resend"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Otp;
