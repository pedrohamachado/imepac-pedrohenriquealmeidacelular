import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Menu from "../../components/menu"; // <-- IMPORTAÇÃO DO MENU AQUI

export default function Home() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* COMPONENTE MENU FIXADO NO TOPO */}
      <Menu />
      
      {/* CONTEÚDO ORIGINAL DA HOME CENTRALIZADO */}
      <View style={styles.content}>
        <Text style={styles.title}>Bem-vindo à Home! 🎉</Text>
        <Text style={styles.subtitle}>Você concluiu o curso com sucesso.</Text>
        
        <TouchableOpacity 
          style={styles.button} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Sair / Voltar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#E3F2FD' // Mantive sua cor de fundo original
  },
  content: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#1565C0',
    marginBottom: 10
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30
  },
  button: { 
    backgroundColor: '#d32f2f', 
    paddingHorizontal: 30, 
    paddingVertical: 12, 
    borderRadius: 8 
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold' 
  }
});