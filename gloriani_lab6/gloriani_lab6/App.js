import React from 'react';
import { TouchableOpacity } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MaterialIcons } from '@expo/vector-icons';

import Home from './screens/Home';
import Product from './screens/Product';

const Stack = createNativeStackNavigator();

const LavenderTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: 'lavender',
  },
};

export default function App() {
  return (
    <NavigationContainer theme={LavenderTheme}>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#ffffff' },
          headerTintColor: '#222222',
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'left',
          contentStyle: { backgroundColor: 'lavender' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            title: 'Home',
            headerLeft: () => (
              <TouchableOpacity style={{ marginRight: 20 }}>
                <MaterialIcons name="menu" size={24} color="#222222" />
              </TouchableOpacity>
            ),
          }}
        />
        <Stack.Screen
          name="Product"
          component={Product}
          options={{ title: 'Product' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}