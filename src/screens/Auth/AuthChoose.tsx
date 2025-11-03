import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '../../contexts/ThemeContext';

type RootStackParamList = {
  AuthChoose: undefined;
  Login: undefined;
  Signup: undefined;
  Otp: undefined;
  BackendUrl: undefined;
};

type AuthChooseNavigationProp = NativeStackNavigationProp<RootStackParamList, 'AuthChoose'>;

const AuthChoose = () => {
  const navigation = useNavigation<AuthChooseNavigationProp>();
  const { theme: Theme, isDarkMode } = useTheme();

  return (
    <View
      className="flex-1 items-center justify-center px-6"
      style={{ backgroundColor: Theme.colors.background }}>
      {/* Logo/Brand */}
      <View className="mb-20">
        <Image
          source={require('../../../assets/fetotrack.png')}
          className="h-40 w-40 self-center"
          style={{
            tintColor: isDarkMode ? '#ffffff' : undefined,
          }}
        />
        <Text
          className="max-w-sm text-center text-lg"
          style={{ color: Theme.colors.text.tertiary }}>
          Secure • Fast • Reliable Authentication
        </Text>
      </View>

      {/* Main Actions */}
      <View className="w-full space-y-5">
        <TouchableOpacity
          className="w-full rounded-2xl py-5"
          style={{
            backgroundColor: Theme.colors.primary,
            ...Theme.shadows.medium,
          }}
          onPress={() => navigation.navigate('Login')}>
          <Text
            className="text-center text-xl font-semibold"
            style={{ color: Theme.colors.text.primary }}>
            Sign In
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="mt-4 w-full rounded-2xl py-5"
          style={{
            backgroundColor: Theme.colors.input,
            borderWidth: 1,
            borderColor: Theme.colors.border,
            ...Theme.shadows.small,
          }}
          onPress={() => navigation.navigate('Signup')}>
          <Text
            className="text-center text-xl font-semibold"
            style={{ color: Theme.colors.text.secondary }}>
            Create Account
          </Text>
        </TouchableOpacity>
      </View>

      {/* Backend URL Configuration */}
      <TouchableOpacity
        className="mt-8"
        onPress={() => {
          navigation.navigate('BackendUrl');
        }}>
        <Text
          className="text-center text-sm underline"
          style={{ color: Theme.colors.text.tertiary }}>
          Configure Backend URL
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AuthChoose;
