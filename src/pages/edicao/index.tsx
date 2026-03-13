import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { styles } from './style';
import Menu from '../../components/menu';
import { MaterialIcons } from '@expo/vector-icons';
import { bancoUsuarios, usuarioLogado } from '../../banco'; 

export default function Edicao() {
  const navigation = useNavigation<any>();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  useEffect(() => {
    if (usuarioLogado) {
      setNome(usuarioLogado.nome);
      setEmail(usuarioLogado.email);
      setSenha(usuarioLogado.senha);
    }
  }, []);

  const handleSalvar = () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    // AQUI CORRIGIMOS O ERRO DO TYPESCRIPT COLOCANDO (u: any)
    const index = bancoUsuarios.findIndex((u: any) => u.email === usuarioLogado.email);
    if (index !== -1) {
      bancoUsuarios[index] = { ...bancoUsuarios[index], nome, email, senha };
      
      usuarioLogado.nome = nome;
      usuarioLogado.senha = senha;
    }

    Alert.alert('Sucesso', 'Sua ficha de lutador foi atualizada!');
    navigation.navigate('Perfil'); 
  };

  return (
    <View style={styles.container}>
      <Menu />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Editar Perfil</Text>
        <Text style={styles.subtitle}>Atualize seus dados de lutador</Text>

        <View style={styles.formCard}>
          <Text style={styles.label}>Nome</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="person" size={20} color="#b71c1c" style={styles.icon} />
            <TextInput
              style={styles.input}
              value={nome}
              onChangeText={setNome}
            />
          </View>

          <Text style={styles.label}>E-mail</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="email" size={20} color="#666" style={styles.icon} />
            <TextInput
              style={[styles.input, { color: '#666' }]}
              value={email}
              onChangeText={setEmail}
              editable={false} 
            />
          </View>

          <Text style={styles.label}>Nova Senha</Text>
          <View style={styles.inputContainer}>
            <MaterialIcons name="lock" size={20} color="#b71c1c" style={styles.icon} />
            <TextInput
              style={styles.input}
              value={senha}
              onChangeText={setSenha}
              secureTextEntry
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSalvar}>
            <Text style={styles.buttonText}>SALVAR ALTERAÇÕES</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}