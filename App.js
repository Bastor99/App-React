import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './components/Home';
import DetailsScreen from './components/Detalhes';
import ContatoScreen from './components/Contato';
import PerfilScreen from './components/Perfil';

import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        initialRouteName="Inicio"
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#107C10', // verde Xbox
          },
          tabBarActiveTintColor: '#fff',
          tabBarInactiveTintColor: '#ccc',
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === 'Inicio') iconName = 'home';
            else if (route.name === 'Detalhes') iconName = 'game-controller';
            else if (route.name === 'Contato') iconName = 'cart';
            else if (route.name === 'Perfil') iconName = 'person';

            return <Icon name={iconName} size={size} color={color} />;
          }
        })}
      >
        <Tab.Screen name="Inicio" component={HomeScreen} />
        <Tab.Screen name="Detalhes" component={DetailsScreen} />
        <Tab.Screen name="Contato" component={ContatoScreen} />
        <Tab.Screen name="Perfil" component={PerfilScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}