import React, { useEffect, useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Modal, TextInput
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ onLogout }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [newAge, setNewAge] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = await AsyncStorage.getItem('access_token');

        if (!token) {
          Alert.alert('Not logged in');
          onLogout();
          return;
        }

        const response = await fetch('http://192.168.0.101:5000/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          if (response.status === 401) {
            Alert.alert('Session expired. Please login again.');
            await AsyncStorage.removeItem('access_token');
            await AsyncStorage.removeItem('email');
            onLogout();
          } else {
            throw new Error('Failed to load profile');
          }
          return;
        }

        const data = await response.json();
        setProfile(data);
      } catch (error) {
        Alert.alert('Error', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [onLogout]);

  const logout = async () => {
    await AsyncStorage.removeItem('access_token');
    await AsyncStorage.removeItem('email');
    onLogout();
  };

  const updateAge = async () => {
    try {
      const token = await AsyncStorage.getItem('access_token');
      const response = await fetch('http://192.168.0.101:5000/update-profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ age: newAge }),
      });

      if (!response.ok) throw new Error('Failed to update profile');

      const updated = await response.json();
      setProfile(updated);
      setModalVisible(false);
      setNewAge('');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 18, color: '#333' }}>No profile data found.</Text>
        <TouchableOpacity style={styles.button} onPress={logout}>
          <Text style={styles.buttonText}>Go to Login</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>👤</Text>
      <Text style={styles.title}>My Profile</Text>

      <Text style={styles.label}>Username:</Text>
      <Text style={styles.value}>{profile.username}</Text>

      <Text style={styles.label}>Hair Type:</Text>
      <Text style={styles.value}>{profile.hair_type}</Text>

      <Text style={styles.label}>Age:</Text>
      <Text style={styles.value}>{profile.age || 'Not set'}</Text>

      <TouchableOpacity style={styles.editButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.editButtonText}>Edit Age</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={logout}
        accessibilityLabel="Logout button"
      >
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>

      {/* Modal to edit age */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalView}>
          <Text style={styles.modalText}>Enter your age:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={newAge}
            onChangeText={setNewAge}
          />
          <TouchableOpacity style={styles.modalButton} onPress={updateAge}>
            <Text style={styles.modalButtonText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setModalVisible(false)}>
            <Text style={{ marginTop: 10, color: '#888' }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f5ff', padding: 30, justifyContent: 'center' },
  title: { fontSize: 28, fontWeight: '700', color: '#6200EE', marginBottom: 20, textAlign: 'center' },
  icon: { fontSize: 40, textAlign: 'center', marginBottom: 10 },
  label: { fontSize: 18, fontWeight: '600', color: '#333', marginTop: 10 },
  value: { fontSize: 16, color: '#555', marginBottom: 10 },
  logoutButton: {
    marginTop: 30,
    backgroundColor: '#d32f2f',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 18,
  },
  editButton: {
    marginTop: 20,
    backgroundColor: '#03a9f4',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#6200EE',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  modalView: {
    margin: 30,
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    elevation: 10,
    marginTop: '50%',
  },
  modalText: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  input: {
    width: 100,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 16,
    borderRadius: 10,
    textAlign: 'center',
  },
  modalButton: {
    marginTop: 20,
    backgroundColor: '#6200EE',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  modalButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
