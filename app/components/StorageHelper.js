import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@my_travel_data';

export const saveData = async (data) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) { console.error(e); }
};

export const getData = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) { console.error(e); }
};