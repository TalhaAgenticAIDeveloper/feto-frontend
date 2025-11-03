import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';
import { authService } from '../lib/api';
import { apiHelpers } from '../lib/api/config';
import { hasEmergencyContacts, clearEmergencyContacts } from '../lib/utils/emergencyContacts';

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: any | null;
  hasEmergencyContact: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  checkEmergencyContacts: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any | null>(null);
  const [hasEmergencyContact, setHasEmergencyContact] = useState(false);

  const checkEmergencyContacts = async () => {
    try {
      const userEmail = user?.email;
      const hasContacts = await hasEmergencyContacts(userEmail);
      setHasEmergencyContact(hasContacts);
    } catch (error) {
      console.error('Error checking emergency contacts:', error);
      setHasEmergencyContact(false);
    }
  };

  const checkAuth = async () => {
    try {
      setIsLoading(true);
      const authenticated = await authService.isAuthenticated();
      setIsAuthenticated(authenticated);

      if (authenticated) {
        const userData = await authService.getCurrentUser();
        setUser(userData);
        // Check emergency contacts for authenticated users
        await checkEmergencyContacts();
      } else {
        setUser(null);
        setHasEmergencyContact(false);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setIsAuthenticated(false);
      setUser(null);
      setHasEmergencyContact(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const response = await authService.login({ email, password });

    // Store user data with the token
    await apiHelpers.saveUserData({
      email,
      token_type: response.token_type,
    });

    setIsAuthenticated(true);
    setUser({ email, token_type: response.token_type });

    // Check emergency contacts after login
    await checkEmergencyContacts();
  };

  const logout = async () => {
    // Clear emergency contacts for the current user before logging out
    if (user?.email) {
      await clearEmergencyContacts(user.email);
    }
    await authService.logout();
    setIsAuthenticated(false);
    setUser(null);
    setHasEmergencyContact(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        user,
        hasEmergencyContact,
        login,
        logout,
        checkAuth,
        checkEmergencyContacts,
      }}>
      {children}
    </AuthContext.Provider>
  );
};
