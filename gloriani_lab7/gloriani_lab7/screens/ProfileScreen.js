import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ route }) {
  const { user } = route.params;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.headerCard}>
        <Image source={{ uri: user.picture.large }} style={styles.avatar} />
        <Text style={styles.fullName}>
          {user.name.title} {user.name.first} {user.name.last}
        </Text>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person" size={17} color="#6A5ACD" />
          <Text style={styles.sectionTitle}>About</Text>
        </View>
        <View style={styles.divider} />
        <Text style={styles.detailText}>
          <Text style={styles.label}>Age: </Text>
          {user.dob.age}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Birthday: </Text>
          {user.dob.date}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Gender: </Text>
          {user.gender}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Address: </Text>
          {user.location.street.number} {user.location.street.name},{' '}
          {user.location.city}, {user.location.country}
        </Text>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="mail" size={17} color="#6A5ACD" />
          <Text style={styles.sectionTitle}>Contact</Text>
        </View>
        <View style={styles.divider} />
        <Text style={styles.detailText}>
          <Text style={styles.label}>Email: </Text>
          {user.email}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Phone: </Text>
          {user.phone}
        </Text>
      </View>

      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="ellipsis-horizontal" size={17} color="#6A5ACD" />
          <Text style={styles.sectionTitle}>Other</Text>
        </View>
        <View style={styles.divider} />
        <Text style={styles.detailText}>
          <Text style={styles.label}>Date registered: </Text>
          {user.registered.date}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Username: </Text>
          {user.login.username}
        </Text>
        <Text style={styles.detailText}>
          <Text style={styles.label}>Nationality: </Text>
          {user.nat}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    minHeight: 0,
    backgroundColor: '#E6E6FA',
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 28,
  },
  headerCard: {
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 12,
    borderWidth: 3,
    borderColor: '#9370DB',
    marginBottom: 8,
  },
  fullName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E234E',
    textAlign: 'center',
  },
  sectionCard: {
    backgroundColor: '#F5F3FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D0C9F0',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#5B4B8A',
    marginLeft: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#D8D1F5',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 13.5,
    lineHeight: 19,
    color: '#2E234E',
    marginBottom: 3,
  },
  label: {
    fontWeight: 'bold',
    color: '#4A3B73',
  },
});