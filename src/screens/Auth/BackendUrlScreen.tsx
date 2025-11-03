import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { getBaseUrl, updateBaseUrl, testBackendConnection } from '@/lib/api/config';

interface BackendUrlScreenProps {
  onUrlSet: () => void;
  navigation?: any; // Add navigation prop for go back functionality
}

const BackendUrlScreen: React.FC<BackendUrlScreenProps> = ({ onUrlSet, navigation }) => {
  const { theme: Theme, isDarkMode } = useTheme();
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadCurrentUrl = async () => {
      const currentUrl = await getBaseUrl();
      setUrl(currentUrl);
    };
    loadCurrentUrl();
  }, []);

  const handleSave = async () => {
    if (!url.trim()) {
      Alert.alert('Error', 'Please enter a backend URL');
      return;
    }

    // Basic URL validation
    try {
      new URL(url);
    } catch (error) {
      Alert.alert('Error', 'Please enter a valid URL');
      return;
    }

    setLoading(true);
    try {
      await updateBaseUrl(url.trim());

      // Test the connection to verify the URL works
      const isConnected = await testBackendConnection();
      if (isConnected) {
        console.log('✅ Backend URL updated and connection verified');
        Alert.alert('Success', 'Backend URL saved and connection verified successfully', [
          { text: 'OK', onPress: onUrlSet },
        ]);
      } else {
        console.log('⚠️ Backend URL updated but connection test failed');
        Alert.alert(
          'URL Saved',
          'Backend URL saved successfully, but connection test failed. Please verify the URL is correct.',
          [{ text: 'OK', onPress: onUrlSet }]
        );
      }
    } catch (error) {
      console.error('❌ Failed to save backend URL:', error);
      Alert.alert('Error', 'Failed to save backend URL');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: Theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={styles.content}>
        <Text style={[styles.title, { color: Theme.colors.text.primary }]}>
          Configure Backend URL
        </Text>
        <Text style={[styles.subtitle, { color: Theme.colors.text.secondary }]}>
          Enter the URL of your backend server in the format: http://192.168.1.3:8000/api/v1
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: Theme.colors.panel,
              borderColor: Theme.colors.border,
              color: isDarkMode ? '#ffffff' : '#000000',
            },
          ]}
          value={url}
          onChangeText={setUrl}
          placeholder="http://192.168.1.3:8000/api/v1"
          placeholderTextColor={Theme.colors.text.tertiary}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          returnKeyType="done"
        />

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: Theme.colors.primary },
            loading && styles.buttonDisabled,
          ]}
          onPress={handleSave}
          disabled={loading}>
          <Text style={[styles.buttonText, { color: Theme.colors.background }]}>
            {loading ? 'Saving...' : 'Save URL'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.backButton, { borderColor: Theme.colors.primary }]}
          onPress={() => navigation?.goBack()}>
          <Text style={[styles.backButtonText, { color: Theme.colors.primary }]}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 22,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 24,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  backButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default BackendUrlScreen;
