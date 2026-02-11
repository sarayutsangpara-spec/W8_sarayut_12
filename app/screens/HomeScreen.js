// screens/HomeScreen.js
import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { FlatList, Image, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { getData } from '../components/StorageHelper';

export default function HomeScreen() {
  const [items, setItems] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => { if (isFocused) loadData(); }, [isFocused]);

  const loadData = async () => {
    const data = await getData();
    setItems(data);
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.imageUrl }} style={styles.image} resizeMode="cover" />
      <View style={styles.cardContent}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.subtitle}>📍 Explore this destination</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listPadding}
        ListEmptyComponent={
          <Text style={styles.emptyText}>ไม่มีข้อมูลสถานที่ ✈️{"\n"}กดปุ่ม + เพื่อเพิ่มข้อมูล</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  listPadding: { padding: 16 },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
    // Shadow สำหรับ iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    // Shadow สำหรับ Android
    elevation: 5,
  },
  image: { width: '100%', height: 200 },
  cardContent: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#1F2937', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#6B7280' },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#9CA3AF', fontSize: 16, lineHeight: 24 }
});