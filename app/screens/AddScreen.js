// screens/AddScreen.js
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { getData, saveData } from '../components/StorageHelper';

export default function AddScreen({ navigation }) {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const handleSave = async () => {
    if (!name || !url) return alert("กรุณากรอกข้อมูลให้ครบ");
    const currentData = await getData();
    const newData = [...currentData, { id: Date.now(), name,  imageUrl: url }];
    await saveData(newData);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>ชื่อสถานที่</Text>
        <TextInput style={styles.input} placeholder="เช่น เที่ยวญี่ปุ่น, เชียงใหม่" value={name} onChangeText={setName} />
        
        <Text style={styles.label}>URL รูปภาพ</Text>
        <TextInput style={styles.input} placeholder="https://..." value={url} onChangeText={setUrl} autoCapitalize="none" />
        
        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Text style={styles.buttonText}>บันทึกสถานที่</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  form: { padding: 24 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 8 },
  input: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 24,
  },
  button: {
    backgroundColor: '#6366F1',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  buttonText: { color: '#FFF', fontSize: 16, fontWeight: '700' }
});