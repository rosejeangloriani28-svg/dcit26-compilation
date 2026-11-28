import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';

export default function Home({ navigation }) {
  const [products] = useState([
    {
      title: 'Android',
      rating: '5/5',
      description: 'A good device',
      key: '1',
    },
    {
      title: 'Web',
      rating: '5/5',
      description: 'Accessible both on ios and android',
      key: '2',
    },
    {
      title: 'IOS',
      rating: '5/5',
      description: 'With Good Cam',
      key: '3',
    },
  ]);

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.key}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemBox}
            onPress={() => navigation.navigate('Product', item)}
          >
            <Text style={styles.itemText}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'lavender',
    padding: 16,
  },
  itemBox: {
    borderWidth: 1,
    borderColor: '#7a7a8c',
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 10,
    borderRadius: 4,
  },
  itemText: {
    fontSize: 16,
    color: '#222222',
  },
});