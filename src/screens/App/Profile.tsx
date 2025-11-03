import { View, Text, TouchableOpacity, Alert, ScrollView, Switch } from 'react-native';
import React from 'react';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { refreshApiClient } from '../../lib/api/config';

const Profile = () => {
  const { logout, user } = useAuth();
  const { theme: Theme, isDarkMode, toggleTheme } = useTheme();
  const navigation = useNavigation<any>();

  // Refresh API client when returning to Profile screen (in case backend URL was changed)
  useFocusEffect(
    React.useCallback(() => {
      refreshApiClient();
    }, [])
  );

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
          } catch (error) {
            console.error('Logout error:', error);
            Alert.alert('Error', 'Failed to logout. Please try again.');
          }
        },
      },
    ]);
  };

  return (
    <ScrollView className="flex-1 px-6 pt-12" style={{ backgroundColor: Theme.colors.background }}>
      <Text
        className="mb-8 text-center text-2xl font-bold"
        style={{ color: Theme.colors.text.secondary }}>
        Profile
      </Text>

      {/* User Info Section */}
      <View
        className="mb-6 rounded-2xl p-6"
        style={{
          backgroundColor: Theme.colors.input,
          borderWidth: 1,
          borderColor: Theme.colors.border,
          ...Theme.shadows.small,
        }}>
        <Text className="mb-2 text-sm" style={{ color: Theme.colors.text.tertiary }}>
          Email
        </Text>
        <Text className="text-lg font-semibold" style={{ color: Theme.colors.text.secondary }}>
          {user?.email || 'Not available'}
        </Text>
      </View>

      {/* Settings Section */}
      <View
        className="mb-6 rounded-2xl"
        style={{
          backgroundColor: Theme.colors.input,
          borderWidth: 1,
          borderColor: Theme.colors.border,
          ...Theme.shadows.small,
        }}>
        {/* Dark Mode Toggle */}
        <View
          className="flex-row items-center justify-between p-6"
          style={{ borderBottomWidth: 1, borderBottomColor: Theme.colors.border }}>
          <View className="flex-1">
            <Text className="text-base font-medium" style={{ color: Theme.colors.text.secondary }}>
              Dark Mode
            </Text>
            <Text className="mt-1 text-sm" style={{ color: Theme.colors.text.tertiary }}>
              {isDarkMode ? 'Enabled' : 'Disabled'}
            </Text>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleTheme}
            trackColor={{ false: Theme.colors.border, true: Theme.colors.primary }}
            thumbColor={isDarkMode ? Theme.colors.primary : '#f4f3f4'}
          />
        </View>

        <TouchableOpacity
          className="p-6"
          style={{ borderBottomWidth: 1, borderBottomColor: Theme.colors.border }}
          onPress={() => navigation.navigate('EmergencyContacts')}>
          <Text className="text-base font-medium" style={{ color: Theme.colors.text.secondary }}>
            Emergency Contacts
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="p-6"
          style={{ borderBottomWidth: 1, borderBottomColor: Theme.colors.border }}
          onPress={() => {
            Alert.alert(
              'Change Backend URL',
              'This will take you to the backend URL configuration screen.',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Continue',
                  onPress: () => {
                    navigation.navigate('BackendUrl');
                  },
                },
              ]
            );
          }}>
          <Text className="text-base font-medium" style={{ color: Theme.colors.text.secondary }}>
            Change Backend URL
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="p-6"
          onPress={() => Alert.alert('Coming Soon', 'Account settings coming soon!')}>
          <Text className="text-base font-medium" style={{ color: Theme.colors.text.secondary }}>
            Account Settings
          </Text>
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View
        className="mb-6 rounded-2xl p-6"
        style={{
          backgroundColor: Theme.colors.input,
          borderWidth: 1,
          borderColor: Theme.colors.border,
          ...Theme.shadows.small,
        }}>
        <Text className="mb-2 text-sm" style={{ color: Theme.colors.text.tertiary }}>
          App Version
        </Text>
        <Text className="text-base" style={{ color: Theme.colors.text.secondary }}>
          FetoTrack v1.0.0
        </Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        className="mb-8 w-full rounded-2xl py-5"
        style={{
          backgroundColor: '#ff4444',
          ...Theme.shadows.medium,
        }}
        onPress={handleLogout}>
        <Text className="text-center text-xl font-semibold" style={{ color: '#ffffff' }}>
          Logout
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default Profile;
