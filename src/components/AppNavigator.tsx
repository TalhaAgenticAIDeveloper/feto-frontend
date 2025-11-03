import React, { useState, useEffect } from 'react';
import { View, ActivityIndicator, Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import Home from '@/screens/App/Home';
import History from '@/screens/App/History';
import AuthChoose from '@/screens/Auth/AuthChoose';
import Login from '@/screens/Auth/Login';
import Signup from '@/screens/Auth/Signup';
import Otp from '@/screens/Auth/Otp';
import ForgotPassoword from '@/screens/Auth/ForgotPassoword';
import ResetPassword from '@/screens/Auth/ResetPassword';
import EmergencyContactPrompt from '@/screens/Auth/EmergencyContactPrompt';
import BackendUrlScreen from '@/screens/Auth/BackendUrlScreen';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import Profile from '@/screens/App/Profile';
import EmergencyContactsScreen from '@/screens/App/EmergencyContacts';
import { getBaseUrl } from '@/lib/api/config';

const MainStack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const AppTabs = () => {
  const { theme: Theme } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Theme.colors.primary,
        tabBarInactiveTintColor: Theme.colors.text.tertiary,
        tabBarStyle: {
          backgroundColor: Theme.colors.panel,
          borderTopWidth: 1,
          borderTopColor: Theme.colors.border,
          elevation: 12,
          shadowColor: '#000',
          shadowOffset: {
            width: 0,
            height: -6,
          },
          shadowOpacity: 0.15,
          shadowRadius: 12,
          height: Platform.OS === 'ios' ? 88 : 65,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          paddingTop: 10,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: -4,
        },
        tabBarIconStyle: {
          marginTop: 2,
        },
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: focused ? Theme.colors.primary + '15' : 'transparent',
              }}>
              <Ionicons name={focused ? 'home' : 'home-outline'} size={size} color={color} />
            </View>
          ),
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="History"
        component={History}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: focused ? Theme.colors.primary + '15' : 'transparent',
              }}>
              <Ionicons
                name={focused ? 'bar-chart' : 'bar-chart-outline'}
                size={size}
                color={color}
              />
            </View>
          ),
          tabBarLabel: 'History',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                width: 50,
                height: 50,
                borderRadius: 25,
                backgroundColor: focused ? Theme.colors.primary + '15' : 'transparent',
              }}>
              <Ionicons name={focused ? 'person' : 'person-outline'} size={size} color={color} />
            </View>
          ),
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

const AuthStack = ({ handleUrlSet }: { handleUrlSet: () => void }) => (
  <Stack.Navigator initialRouteName="AuthChoose" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="AuthChoose" component={AuthChoose} />
    <Stack.Screen name="Login" component={Login} />
    <Stack.Screen name="Signup" component={Signup} />
    <Stack.Screen name="Otp" component={Otp} />
    <Stack.Screen name="ForgotPassword" component={ForgotPassoword} />
    <Stack.Screen name="ResetPassword" component={ResetPassword} />
    <Stack.Screen name="BackendUrl">
      {(props) => <BackendUrlScreen {...props} onUrlSet={handleUrlSet} />}
    </Stack.Screen>
  </Stack.Navigator>
);

const AppNavigator = () => {
  const { isAuthenticated, isLoading, hasEmergencyContact } = useAuth();
  const { theme: Theme, isDarkMode } = useTheme();
  const [baseUrlSet, setBaseUrlSet] = useState<boolean | null>(null);

  const handleUrlSet = () => {
    setBaseUrlSet(true);
  };

  useEffect(() => {
    const checkBaseUrl = async () => {
      const url = await getBaseUrl();
      setBaseUrlSet(!!url);
    };
    checkBaseUrl();
  }, []);

  // NavigationContainer theme
  const navigationTheme = {
    dark: isDarkMode,
    colors: {
      primary: Theme.colors.primary,
      background: Theme.colors.background,
      card: Theme.colors.panel,
      text: Theme.colors.text.secondary,
      border: Theme.colors.border,
      notification: Theme.colors.primary,
    },
    fonts: {
      regular: {
        fontFamily: 'System',
        fontWeight: '400' as '400',
      },
      medium: {
        fontFamily: 'System',
        fontWeight: '500' as '500',
      },
      bold: {
        fontFamily: 'System',
        fontWeight: '700' as '700',
      },
      heavy: {
        fontFamily: 'System',
        fontWeight: '900' as '900',
      },
    },
  };

  // Show loading screen while checking authentication or base URL
  if (isLoading || baseUrlSet === null) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: Theme.colors.background,
        }}>
        <ActivityIndicator size="large" color={Theme.colors.primary} />
      </View>
    );
  }

  // Show backend URL setup if not configured
  if (!baseUrlSet) {
    return (
      <NavigationContainer theme={navigationTheme}>
        <MainStack.Navigator screenOptions={{ headerShown: false }}>
          <MainStack.Screen name="BackendUrl">
            {(props) => <BackendUrlScreen {...props} onUrlSet={handleUrlSet} />}
          </MainStack.Screen>
        </MainStack.Navigator>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {isAuthenticated ? (
        hasEmergencyContact ? (
          <MainStack.Navigator screenOptions={{ headerShown: false }}>
            <MainStack.Screen name="Tabs" component={AppTabs} />
            <MainStack.Screen name="EmergencyContacts" component={EmergencyContactsScreen} />
            <MainStack.Screen name="BackendUrl">
              {(props) => <BackendUrlScreen {...props} onUrlSet={handleUrlSet} />}
            </MainStack.Screen>
          </MainStack.Navigator>
        ) : (
          <MainStack.Navigator screenOptions={{ headerShown: false }}>
            <MainStack.Screen name="EmergencyContactPrompt" component={EmergencyContactPrompt} />
            <MainStack.Screen name="Tabs" component={AppTabs} />
            <MainStack.Screen name="EmergencyContacts" component={EmergencyContactsScreen} />
            <MainStack.Screen name="BackendUrl">
              {(props) => <BackendUrlScreen {...props} onUrlSet={handleUrlSet} />}
            </MainStack.Screen>
          </MainStack.Navigator>
        )
      ) : (
        <AuthStack handleUrlSet={handleUrlSet} />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
