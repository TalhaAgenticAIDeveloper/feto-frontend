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
import { useAuth } from '../../contexts/AuthContext';

type RootStackParamList = {
  AuthChoose: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: { email: string };
  ForgotPassword: undefined;
};

type LoginNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;

const Login = () => {
  const navigation = useNavigation<LoginNavigationProp>();
  const { login } = useAuth();
  const { theme: Theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      if (!email.trim() || !password.trim()) {
        Alert.alert('Error', 'Please enter both email and password');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Alert.alert('Error', 'Please enter a valid email address');
        return;
      }

      setLoading(true);

      await login(email.trim().toLowerCase(), password);

      // Navigation will happen automatically due to auth state change
      Alert.alert('Success', 'Login successful!');
    } catch (error: any) {
      let errorMessage = 'Login failed. Please try again.';

      if (error.status === 401) {
        errorMessage = 'Invalid email or password';
      } else if (error.status === 403) {
        errorMessage = 'Please verify your email before logging in';
        Alert.alert(
          'Email Not Verified',
          'Your email is not verified. Would you like to verify now?',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Verify',
              onPress: () => navigation.navigate('Otp', { email: email.trim().toLowerCase() }),
            },
          ]
        );
        return;
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert('Login Error', errorMessage);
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
        <Text className="mb-8 text-2xl font-bold" style={{ color: Theme.colors.text.secondary }}>
          Sign In
        </Text>

        <View className="mb-6 w-full">
          <TextInput
            className="mb-4 w-full rounded-2xl px-4 py-4"
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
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
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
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
        </View>

        <TouchableOpacity
          className="mb-4 w-full rounded-2xl py-5"
          style={{
            backgroundColor: Theme.colors.primary,
            ...Theme.shadows.medium,
            opacity: loading ? 0.7 : 1,
          }}
          onPress={handleLogin}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color={Theme.colors.text.primary} />
          ) : (
            <Text
              className="text-center text-xl font-semibold"
              style={{ color: Theme.colors.text.primary }}>
              Sign In
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity className="mb-4" onPress={() => navigation.navigate('ForgotPassword')}>
          <Text className="text-center" style={{ color: Theme.colors.primary }}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
          <Text style={{ color: Theme.colors.text.tertiary }}>
            Don&apos;t have an account?{' '}
            <Text style={{ color: Theme.colors.primary, fontWeight: '600' }}>Sign Up</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Login;
