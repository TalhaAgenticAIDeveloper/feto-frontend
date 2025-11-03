import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { getEmergencyContacts, saveEmergencyContacts } from '../lib/utils/emergencyContacts';

interface EmergencyContact {
  name: string;
  phone: string;
}

interface EmergencyContactsContextType {
  contacts: EmergencyContact[];
  loading: boolean;
  loadContacts: () => Promise<void>;
  saveContacts: (contacts: EmergencyContact[]) => Promise<void>;
  addContact: (contact: EmergencyContact) => Promise<void>;
  deleteContact: (index: number) => Promise<void>;
}

const EmergencyContactsContext = createContext<EmergencyContactsContextType | undefined>(undefined);

export const useEmergencyContacts = () => {
  const context = useContext(EmergencyContactsContext);
  if (!context) {
    throw new Error('useEmergencyContacts must be used within an EmergencyContactsProvider');
  }
  return context;
};

interface EmergencyContactsProviderProps {
  children: ReactNode;
}

export const EmergencyContactsProvider: React.FC<EmergencyContactsProviderProps> = ({
  children,
}) => {
  const { user } = useAuth();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [loading, setLoading] = useState(false);

  const loadContacts = async () => {
    if (!user?.email) return;

    setLoading(true);
    try {
      const stored = await getEmergencyContacts(user.email);
      setContacts(stored);
    } catch (error) {
      console.error('Failed to load emergency contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const saveContacts = async (newContacts: EmergencyContact[]) => {
    if (!user?.email) return;

    setLoading(true);
    try {
      await saveEmergencyContacts(newContacts, user.email);
      setContacts(newContacts);
    } catch (error) {
      console.error('Failed to save emergency contacts:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const addContact = async (contact: EmergencyContact) => {
    const newContacts = [...contacts, contact];
    await saveContacts(newContacts);
  };

  const deleteContact = async (index: number) => {
    const newContacts = contacts.filter((_, i) => i !== index);
    await saveContacts(newContacts);
  };

  useEffect(() => {
    loadContacts();
  }, [user?.email]);

  const value: EmergencyContactsContextType = {
    contacts,
    loading,
    loadContacts,
    saveContacts,
    addContact,
    deleteContact,
  };

  return (
    <EmergencyContactsContext.Provider value={value}>{children}</EmergencyContactsContext.Provider>
  );
};
