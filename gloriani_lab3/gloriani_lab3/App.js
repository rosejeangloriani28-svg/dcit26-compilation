import React, { useState } from 'react';
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

export default function App() {
  const [enteredItem, setEnteredItem] = useState('');
  const [itemList, setItemList] = useState([]);

  const addItemHandler = () => {
    if (enteredItem.trim().length === 0) {
      return;
    }

    setItemList((currentItems) => [
      ...currentItems,
      { id: Math.random().toString(), value: enteredItem.trim() },
    ]);
    setEnteredItem('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="Enter Item"
          placeholderTextColor="#888888"
          value={enteredItem}
          onChangeText={setEnteredItem}
        />
        <Button title="ADD" color="#800080" onPress={addItemHandler} />
      </View>

      <FlatList
        data={itemList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.listItem}>
            <Text style={styles.listItemText}>{item.value}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#555555',
    borderRadius: 4,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: 15,
    color: '#222222',
    backgroundColor: '#FFFFFF',
  },
  listItem: {
    backgroundColor: '#808080',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 4,
    paddingVertical: 14,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  listItemText: {
    color: '#111111',
    fontSize: 15,
    fontWeight: '500',
  },
});