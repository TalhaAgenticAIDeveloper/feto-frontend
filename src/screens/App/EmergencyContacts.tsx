import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { useAuth } from '../../contexts/AuthContext';
import { useEmergencyContacts } from '../../contexts/EmergencyContactsContext';

export default function EmergencyContactsScreen() {
  const { theme: Theme } = useTheme();
  const { user } = useAuth();
  const { contacts, addContact, deleteContact, loading } = useEmergencyContacts();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleAddContact = async () => {
    if (!name || !phone) return;
    try {
      await addContact({ name, phone });
      setName('');
      setPhone('');
    } catch (error) {
      Alert.alert('Error', 'Failed to add contact');
    }
  };

  const handleDeleteContact = async (index: number) => {
    try {
      await deleteContact(index);
    } catch (error) {
      Alert.alert('Error', 'Failed to delete contact');
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: Theme.colors.background, padding: 20 }}>
      <Text
        style={{
          fontSize: 24,
          fontWeight: 'bold',
          marginBottom: 16,
          color: Theme.colors.text.secondary,
          textAlign: 'center',
        }}>
        Emergency Contacts
      </Text>

      {/* Add Contact Panel */}
      <View
        style={{
          backgroundColor: Theme.colors.input,
          borderRadius: 24,
          padding: 20,
          marginBottom: 24,
          ...Theme.shadows.medium,
        }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: Theme.colors.text.secondary,
            marginBottom: 12,
          }}>
          Add New Contact
        </Text>
        <TextInput
          placeholder="Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor={Theme.colors.text.tertiary}
          style={{
            backgroundColor: Theme.colors.background,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: Theme.colors.border,
            padding: 12,
            marginBottom: 10,
            fontSize: 16,
            color: Theme.colors.text.secondary,
          }}
        />
        <TextInput
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholderTextColor={Theme.colors.text.tertiary}
          style={{
            backgroundColor: Theme.colors.background,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: Theme.colors.border,
            padding: 12,
            marginBottom: 16,
            fontSize: 16,
            color: Theme.colors.text.secondary,
          }}
        />
        <TouchableOpacity
          style={{
            backgroundColor: Theme.colors.primary,
            borderRadius: 16,
            paddingVertical: 14,
            alignItems: 'center',
            ...Theme.shadows.medium,
          }}
          onPress={handleAddContact}>
          <Text style={{ color: Theme.colors.text.primary, fontWeight: 'bold', fontSize: 16 }}>
            Add Contact
          </Text>
        </TouchableOpacity>
      </View>

      {/* Contacts List Panel */}
      <View
        style={{
          backgroundColor: Theme.colors.input,
          borderRadius: 24,
          padding: 20,
          flex: 1,
          ...Theme.shadows.medium,
        }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: Theme.colors.text.secondary,
            marginBottom: 12,
          }}>
          Saved Contacts
        </Text>
        {contacts.length === 0 ? (
          <Text
            style={{
              color: Theme.colors.text.tertiary,
              fontSize: 15,
              textAlign: 'center',
              marginTop: 24,
            }}>
            No emergency contacts added yet.
          </Text>
        ) : (
          <FlatList
            data={contacts}
            keyExtractor={(_, i) => i.toString()}
            renderItem={({ item, index }) => (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: Theme.colors.background,
                  borderRadius: 16,
                  padding: 14,
                  marginBottom: 12,
                  ...Theme.shadows.small,
                }}>
                <View style={{ flex: 1 }}>
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: 'bold',
                      color: Theme.colors.text.secondary,
                    }}>
                    {item.name}
                  </Text>
                  <Text style={{ fontSize: 15, color: Theme.colors.text.tertiary, marginTop: 2 }}>
                    {item.phone}
                  </Text>
                </View>
                <TouchableOpacity
                  style={{ marginLeft: 12, padding: 8 }}
                  onPress={() => handleDeleteContact(index)}>
                  <Text style={{ color: '#EF4444', fontWeight: 'bold', fontSize: 15 }}>Delete</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}
