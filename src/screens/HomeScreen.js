import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchEmail = async () => {
      try {
        const storedEmail = await AsyncStorage.getItem('email');
        if (storedEmail) {
          setEmail(storedEmail);
        }
      } catch (error) {
        console.error('Error loading email:', error);
      }
    };

    fetchEmail();
  }, []);

  return (
    <View style={styles.container}>
      <Ionicons name="leaf-outline" size={100} color="#6200EE" style={styles.icon} />
      <Text style={styles.title}>Welcome to HairCure Pro</Text>
      {email ? <Text style={styles.emailText}>Logged in as: {email}</Text> : null}
      <Text style={styles.subtitle}>Your personal hair care assistant.</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Search')}
        accessible={true}
        accessibilityLabel="Explore hair care solutions"
      >
        <Text style={styles.buttonText}>Explore Solutions</Text>
        <Ionicons name="arrow-forward-circle" size={24} color="#fff" style={{ marginLeft: 8 }} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F6FE',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6200EE',
    marginBottom: 10,
  },
  emailText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
    marginBottom: 30,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#6200EE',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 30,
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
