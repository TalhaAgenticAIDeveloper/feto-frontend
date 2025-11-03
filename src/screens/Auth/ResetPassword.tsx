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

type RootStackParamList = {
  AuthChoose: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: { email: string };
  ForgotPassword: undefined;
  ResetPassword: { email: string };
};

type ResetPasswordNavigationProp = NativeStackNavigationProp<RootStackParamList, 'ResetPassword'>;
type ResetPasswordRouteProp = RouteProp<RootStackParamList, 'ResetPassword'>;

const ResetPassword = () => {
  const navigation = useNavigation<ResetPasswordNavigationProp>();
  const route = useRoute<ResetPasswordRouteProp>();
  const { email } = route.params;
  const { theme: Theme } = useTheme();

  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleResetPassword = async () => {
    try {
      if (otp.length !== 6) {
        Alert.alert('Error', 'Please enter a valid 6-digit OTP');
        return;
      }

      if (!newPassword.trim()) {
        Alert.alert('Error', 'Please enter a new password');
        return;
      }

      if (newPassword.length < 8) {
        Alert.alert('Error', 'Password must be at least 8 characters long');
        return;
      }

      if (newPassword !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }

      setLoading(true);

      const response = await authService.resetPassword({
        email,
        otp,
        new_password: newPassword,
      });

      Alert.alert('Success', response.message || 'Password reset successfully!', [
        {
          text: 'OK',
          onPress: () => {
            // Navigate to login after successful reset
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]);
    } catch (error: any) {
      Alert.alert(
        'Reset Error',
        error.message || 'Invalid OTP or failed to reset password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);

      const response = await authService.requestPasswordReset({ email });

      Alert.alert('Success', response.message || 'Reset OTP sent successfully!');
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
          Reset Password
        </Text>

        <Text className="mb-2 text-center" style={{ color: Theme.colors.text.tertiary }}>
          Enter the 6-digit OTP sent to
        </Text>

        <Text
          className="mb-6 text-center font-semibold"
          style={{ color: Theme.colors.text.secondary }}>
          {email}
        </Text>

        <TextInput
          className="mb-4 w-full rounded-2xl px-4 py-6 text-center text-2xl font-semibold"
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

        <TextInput
          className="mb-4 w-full rounded-2xl px-4 py-4"
          placeholder="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry
          editable={!loading}
          placeholderTextColor={Theme.colors.text.tertiary}
          style={{
            backgroundColor: Theme.colors.input,
            borderWidth: 1,
            borderColor: Theme.colors.border,
            color: Theme.colors.text.secondary,
          }}
        />

        <TextInput
          className="mb-8 w-full rounded-2xl px-4 py-4"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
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
              Reset Password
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

        <TouchableOpacity className="mt-6" onPress={() => navigation.goBack()} disabled={loading}>
          <Text
            className="text-center"
            style={{ color: Theme.colors.text.tertiary, fontWeight: '600' }}>
            Back
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default ResetPassword;
