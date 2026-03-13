import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { style } from './styles'; 
import { Input } from '../../components/input';
import { bancoUsuarios } from '../../banco'; // Importando nosso Banco de Dados

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const navigation = useNavigation<any>();

  const handleCadastro = () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos!');
      return;
    }

    // Verifica se o email já existe no nosso array
    const emailJaExiste = bancoUsuarios.find(u => u.email === email);
    if (emailJaExiste) {
        Alert.alert('Erro', 'Este e-mail já está cadastrado na máquina!');
        return;
    }

    // O .push() coloca o novo usuário dentro do Array
    bancoUsuarios.push({ nome, email, senha });

    Alert.alert('Sucesso!', 'A tua ficha de lutador foi criada. Faça o login!');
    navigation.navigate('Login');
  };

  return (
    <ScrollView contentContainerStyle={style.container}>
      <Text style={style.title}>Criar Conta</Text>

      <Text style={style.label}>Nome</Text>
      <Input 
        placeholder="Teu nome" 
        value={nome} 
        onChangeText={setNome} 
        iconName="person" 
      />

      <Text style={style.label}>E-mail</Text>
      <Input 
        placeholder="Teu e-mail" 
        value={email} 
        onChangeText={setEmail} 
        iconName="email" 
        keyboardType="email-address"
      />

      <Text style={style.label}>Senha</Text>
      <Input 
        placeholder="Tua senha" 
        value={senha} 
        onChangeText={setSenha} 
        iconName="lock" 
        secureTextEntry 
      />

      <TouchableOpacity 
        onPress={handleCadastro}
        style={style.button}
      >
        <Text style={style.buttonText}>FINALIZAR CADASTRO</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => navigation.navigate('Login')} 
        style={style.linkButton}
      >
        <Text style={style.linkText}>
          Já tenho conta (Voltar)
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}