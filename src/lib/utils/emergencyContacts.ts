import AsyncStorage from '@react-native-async-storage/async-storage';

const getStorageKey = (userEmail?: string): string => {
  return userEmail ? `emergency_contacts_${userEmail}` : 'emergency_contacts';
};

export const getEmergencyContacts = async (userEmail?: string) => {
  try {
    const stored = await AsyncStorage.getItem(getStorageKey(userEmail));
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const hasEmergencyContacts = async (userEmail?: string): Promise<boolean> => {
  const contacts = await getEmergencyContacts(userEmail);
  return contacts.length > 0;
};

export const saveEmergencyContacts = async (contacts: any[], userEmail?: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(getStorageKey(userEmail), JSON.stringify(contacts));
  } catch (error) {
    console.error('Error saving emergency contacts:', error);
  }
};

export const clearEmergencyContacts = async (userEmail?: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(getStorageKey(userEmail));
  } catch (error) {
    console.error('Error clearing emergency contacts:', error);
  }
};
