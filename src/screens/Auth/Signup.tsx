import {
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  View,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useTheme } from '../../contexts/ThemeContext';
import { authService } from '../../lib/api';

type RootStackParamList = {
  AuthChoose: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: { email: string };
};

type SignupNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Signup'>;

const Signup = () => {
  const navigation = useNavigation<SignupNavigationProp>();
  const { theme: Theme } = useTheme();
  const [name, setName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [date, setDate] = useState(new Date(2000, 0, 1)); // Default to Jan 1, 2000
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Format date to YYYY-MM-DD
  const formatDate = (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Format date for display
  const formatDateDisplay = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const onDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const handleSignup = async () => {
    try {
      // Validation
      if (!name.trim() || !fatherName.trim() || !email.trim() || !password.trim()) {
        Alert.alert('Error', 'Please fill in all required fields');
        return;
      }

      if (password.length < 6) {
        Alert.alert('Error', 'Password must be at least 6 characters');
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert('Error', 'Passwords do not match');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Alert.alert('Error', 'Please enter a valid email address');
        return;
      }

      setLoading(true);

      const formattedDate = formatDate(date);

      const response = await authService.signup({
        name: name.trim(),
        father_name: fatherName.trim(),
        email: email.trim().toLowerCase(),
        password,
        date_of_birth: formattedDate,
      });

      Alert.alert('Success', response.message || 'Account created! Please verify your email.');
      navigation.navigate('Otp', { email: email.trim().toLowerCase() });
    } catch (error: any) {
      let errorMessage = 'Signup failed. Please try again.';

      if (error.status === 422 && Array.isArray(error.detail)) {
        errorMessage = error.detail.map((e: any) => e.msg).join('\n');
      } else if (error.message) {
        errorMessage = error.message;
      }

      Alert.alert('Signup Error', errorMessage);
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
        className="flex-1 px-6 pt-12"
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        keyboardShouldPersistTaps="handled">
        <Text
          className="mb-8 text-center text-2xl font-bold"
          style={{ color: Theme.colors.text.secondary }}>
          Create Account
        </Text>

        <View className="mb-6 w-full">
          <TextInput
            className="mb-4 w-full rounded-2xl px-4 py-4"
            placeholder="Full Name *"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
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
            placeholder="Father's Name *"
            value={fatherName}
            onChangeText={setFatherName}
            autoCapitalize="words"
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
            className="mb-4 w-full rounded-2xl px-4 py-4"
            onPress={() => !loading && setShowDatePicker(true)}
            disabled={loading}
            style={{
              backgroundColor: Theme.colors.input,
              borderWidth: 1,
              borderColor: Theme.colors.border,
            }}>
            <Text
              style={{
                color: Theme.colors.text.secondary,
                fontSize: 16,
              }}>
              {formatDateDisplay(date)}
            </Text>
          </TouchableOpacity>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display="default"
              onChange={onDateChange}
              maximumDate={new Date()}
            />
          )}
          <TextInput
            className="mb-4 w-full rounded-2xl px-4 py-4"
            placeholder="Email *"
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
            placeholder="Password *"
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
          <TextInput
            className="mb-4 w-full rounded-2xl px-4 py-4"
            placeholder="Confirm Password *"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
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
          className="mb-8 w-full rounded-2xl py-5"
          style={{
            backgroundColor: Theme.colors.primary,
            ...Theme.shadows.medium,
            opacity: loading ? 0.7 : 1,
          }}
          onPress={handleSignup}
          disabled={loading}>
          {loading ? (
            <ActivityIndicator color={Theme.colors.text.primary} />
          ) : (
            <Text
              className="text-center text-xl font-semibold"
              style={{ color: Theme.colors.text.primary }}>
              Create Account
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={{ color: Theme.colors.text.tertiary }}>
            Already have an account?{' '}
            <Text style={{ color: Theme.colors.primary, fontWeight: '600' }}>Sign In</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default Signup;
