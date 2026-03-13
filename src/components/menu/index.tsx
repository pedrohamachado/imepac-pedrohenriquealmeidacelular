import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { style } from './styles';

export default function Menu() {
    const navigation = useNavigation<any>();

    return (
        <View style={style.menuContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity style={{marginRight: 20}} onPress={() => navigation.navigate("Home")}>
                    <Text style={style.menuItem}>🏠 Home</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{marginRight: 20}} onPress={() => navigation.navigate("Selecao")}>
                    <Text style={style.menuItem}>🥋 Lutadores</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{marginRight: 20}} onPress={() => navigation.navigate("Fundamentos")}>
                    <Text style={style.menuItem}>📖 Dicas</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{marginRight: 20}} onPress={() => navigation.navigate("Sugestao")}>
                    <Text style={style.menuItem}>💡 Sugerir</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{marginRight: 20}} onPress={() => navigation.navigate("Perfil")}>
                    <Text style={style.menuItem}>👤 Perfil</Text>
                </TouchableOpacity>

                <TouchableOpacity style={{marginRight: 20}} onPress={() => navigation.navigate("Login")}>
                    <Text style={style.menuItem}>🔑 Sair</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}