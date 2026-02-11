import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getData, saveData } from '../components/StorageHelper';

export default function DeleteScreen() {
  const [items, setItems] = useState([]);

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    const data = await getData();
    setItems(data);
  };

  const deleteItem = async (id) => {
    const filteredData = items.filter(item => item.id !== id);
    await saveData(filteredData);
    setItems(filteredData);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.deleteRow}>
            <Text>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteItem(item.id)}>
              <Ionicons name="trash" size={24} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  deleteRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderColor: '#eee' }
});