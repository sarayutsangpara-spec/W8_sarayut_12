import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import AddScreen from './screens/AddScreen';
import DeleteScreen from './screens/DeleteScreen';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { View } from 'react-native';

const Stack = createStackNavigator();

export default function App() {
  return (
   
      <Stack.Navigator>
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={({ navigation }) => ({
            title: 'My Travels',
            headerRight: () => (
              <View style={{ flexDirection: 'row', marginRight: 15 }}>
                <TouchableOpacity onPress={() => navigation.navigate('Add')}>
                  <Ionicons name="add-circle" size={30} color="#2196F3" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => navigation.navigate('Delete')} style={{ marginLeft: 15 }}>
                  <Ionicons name="settings" size={26} color="#666" />
                </TouchableOpacity>
                
              </View>
            ),
          })}
        />
        <Stack.Screen name="Add" component={AddScreen} options={{ title: 'เพิ่มสถานที่' }} />
        <Stack.Screen name="Delete" component={DeleteScreen} options={{ title: 'จัดการข้อมูล' }} />
      </Stack.Navigator>
   
  );
}