import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import Colors from './src/constants/colors';
import HomeScreen from './src/screens/HomeScreen';
import Strings from './src/constants/strings';

// ─────────────────────────────────────────────────────────────────────────────
// Navigation types
// ─────────────────────────────────────────────────────────────────────────────

export type RootStackParamList = {
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ─────────────────────────────────────────────────────────────────────────────
// App root
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerShown: false,           // HomeScreen manages its own header UI
          contentStyle: { backgroundColor: Colors.background },
          animation: 'fade',
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: Strings.app.name }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
