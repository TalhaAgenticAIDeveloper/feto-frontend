import React from 'react';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/components/AppNavigator';
import { AuthProvider } from './src/contexts/AuthContext';
import { ThemeProvider, useTheme } from './src/contexts/ThemeContext';
import { EmergencyContactsProvider } from './src/contexts/EmergencyContactsContext';

import './global.css';

function AppContent() {
  const { isDarkMode } = useTheme();

  return (
    <>
      <AppNavigator />
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <EmergencyContactsProvider>
          <AppContent />
        </EmergencyContactsProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
