import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './login';
import Cadastro from './cadastro';
import Home from './home';
import Selecao from './selecao';
import Sugestao from './sugestao';
import Perfil from './perfil';
import Fundamentos from './fundamentos';
import Edicao from './edicao'; // O ponto '.' significa que ele está na mesma pasta (pages)

const Stack = createNativeStackNavigator();

export default function AppNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Selecao" component={Selecao} />
        <Stack.Screen name="Sugestao" component={Sugestao} />
        <Stack.Screen name="Perfil" component={Perfil} />
        <Stack.Screen name="Fundamentos" component={Fundamentos} />
        <Stack.Screen name="Edicao" component={Edicao} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}