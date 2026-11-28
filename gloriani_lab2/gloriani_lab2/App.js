import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Profile</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>Rose Jean T. Gloriani</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Age:</Text>
        <Text style={styles.value}>21</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Course/Year/Section:</Text>
        <Text style={styles.value}>BS Computer Science, 3rd Year, Section 5</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>About Me:</Text>
        <Text style={styles.value}>
          Passionate about software engineering, mobile computer vision, and UI
          design. I enjoy problem-solving and building user-centered
          applications.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Achievements:</Text>
        <Text style={styles.value}>- VP for Records and Documentation, CSSO</Text>
        <Text style={styles.value}>- Dean&apos;s Lister</Text>
        <Text style={styles.value}>- Mobile &amp; Graphics Application Developer</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Skills:</Text>
        <Text style={styles.value}>- JavaScript &amp; React Native</Text>
        <Text style={styles.value}>- Graphic Design &amp; 3D Modeling</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    paddingTop: 48,
    paddingHorizontal: 24,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
    textAlign: 'center',
    marginBottom: 22,
  },
  section: {
    marginBottom: 14,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 4,
  },
  value: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
});