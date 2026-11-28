import React from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function Product({ route }) {
  const { title, rating, description, key } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{title}</Text>
      <Text style={styles.text}>{rating}</Text>
      <Text style={styles.text}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'lavender',
    padding: 20,
  },
  text: {
    fontSize: 16,
    color: '#222222',
    marginBottom: 4,
  },
});