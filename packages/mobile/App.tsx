import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';

// Screens
import DashboardScreen from './src/screens/DashboardScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import ReportsScreen from './src/screens/ReportsScreen';
import RedemptionsScreen from './src/screens/RedemptionsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap = 'home';

            if (route.name === 'Inicio') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Programar') {
              iconName = focused ? 'calendar' : 'calendar-outline';
            } else if (route.name === 'Historial') {
              iconName = focused ? 'list' : 'list-outline';
            } else if (route.name === 'Reportes') {
              iconName = focused ? 'bar-chart' : 'bar-chart-outline';
            } else if (route.name === 'Canjes') {
              iconName = focused ? 'gift' : 'gift-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#4f9d69',
          tabBarInactiveTintColor: 'gray',
          headerStyle: {
            backgroundColor: '#bee6ce',
          },
          headerTintColor: '#4f9d69',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        })}
      >
        <Tab.Screen
          name="Inicio"
          component={DashboardScreen}
          options={{ title: 'Eco Ruta Verde' }}
        />
        <Tab.Screen
          name="Programar"
          component={ScheduleScreen}
          options={{ title: 'Programar Recolección' }}
        />
        <Tab.Screen
          name="Historial"
          component={HistoryScreen}
          options={{ title: 'Historial' }}
        />
        <Tab.Screen
          name="Reportes"
          component={ReportsScreen}
          options={{ title: 'Reportes' }}
        />
        <Tab.Screen
          name="Canjes"
          component={RedemptionsScreen}
          options={{ title: 'Canjear Puntos' }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}