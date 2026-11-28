import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchRandomUser = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://randomuser.me/api');
      const data = await response.json();
      setUser(data.results[0]);
    } catch (error) {
      console.error('Error fetching random user:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomUser();
  }, []);

  return (
    <View style={styles.container}>
      {loading || !user ? (
        <ActivityIndicator size="large" color="#6A5ACD" />
      ) : (
        <View style={styles.card}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Profile', { user })}
          >
            <Image
              source={{ uri: user.picture.large }}
              style={styles.avatar}
            />
          </TouchableOpacity>

          <Text style={styles.name}>
            {user.name.first} {user.name.last}
          </Text>
          <Text style={styles.hint}>Tap photo to view full profile</Text>

          <View style={styles.buttonContainer}>
            <Button
              title="RANDOM USER"
              color="#6A5ACD"
              onPress={fetchRandomUser}
            />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6E6FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#F5F3FF',
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 32,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D0C9F0',
    elevation: 3,
    shadowColor: '#4B3F72',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#9370DB',
    marginBottom: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E234E',
    marginBottom: 4,
    textAlign: 'center',
  },
  hint: {
    fontSize: 12,
    color: '#6B5E8C',
    marginBottom: 18,
  },
  buttonContainer: {
    minWidth: 160,
    borderRadius: 6,
    overflow: 'hidden',
  },
});