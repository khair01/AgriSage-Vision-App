import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import HomeScreen from './screens/HomeScreen';
import AgentScreen from './screens/AgentScreen'; // ✅ new import
import GrowthStagesScreen from './screens/GrowthStagesScreen'; // optional if exists
import DetectDiseasesScreen from './screens/DiseaseDetect'; // optional if exists

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Agent" component={AgentScreen} />  
        {/* Optional routes if they exist */}
        <Stack.Screen name="GrowthStages" component={GrowthStagesScreen} />
        <Stack.Screen name="DetectDiseases" component={DetectDiseasesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
