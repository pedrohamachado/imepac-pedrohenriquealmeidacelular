import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './style';
import Menu from '../../components/menu';
import { MaterialIcons } from '@expo/vector-icons';

export default function Home() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <Menu />
      <ScrollView contentContainerStyle={styles.content}>
        
        {/* Cabeçalho da Home */}
        <View style={styles.header}>
          <MaterialIcons name="sports-esports" size={70} color="#d32f2f" />
          <Text style={styles.title}>Street Fighter Codex</Text>
          <Text style={styles.subtitle}>O seu guia definitivo de combate</Text>
        </View>

        {/* Botões de Acesso Rápido */}
        <View style={styles.cardsContainer}>
          
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Selecao")}>
            <MaterialIcons name="groups" size={45} color="#1565C0" />
            <Text style={styles.cardTitle}>Lutadores</Text>
            <Text style={styles.cardDesc}>Conheça o elenco</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Fundamentos")}>
            <MaterialIcons name="menu-book" size={45} color="#F57F17" />
            <Text style={styles.cardTitle}>Dicas</Text>
            <Text style={styles.cardDesc}>Aprenda o básico</Text>
          </TouchableOpacity>

          {/* O CARTÃO QUE FALTAVA: SUGERIR */}
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Sugestao")}>
            <MaterialIcons name="lightbulb" size={45} color="#fbc02d" />
            <Text style={styles.cardTitle}>Sugerir</Text>
            <Text style={styles.cardDesc}>Falta alguém?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("Perfil")}>
            <MaterialIcons name="person" size={45} color="#4CAF50" />
            <Text style={styles.cardTitle}>Meu Perfil</Text>
            <Text style={styles.cardDesc}>Seus status de luta</Text>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </View>
  );
}