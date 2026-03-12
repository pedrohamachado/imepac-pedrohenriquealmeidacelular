import React, { useState } from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { style } from './styles'; 
import { Input } from '../../components/input';

export default function Cadastro() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const navigation = useNavigation<any>();

  const handleCadastro = () => {
    // 1. Verificação de campos vazios
    if (!nome || !email || !senha) {
      alert('Por favor, preencha todos os campos!');
      return;
    }

    // 2. Usar o alert nativo do navegador para garantir a paragem do código
    // Quando clicares em "OK", ele executa a linha de baixo
    alert('Sucesso! A tua conta foi criada.');
    
    // 3. Volta para a tela de Login
    navigation.navigate('Login');
  };

  return (
    <ScrollView contentContainerStyle={[style.container, { paddingBottom: 50 }]}>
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
        style={[style.button, { marginTop: 30 }]}
      >
        <Text style={style.buttonText}>FINALIZAR CADASTRO</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => navigation.navigate('Login')} 
        style={{ marginTop: 20 }}
      >
        <Text style={{ color: '#1565C0', textAlign: 'center', fontWeight: 'bold' }}>
          Já tenho conta (Voltar)
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}