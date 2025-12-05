import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Dashboard from './screens/Dashboard';
import MapScreen from './screens/MapScreen';
import Incidents from './screens/Incidents';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Dashboard">
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="Map" component={MapScreen} />
        <Stack.Screen name="Incidents" component={Incidents} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
