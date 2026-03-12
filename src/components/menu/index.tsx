import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { style } from './styles';

export default function Menu() {
    // O <any> faz o TypeScript parar de reclamar da tipagem das rotas
    const navigation = useNavigation<any>();

    return (
        <View style={style.menuContainer}>
            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                <Text style={style.menuItem}>🏠 Home</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                <Text style={style.menuItem}>🔑 Login</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate("Cadastro")}>
                <Text style={style.menuItem}>📝 Cadastro</Text>
            </TouchableOpacity>
        </View>
    );
}